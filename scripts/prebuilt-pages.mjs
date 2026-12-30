/*
 * Turns the pages Next built into plain files, so worker.ts can answer with them
 * without loading Next, parsing its cache (up to 1 MB of JSON a page) or hashing it.
 *
 * Runs before each `wrangler deploy` and `wrangler dev` (wrangler.jsonc `build`).
 * Writes:
 * - .open-next/assets/cdn-cgi/prebuilt/<hash>: the bodies. Only the Worker can read cdn-cgi/.
 * - .open-next/prebuilt.json: which file answers which path, and what is left to Next.
 * - .open-next/next/worker.js: Next itself, for what is left.
 */
import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { join, relative, resolve, sep } from 'node:path'

const OUT = '.open-next/assets/cdn-cgi/prebuilt'
const NEXT = '.open-next/next'
const read = (file) => readFileSync(file, 'utf8')
const json = (file) => JSON.parse(read(file))

const buildId = read('.next/BUILD_ID').trim()
if (read('.open-next/assets/BUILD_ID').trim() !== buildId) {
  throw new Error(
    '.next and .open-next are from different builds: run `opennextjs-cloudflare build`'
  )
}
const routes = json('.next/routes-manifest.json')
const prerendered = json('.next/prerender-manifest.json').dynamicRoutes

rmSync(OUT, { recursive: true, force: true })
mkdirSync(OUT, { recursive: true })

/** Saves a body under its hash, which is also its ETag, and returns the hash. */
function save(body) {
  const hash = createHash('md5').update(body).digest('hex')
  writeFileSync(join(OUT, hash), body)
  return hash
}

// next.config.js `headers()` for every path, lowercase.
const everywhere = Object.fromEntries(
  routes.headers
    .filter(({ source }) => source === '/(.*)')
    .flatMap(({ headers }) => headers.map(({ key, value }) => [key.toLowerCase(), value]))
)
const VARY =
  'RSC, Next-Router-State-Tree, Next-Router-Prefetch, Next-Router-Segment-Prefetch, Next-Url'
const YEAR = 's-maxage=31536000, stale-while-revalidate=2592000'
const INTERNAL = ['x-next-cache-tags', 'x-middleware-set-cookie']

/** The headers of an entry, as OpenNext sends them (its cacheInterceptor). */
function headersOf({ type, meta }) {
  const own = Object.fromEntries(
    Object.entries(meta?.headers ?? {})
      .map(([key, value]) => [key.toLowerCase(), String(value)])
      .filter(([key]) => !INTERNAL.includes(key))
  )
  return {
    'cache-control': YEAR,
    'x-opennext-cache': 'HIT',
    ...(type === 'app' && { 'content-type': 'text/html; charset=utf-8' }),
    ...own,
    vary: own.vary ? `${VARY}, ${own.vary}` : VARY,
    ...everywhere,
  }
}

// Pages share a few sets of headers: each set is written once.
const headers = []
function headerSet(entry) {
  const text = JSON.stringify(headersOf(entry))
  if (!headers.includes(text)) headers.push(text)
  return headers.indexOf(text)
}

const pages = {}
const missing = {}

const cache = join('.open-next/cache', buildId, 'route-cache')
for (const file of readdirSync(cache, { recursive: true })) {
  if (!file.endsWith('.cache')) continue
  // APP_PAGE/<hash>/$/zh/pricing.cache → /zh/pricing
  const name = relative('.', file).split(sep).slice(3).join('/').slice(0, -'.cache'.length)
  const path = name === 'index' ? '/' : `/${name}`
  if (path.startsWith('/_')) continue
  const entry = json(join(cache, file))
  const status = entry.meta?.status ?? 200

  const language = path.match(/^(?:\/(\w+))?\/not-found$/)
  if (language) {
    if (status !== 404) throw new Error(`${path} was built with status ${status}, not 404`)
    missing[language[1] ?? ''] = { body: save(entry.html), headers: headerSet(entry) }
  } else if (status !== 200 && !entry.meta.headers?.location) {
    throw new Error(`${path} was built with status ${status}`)
  } else if (entry.type === 'route') {
    pages[path] = { body: save(entry.body), headers: headerSet(entry) }
  } else {
    pages[path] = {
      ...(status !== 200 && { status }),
      body: save(entry.html),
      headers: headerSet(entry),
      rsc: save(entry.rsc),
      segments: Object.fromEntries(
        Object.entries(entry.segmentData ?? {}).map(([segment, body]) => [segment, save(body)])
      ),
    }
  }
}

// next.config.js rewrites: /features/roi.md is the file built for /markdown/features/roi.
const { beforeFiles, afterFiles, fallback } = routes.rewrites
if (beforeFiles.length + fallback.length) throw new Error('Only afterFiles rewrites are handled')
for (const { source, destination } of afterFiles) {
  const to = new RegExp(`^${destination.replaceAll('.', '\\.').replace(':slug', '([^/]+)')}$`)
  for (const path of Object.keys(pages)) {
    const match = path.match(to)
    if (match) pages[source.replace(':slug', match[1])] ??= pages[path]
  }
}

// What Next still answers: rewrites, route handlers, and any
// page not fully built. A path that is none of these, and not built, doesn't exist.
const handlers = Object.entries(json('.next/app-path-routes-manifest.json'))
  .filter(([file]) => file.endsWith('/route'))
  .map(([, page]) => page)
const isLeftToNext = ({ page }) =>
  handlers.includes(page) ||
  (page.includes('[') && !page.endsWith('/[...notFound]') && !prerendered[page])
const next = [
  ...afterFiles,
  ...[...routes.staticRoutes, ...routes.dynamicRoutes].filter(isLeftToNext),
].map(({ regex }) => regex)

const redirects = routes.redirects.map((redirect) => {
  const { source, regex, destination, statusCode } = redirect
  if (redirect.has || redirect.missing) throw new Error(`${source}: conditions are not handled`)
  return { source, regex, destination, statusCode }
})
for (const { regex } of redirects) {
  const hidden = Object.keys(pages).find((path) => new RegExp(regex, 'i').test(path))
  if (hidden) throw new Error(`${hidden} is built, but next.config.js redirects it`)
}
for (const language of [
  '',
  ...Object.keys(pages).flatMap((p) => p.match(/^\/(\w\w)$/)?.[1] ?? []),
]) {
  if (!missing[language]) throw new Error(`No 404 page was built for "/${language}"`)
}

writeFileSync(
  '.open-next/prebuilt.json',
  JSON.stringify({
    headers: headers.map((text) => JSON.parse(text)),
    pages,
    missing,
    redirects,
    next: `^/_next/image$|^/cdn-cgi/|${next.join('|')}`,
  })
)
// Next in a file of its own, which worker.ts imports only when it needs it. Wrangler would
// put both in one file of 14 MB, and a Worker that starts reads its whole file, even for a 404.
const { unstable_readConfig: readConfig } = await import('wrangler')
const { compatibility_date, compatibility_flags } = readConfig({ config: 'wrangler.jsonc' })
writeFileSync(
  '.open-next/wrangler.json',
  JSON.stringify({ name: 'next', main: 'worker.js', compatibility_date, compatibility_flags })
)
execFileSync(
  'node_modules/.bin/wrangler',
  [
    'deploy',
    '--dry-run',
    '--minify',
    '--config',
    '.open-next/wrangler.json',
    '--outdir',
    resolve(NEXT),
  ],
  // OPEN_NEXT_DEPLOY: wrangler would hand a deploy to OpenNext otherwise.
  { env: { ...process.env, OPEN_NEXT_DEPLOY: 'true' }, stdio: ['ignore', 'ignore', 'inherit'] }
)

console.log(
  `prebuilt: ${Object.keys(pages).length} paths, ${Object.keys(missing).length} 404 pages`
)
