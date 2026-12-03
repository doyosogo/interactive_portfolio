import assert from 'node:assert/strict'
import { Buffer } from 'node:buffer'
import console from 'node:console'
import { constants } from 'node:fs'
import { access, copyFile, mkdir, mkdtemp, rename, rm, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import process from 'node:process'
import { setTimeout as pause } from 'node:timers/promises'
import { fileURLToPath, URL } from 'node:url'
import { preview } from 'vite'
import { openProtocol, startChild } from './headless-chrome.mjs'

const root = fileURLToPath(new URL('..', import.meta.url))
const port = Number(process.env.PORTFOLIO_PDF_PORT ?? 4190)
const chromePath = process.env.CHROME_BIN ?? (process.platform === 'darwin'
  ? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
  : '/usr/bin/google-chrome')
const filename = 'victor-godoy-portfolio.pdf'

async function printPortfolio(browser, url) {
  const send = openProtocol(browser)
  const { targetId } = await send('Target.createTarget', { url: 'about:blank' })
  const { sessionId } = await send('Target.attachToTarget', { targetId, flatten: true })
  const page = (method, params) => send(method, params, sessionId)

  const { errorText } = await page('Page.navigate', { url })
  assert(!errorText, errorText)
  let ready = false
  for (let attempt = 0; attempt < 120; attempt++) {
    const { result } = await page('Runtime.evaluate', {
      expression: 'document.readyState === "complete" && !!document.querySelector(".pdf-document")',
      returnByValue: true,
    })
    if (result.value) {
      ready = true
      break
    }
    await pause(50)
  }
  assert(ready, 'The production print presentation did not render.')

  await page('Emulation.setEmulatedMedia', { media: 'print' })
  const { result, exceptionDetails } = await page('Runtime.evaluate', {
    expression: `(async () => {
      await document.fonts.ready
      await Promise.all([...document.querySelectorAll('.pdf-document img')].map(img => img.decode()))
      return document.querySelectorAll('.pdf-sheet').length
    })()`,
    awaitPromise: true,
    returnByValue: true,
  })
  assert(!exceptionDetails, result.description ?? 'Print assets did not load.')
  assert.equal(result.value, 4, 'Expected four sheets in the production print presentation.')

  const { data } = await page('Page.printToPDF', {
    preferCSSPageSize: true,
    printBackground: true,
    displayHeaderFooter: false,
    generateTaggedPDF: true,
  })
  const pdf = Buffer.from(data, 'base64')
  assert.equal(pdf.subarray(0, 5).toString(), '%PDF-', 'Chrome did not produce a PDF.')
  return pdf
}

async function main() {
  assert(Number.isInteger(port) && port >= 1024 && port <= 65535 && port !== 5173, 'Choose a PDF preview port between 1024 and 65535, separate from Terminal 3.')
  await access(chromePath, constants.X_OK).catch(() => {
    throw new Error(`No executable Chrome found at ${chromePath}. Set CHROME_BIN to an existing installation.`)
  })
  const npm = process.env.npm_execpath
  assert(npm, 'Run npm run portfolio:pdf from the repository.')
  const scratch = await mkdtemp(join(root, 'node_modules', '.portfolio-pdf-'))
  let child
  let server
  let interrupted = false
  const interrupt = () => {
    interrupted = true
    child?.interrupt()
  }
  process.once('SIGINT', interrupt)
  process.once('SIGTERM', interrupt)

  try {
    child = startChild(process.execPath, [npm, 'run', 'build'], {
      cwd: root, stdio: 'inherit', env: { ...process.env, npm_config_cache: join(scratch, 'npm') },
    })
    const { code } = await child.exited
    assert.equal(code, 0, 'The production build failed.')
    assert(!interrupted, 'PDF generation was interrupted.')

    server = await preview({ root, preview: { host: '127.0.0.1', port, strictPort: true } })
    assert(!interrupted, 'PDF generation was interrupted.')
    const url = new URL('?print=1', `http://127.0.0.1:${port}${server.config.base}`)
    child = startChild(chromePath, [
      '--headless', '--remote-debugging-pipe', '--no-first-run', '--disable-background-networking',
      '--disable-sync', '--disable-extensions', '--disable-component-update',
      '--user-data-dir=' + join(scratch, 'chrome'),
    ], { cwd: root, stdio: ['ignore', 'ignore', 'ignore', 'pipe', 'pipe'] })

    const pdf = await printPortfolio(child, url.href)
    assert(!interrupted, 'PDF generation was interrupted.')
    const publicDir = join(root, 'public', 'downloads')
    const distDir = join(root, 'dist', 'downloads')
    await Promise.all([mkdir(publicDir, { recursive: true }), mkdir(distDir, { recursive: true })])
    const generated = join(scratch, filename)
    await writeFile(generated, pdf)
    const output = join(publicDir, filename)
    await rename(generated, output)
    // The fresh build preceded printing. Keep its download in sync with public/.
    await copyFile(output, join(distDir, filename))
    console.log(`Generated public/downloads/${filename} (${pdf.length.toLocaleString('en-AU')} bytes).`)
  } finally {
    process.removeListener('SIGINT', interrupt)
    process.removeListener('SIGTERM', interrupt)
    try {
      try { await child?.stop() } finally { await server?.close() }
    } finally {
      await rm(scratch, { recursive: true, force: true, maxRetries: 3 })
    }
  }
}

main().catch(error => {
  console.error(`PDF generation failed: ${error.message}`)
  process.exitCode = 1
})
