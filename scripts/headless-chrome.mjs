import { spawn } from 'node:child_process'
import process from 'node:process'
import { clearTimeout, setTimeout } from 'node:timers'
import { setTimeout as pause } from 'node:timers/promises'

export function startChild(command, args, options) {
  const child = spawn(command, args, { ...options, detached: process.platform !== 'win32' })
  const exited = new Promise((resolve, reject) => {
    child.once('error', reject)
    child.once('close', (code, signal) => resolve({ code, signal }))
  })
  // Callers may need to consume other events before awaiting the exit.
  exited.catch(() => {})

  function signalChild(signal) {
    if (!child.pid || child.exitCode !== null || child.signalCode !== null) return
    try {
      if (process.platform === 'win32') child.kill(signal)
      else process.kill(-child.pid, signal)
    } catch (error) {
      if (error.code !== 'ESRCH') throw error
    }
  }

  return {
    child,
    exited,
    interrupt: () => signalChild('SIGTERM'),
    async stop() {
      signalChild('SIGTERM')
      if (!await Promise.race([exited.catch(() => true).then(() => true), pause(1500, false, { ref: false })])) {
        signalChild('SIGKILL')
        await exited.catch(() => {})
      }
    },
  }
}

export function openProtocol(chrome) {
  let sequence = 0
  let buffer = ''
  const pending = new Map()

  chrome.child.stdio[4].setEncoding('utf8')
  chrome.child.stdio[4].on('data', chunk => {
    buffer += chunk
    const messages = buffer.split('\0')
    buffer = messages.pop()
    for (const raw of messages) {
      const message = JSON.parse(raw)
      const request = pending.get(message.id)
      if (!request) continue
      if (message.error) request.reject(new Error(message.error.message))
      else request.resolve(message.result)
    }
  })

  chrome.exited.then(
    ({ code, signal }) => { throw new Error(`Headless Chrome exited (${signal ?? code}).`) },
  ).catch(error => {
    for (const request of pending.values()) request.reject(error)
  })
  // A browser that exits while a command is being sent may break the pipe.
  chrome.child.stdio[3].on('error', error => {
    for (const request of pending.values()) request.reject(error)
  })

  return function send(method, params = {}, sessionId) {
    const id = ++sequence
    return new Promise((resolve, reject) => {
      const timeout = setTimeout(() => fail(new Error(`Chrome did not answer ${method}.`)), 12000)
      function finish(callback, result) {
        clearTimeout(timeout)
        pending.delete(id)
        callback(result)
      }
      const fail = error => finish(reject, error)
      pending.set(id, { resolve: result => finish(resolve, result), reject: fail })
      chrome.child.stdio[3].write(JSON.stringify({ id, method, params, sessionId }) + '\0', error => {
        if (error) fail(error)
      })
    })
  }
}
