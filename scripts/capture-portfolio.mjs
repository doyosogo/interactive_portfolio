import assert from 'node:assert/strict'
import { Buffer } from 'node:buffer'
import { execFileSync } from 'node:child_process'
import console from 'node:console'
import { access, mkdtemp, readFile, rename, rm, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import process from 'node:process'
import { setTimeout as pause } from 'node:timers/promises'
import { URL, fileURLToPath } from 'node:url'
import { openProtocol, startChild } from './headless-chrome.mjs'

const root = fileURLToPath(new URL('..', import.meta.url))
const gallery = join(root, 'docs/images/portfolio')
const port = Number(process.env.PORTFOLIO_CAPTURE_PORT ?? '4189')
const chromePath = process.env.CHROME_BIN ?? (process.platform === 'darwin'
  ? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
  : '/usr/bin/google-chrome')
const motion = [{ name: 'prefers-reduced-motion', value: 'reduce' }]
const desktop = { width: 1440, height: 1080, deviceScaleFactor: 1, mobile: false }
const mobile = { width: 390, height: 920, deviceScaleFactor: 1, mobile: true }

function sourceRevision() {
  const git = (...args) => execFileSync('git', ['--no-pager', ...args], { cwd: root, encoding: 'utf8' }).trim()
  const revision = git('rev-parse', 'HEAD')
  const modifiedSite = git('status', '--porcelain', '--', 'src', 'public', 'index.html', 'vite.config.ts', 'tsconfig.json', 'package-lock.json')
  return modifiedSite ? `${revision} (with local site changes)` : revision
}

async function serve(preview, url) {
  let log = ''
  for (const stream of [preview.child.stdout, preview.child.stderr]) {
    stream.setEncoding('utf8')
    stream.on('data', chunk => { log += chunk })
  }
  const stopped = preview.exited.then(() => { throw new Error(`Preview could not run on port ${port}.\n${log.trim()}`) })
  const ready = async () => {
    for (let attempt = 0; attempt < 80; attempt++) {
      if (log.includes(url)) {
        const response = await globalThis.fetch(url, { signal: globalThis.AbortSignal.timeout(1000) })
        if (response.ok) {
          await response.body?.cancel()
          return
        }
      }
      await pause(125)
    }
    throw new Error(`Timed out waiting for the capture server on port ${port}.\n${log.trim()}`)
  }
  await Promise.race([stopped, ready()])
}

async function capture(chrome, url, scratch, capturedAt, selection) {
  const send = openProtocol(chrome)
  const { targetId } = await send('Target.createTarget', { url: 'about:blank' })
  const { sessionId } = await send('Target.attachToTarget', { targetId, flatten: true })
  const page = (method, params) => send(method, params, sessionId)

  async function evaluate(expression) {
    const { result, exceptionDetails } = await page('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true })
    if (exceptionDetails) throw new Error(result.description ?? exceptionDetails.text)
    return result.value
  }

  async function wait(expression, label) {
    for (let attempt = 0; attempt < 120; attempt++) {
      if (await evaluate(expression)) return
      await pause(50)
    }
    throw new Error(`The browser did not reach: ${label}.`)
  }

  const settle = () => evaluate('new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)))')
  const select = selector => `document.querySelector(${JSON.stringify(selector)})`
  const button = (label, scope = 'dialog') => `[...document.querySelectorAll(${JSON.stringify(scope + ' button')})].find(button => button.textContent.trim() === ${JSON.stringify(label)})`

  async function visit(name, viewport = desktop, hash = '') {
    await page('Emulation.setDeviceMetricsOverride', viewport)
    await page('Emulation.setEmulatedMedia', { features: motion })
    const destination = `${url}?capture=${name}${hash}`
    const { errorText } = await page('Page.navigate', { url: destination })
    if (errorText) throw new Error(`Could not open ${destination}: ${errorText}`)
    await wait(`location.href === ${JSON.stringify(destination)} && document.readyState === 'complete' && !!document.querySelector('#welcome-heading')`, name)
    await evaluate('document.fonts.ready.then(() => true)')
    if (hash) await wait('!!document.querySelector("dialog:modal")', hash)
  }

  async function click(expression, label) {
    await wait(`Boolean(${expression})`, label)
    const { x, y } = await evaluate(`(() => {
      const control = (${expression})
      control.scrollIntoView({ block: 'center' })
      const rect = control.getBoundingClientRect()
      return { x: rect.x + rect.width / 2, y: rect.y + rect.height / 2 }
    })()`)
    await page('Input.dispatchMouseEvent', { type: 'mousePressed', x, y, button: 'left', clickCount: 1 })
    await page('Input.dispatchMouseEvent', { type: 'mouseReleased', x, y, button: 'left', clickCount: 1 })
  }

  function setInput(selector, value) {
    // Use the native setter and input event so React handles the real form control.
    return evaluate(`(() => {
      const element = ${select(selector)}
      Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(element, ${JSON.stringify(value)})
      element.dispatchEvent(new Event('input', { bubbles: true }))
      element.dispatchEvent(new Event('change', { bubbles: true }))
    })()`)
  }

  function boundsOf(selector) {
    return evaluate(`(() => {
      const r = (${select(selector)}).getBoundingClientRect()
      return { left: r.left + scrollX, top: r.top + scrollY, right: r.right + scrollX, bottom: r.bottom + scrollY }
    })()`)
  }

  async function imageBounds(selector) {
    await evaluate(`Promise.all([...(${select(selector)}).querySelectorAll('img')].map(image => image.decode()))`)
    await settle()
    return boundsOf(selector)
  }

  const images = []
  async function save(name, bounds) {
    await settle()
    const { left, top, right, bottom } = bounds
    const x = Math.max(0, Math.floor(left))
    const y = Math.max(0, Math.floor(top))
    const width = Math.ceil(right) - x
    const height = Math.ceil(bottom) - y
    assert(width > 0 && height > 0, `Invalid framing for ${name}`)
    const { data } = await page('Page.captureScreenshot', {
      format: 'png', captureBeyondViewport: true, clip: { x, y, width, height, scale: 1 },
    })
    const png = Buffer.from(data, 'base64')
    assert(png.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10])), `Chrome did not return a PNG for ${name}`)
    assert.equal(png.readUInt32BE(16), width)
    assert.equal(png.readUInt32BE(20), height)
    const filename = `${name}.png`
    await writeFile(join(scratch, filename), png)
    images.push({ filename, width, height, bytes: png.length })
    console.log(`${filename}: ${width} × ${height}`)
  }

  async function section(name, selector, { top = 18, bottom = 24 } = {}) {
    const box = await imageBounds(selector)
    await save(name, { left: Math.max(0, box.left - 20), right: Math.min(desktop.width, box.right + 20), top: box.top - top, bottom: box.bottom + bottom })
  }

  async function home(name, viewport) {
    await visit(name, viewport)
    const box = await imageBounds('#welcome')
    await save(name, { left: 0, top: 0, right: viewport.width, bottom: box.bottom + 26 })
  }

  async function demo(name) {
    await evaluate(`(() => {
      document.activeElement.blur()
      const scroller = document.querySelector('.case-study-content')
      const panel = document.querySelector('#case-demo')
      scroller.scrollTop += panel.getBoundingClientRect().top - scroller.getBoundingClientRect().top - 6
    })()`)
    const panel = await imageBounds('#case-demo')
    const dialog = await boundsOf('dialog:modal .project-title-bar')
    const scroller = await boundsOf('.case-study-content')
    assert(panel.bottom <= scroller.bottom, `${name} no longer fits the case-study viewport. Review the framing.`)
    await save(name, { left: dialog.left - 22, top: dialog.top - 20, right: dialog.right + 24, bottom: panel.bottom + 11 })
  }

  const jobs = {
    '01-home-desktop': name => home(name, desktop),
    '02-projects-desktop': async name => {
      await visit(name)
      await section(name, '#projects')
    },
    '03-pawtel-demo': async name => {
      await visit(name, desktop, '#project-pawtel')
      await click(button('Try booking demo'), 'booking demo')
      const utcDate = days => new Date(capturedAt + days * 86400000).toISOString().slice(0, 10)
      await setInput('#booking-checkIn', utcDate(7))
      await setInput('#booking-checkOut', utcDate(10))
      await wait(`${select('.booking-review')}?.textContent.includes('$171.77')`, 'three-night AUD quote')
      await click(button('Submit request'), 'submitted booking request')
      await click(button('Host preview'), 'host preview')
      await click(button('Accept request'), 'host acceptance')
      await wait(`${select('.booking-status')}?.textContent.includes('Awaiting payment')`, 'awaiting-payment state')
      await demo(name)
    },
    '04-rostaroo-demo': async name => {
      await visit(name, desktop, '#project-rostaroo')
      await click(button('Try roster demo'), 'roster demo')
      await click(button('Add draft shift'), 'add Ada’s sample shift')
      await wait(`${select('.roster-week')}?.textContent.includes('Ada · 10:00–12:00')`, 'Ada’s new assignment')
      await click(button('Publish roster'), 'publish sample roster')
      await wait(`${select('.roster-state')}?.textContent.includes('Published')`, 'published sample roster')
      await demo(name)
    },
    '05-tools-desktop': async name => {
      await visit(name)
      await setInput('#tools input[type="search"]', 'React')
      await click(button('React Router', '#tools'), 'React Router catalogue entry')
      await wait(`${select('#tool-detail-react-router')}?.querySelectorAll('a').length === 3`, 'React Router project links')
      await section(name, '#tools', { bottom: 5 })
    },
    '06-about-desktop': async name => {
      await visit(name)
      await click(select('.companion-panel summary'), 'Oona introduction')
      await wait('document.querySelector(".companion-panel details").open', 'open Oona panel')
      await section(name, '#about', { top: -5 })
    },
    '07-home-mobile': name => home(name, mobile),
  }
  const names = selection.length ? [...new Set(selection)] : Object.keys(jobs)
  for (const name of names) {
    assert(Object.hasOwn(jobs, name), `Unknown capture "${name}". Choose from: ${Object.keys(jobs).join(', ')}`)
  }
  for (const name of names) await jobs[name](name)
  return images
}

async function main() {
  assert(Number.isInteger(port) && port >= 1024 && port <= 65535 && port !== 5173, 'Choose a capture port between 1024 and 65535, separate from Terminal 3 (5173).')
  await access(chromePath).catch(() => {
    throw new Error(`Chrome was not found at ${chromePath}. Set CHROME_BIN to the path of an installed Chrome executable.`)
  })
  const readmePath = join(gallery, 'README.md')
  const readme = await readFile(readmePath, 'utf8')
  const metadata = readme.match(/<!-- capture-metadata:start -->[\s\S]*?<!-- capture-metadata:end -->/)?.[0]
  assert(metadata, 'The gallery README needs its capture metadata markers.')
  const revision = sourceRevision()
  const scratch = await mkdtemp(join(root, 'node_modules', '.portfolio-capture-'))
  const children = []
  const run = (command, args, options) => {
    const child = startChild(command, args, { cwd: root, ...options })
    children.push(child)
    return child
  }
  let interrupted = false
  const interrupt = () => {
    interrupted = true
    for (const child of children) child.interrupt()
  }
  process.once('SIGINT', interrupt)
  process.once('SIGTERM', interrupt)

  try {
    const npm = process.env.npm_execpath
    assert(npm, 'Run this command with npm run screenshots.')
    const build = run(process.execPath, [npm, 'run', 'build'], { stdio: 'inherit', env: { ...process.env, npm_config_cache: join(scratch, 'npm') } })
    const { code } = await build.exited
    assert.equal(code, 0, 'The production build failed.')

    const url = `http://127.0.0.1:${port}/interactive_portfolio/`
    const preview = run(process.execPath, ['node_modules/vite/bin/vite.js', 'preview', '--host', '127.0.0.1', '--port', String(port), '--strictPort'], {
      stdio: ['ignore', 'pipe', 'pipe'],
    })
    await serve(preview, url)
    const chrome = run(chromePath, [
      '--headless', '--remote-debugging-pipe', '--no-first-run', '--disable-background-networking',
      '--disable-sync', '--disable-extensions', '--disable-component-update',
      '--user-data-dir=' + join(scratch, 'chrome'),
    ], { stdio: ['ignore', 'ignore', 'pipe', 'pipe', 'pipe'] })
    let chromeLog = ''
    chrome.child.stderr.setEncoding('utf8')
    chrome.child.stderr.on('data', chunk => { chromeLog = (chromeLog + chunk).slice(-4000) })
    const capturedAt = Date.now()
    const images = await capture(chrome, url, scratch, capturedAt, process.argv.slice(2)).catch(error => {
      if (chromeLog) console.error(chromeLog.trim())
      throw error
    })
    assert(!interrupted, 'Screenshot capture was interrupted.')
    const bytes = images.reduce((sum, image) => sum + image.bytes, 0)
    const date = new Date(capturedAt).toISOString().slice(0, 10)
    const rows = new Map(images.map(({ filename, width, height }) => [
      filename, `| \`${filename}\` | ${width} × ${height} px | ${date} | \`${revision}\` |`,
    ]))
    const report = metadata.replace(/^\| `([^`]+\.png)` .*$/gm, (row, filename) => {
      const updated = rows.get(filename)
      rows.delete(filename)
      return updated ?? row
    })
    assert.equal(rows.size, 0, 'Every refreshed capture needs an existing metadata row.')
    await writeFile(join(scratch, 'README.md'), readme.replace(metadata, report))
    for (const { filename } of images) await rename(join(scratch, filename), join(gallery, filename))
    await rename(join(scratch, 'README.md'), readmePath)
    console.log(`Captured ${images.length} screenshots (${bytes.toLocaleString('en-AU')} bytes) in docs/images/portfolio/.`)
  } finally {
    process.removeListener('SIGINT', interrupt)
    process.removeListener('SIGTERM', interrupt)
    try {
      await Promise.all(children.map(child => child.stop()))
    } finally {
      await rm(scratch, { recursive: true, force: true, maxRetries: 3 })
    }
  }
}

main().catch(error => {
  console.error(`Screenshot capture failed: ${error.message}`)
  process.exitCode = 1
})
