/*
 * Lighthouse on the production build (run `yarn build` first): every page below
 * must score at least 95 in every category, on a phone. A page under it is run
 * twice more and judged on the middle score, since one run varies by a few points.
 *
 *   yarn lighthouse                  the main pages
 *   yarn lighthouse /pricing /zh     only these
 */
import { spawn } from 'node:child_process'
import { once } from 'node:events'
import { launch } from 'chrome-launcher'
import lighthouse from 'lighthouse'

const MIN = 95
const PORT = 3123
const BASE = `http://localhost:${PORT}`
const PAGES = ['/', '/features/gateway', '/pricing', '/about-us', '/blogs', '/videos', '/compare']

const args = process.argv.slice(2)
const pages = args.length ? args : PAGES
const middle = (list) => [...list].sort((a, b) => a - b)[Math.floor(list.length / 2)]

const server = spawn(
  process.execPath,
  ['node_modules/next/dist/bin/next', 'start', '-p', `${PORT}`],
  { stdio: ['ignore', 'pipe', 'inherit'] }
)
const chrome = await launch({ chromeFlags: ['--headless=new'] })
let failed = false

try {
  await Promise.race([
    (async () => {
      for await (const chunk of server.stdout) if (`${chunk}`.includes('Ready')) return
    })(),
    once(server, 'exit').then(() => {
      throw new Error('The server did not start: run `yarn build` first.')
    }),
  ])

  const score = async (page) => {
    const { lhr } = await lighthouse(BASE + page, { port: chrome.port, logLevel: 'silent' })
    if (lhr.runtimeError) throw new Error(`${page}: ${lhr.runtimeError.message}`)
    return Object.fromEntries(
      Object.values(lhr.categories).map((c) => [c.title, Math.round(c.score * 100)])
    )
  }

  for (const page of pages) {
    // The first visit after a start is slower than any later one.
    const first = await fetch(BASE + page)
    if (!first.ok) throw new Error(`${page} answers ${first.status}`)
    await first.text()

    const runs = [await score(page)]
    if (Object.values(runs[0]).some((s) => s < MIN)) {
      runs.push(await score(page), await score(page))
    }
    const result = Object.keys(runs[0]).map((name) => [name, middle(runs.map((r) => r[name]))])
    const low = result.some(([, s]) => s < MIN)
    failed ||= low
    console.log(
      `${low ? '✗' : '✓'} ${page.padEnd(20)} ${result.map(([n, s]) => `${n} ${s}`).join(' · ')}`
    )
  }
} finally {
  chrome.kill()
  server.kill()
}

if (failed) console.error(`\nBelow ${MIN}.`)
process.exit(failed ? 1 : 0)
