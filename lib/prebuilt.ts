import { prefersMarkdown } from './agent/accept'
import { decideNegotiation } from './agent/negotiate'
import { MARKDOWN_NOT_FOUND_HEADERS, markdownNotFoundBody } from './agent/not-found-markdown'
import { isPreviewHost } from './agent/preview-host'

/*
 * Answers with the files scripts/prebuilt-pages.mjs wrote, before OpenNext and Next
 * load: a request may use 10 ms of CPU on Cloudflare's free plan, and starting Next
 * takes far more. The answers are the ones Next would give. Null is Next's to answer:
 * the API, previews and workers.dev.
 */

type File = {
  /** The body's file, and its ETag. */
  body: string
  /** Index in Prebuilt.headers. */
  headers: number
}
type Page = File & {
  /** 200 if left out. A page that redirects has its `location` in its headers. */
  status?: number
  /** What the browser fetches instead of HTML when someone follows a link. */
  rsc?: string
  /** The parts of `rsc` it fetches ahead of a click. */
  segments?: Record<string, string>
}
/** One of next.config.js `redirects()`, as Next's build writes it. */
type Redirect = { source: string; regex: string; destination: string; statusCode: number }
export type Prebuilt = {
  headers: Record<string, string>[]
  pages: Record<string, Page>
  /** The 404 page of each language; '' is English. */
  missing: Record<string, File>
  redirects: Redirect[]
  /** The paths Next answers, as one regular expression. */
  next: string
}
/** The Worker's static files. */
export type Assets = { fetch(url: string): Promise<Response> }

/** Next's own signals: a server action, a revalidation, a preview. */
const NEXT_HEADERS = ['next-action', 'x-prerender-revalidate', 'x-nextjs-data']
const PREVIEW_COOKIE = /__prerender_bypass|__next_preview_data/
/** Paths spelled any other way (%5C, //) are Next's to normalise. */
const PLAIN_PATH = /^(\/[\w.~-]+)+\/?$/
/** Pages whose Markdown copy isn't at `<page>.md`. */
const MARKDOWN_COPY: Record<string, string> = {
  '/': '/index.md',
  '/privacy-policy': '/privacy.md',
}
const markdownCopy = (path: string) =>
  path.endsWith('.md') ? path : (own(MARKDOWN_COPY, path) ?? `${path}.md`)

const own = <T>(record: Record<string, T> | undefined, key: string) =>
  record && Object.hasOwn(record, key) ? record[key] : undefined

const lowercase = (headers: Record<string, string>) =>
  Object.fromEntries(Object.entries(headers).map(([key, value]) => [key.toLowerCase(), value]))

/** One address per page: www.openlit.io/pricing → openlit.io/pricing, for good. */
function toMainAddress(url: URL) {
  const to = new URL(url)
  to.hostname = url.hostname.slice('www.'.length)
  return new Response(null, { status: 308, headers: { location: to.href } })
}

/** The page a Markdown copy is of: /pricing.md → /pricing. */
const copiedPage = (path: string) =>
  Object.keys(MARKDOWN_COPY).find((page) => MARKDOWN_COPY[page] === path) ??
  path.replace(/\.md$/, '')

const compiled = new Map<string, RegExp>()
/** Ignores case, as Next does. */
function match(regex: string, path: string) {
  let made = compiled.get(regex)
  if (!made) compiled.set(regex, (made = new RegExp(regex, 'i')))
  return made.exec(path)
}

/** Where an address that moved leads: /blog/a?x=1 → /blogs/a?x=1. */
function redirect(url: URL, redirects: Redirect[]) {
  for (const { source, regex, destination, statusCode } of redirects) {
    const found = match(regex, url.pathname)
    if (!found) continue
    // `:slug*` in the source is the first group of the regular expression, and so on.
    const names = [...source.matchAll(/:(\w+)/g)].map(([, name]) => name)
    const to = destination.replace(/\/:(\w+)[*+]?/g, (_, name) => {
      const value = found[names.indexOf(name) + 1]
      return value ? `/${value}` : ''
    })
    return new Response(null, { status: statusCode, headers: { location: to + url.search } })
  }
  return null
}

export async function answerPrebuilt(
  request: Request,
  assets: Assets,
  site: Prebuilt
): Promise<Response | null> {
  const asked = request.headers
  const reads = request.method === 'GET' || request.method === 'HEAD'
  const url = new URL(request.url)
  if (url.hostname.startsWith('www.')) return reads ? toMainAddress(url) : null
  if (NEXT_HEADERS.some((name) => asked.has(name))) return null
  if (PREVIEW_COOKIE.test(asked.get('cookie') ?? '')) return null
  const { hostname, pathname } = url
  if (isPreviewHost(hostname)) return null

  const send = async (file: string, status: number, headers: Record<string, string>) => {
    // The browser already has this very file: say so instead of sending it again.
    // Cloudflare marks the ETag weak (W/) when it compresses the page.
    const known = asked.get('if-none-match')?.split(',')
    if (headers.etag && known?.some((tag) => tag.trim().replace(/^W\//, '') === headers.etag)) {
      return new Response(null, { status: 304, headers })
    }
    if (request.method === 'HEAD') return new Response(null, { status, headers })
    const stored = await assets.fetch(`http://assets.local/cdn-cgi/prebuilt/${file}`)
    // Never an error because of a missing file: Next can still answer.
    return stored.ok ? new Response(stored.body, { status, headers }) : null
  }

  // Where pictures were resized before the build did it: search engines still know them.
  if (pathname === '/_next/image') {
    const picture = new URL(url.searchParams.get('url') ?? '', url)
    if (picture.origin === url.origin && picture.pathname.startsWith('/static/images/')) {
      return new Response(null, { status: 308, headers: { location: picture.pathname } })
    }
  }

  if (PLAIN_PATH.test(pathname)) {
    const moved = redirect(url, site.redirects)
    if (moved) return moved
  }

  const page = own(site.pages, pathname)
  if (!reads) {
    // Nothing here takes a form but the API: bots post to any address they can think of.
    if (page)
      return new Response('Method Not Allowed', { status: 405, headers: { allow: 'GET, HEAD' } })
  } else if (prefersMarkdown(asked.get('accept'))) {
    const copy = own(site.pages, markdownCopy(pathname))
    const decision = decideNegotiation({ pathname, wantsMarkdown: true, hasMarkdown: !!copy })
    if (decision === 'markdown' && copy) {
      const headers = site.headers[copy.headers]
      return send(copy.body, 200, {
        ...headers,
        etag: `"${copy.body}"`,
        link: `<${url.origin}${copiedPage(pathname)}>; rel="canonical", ${headers.link}`,
      })
    } else if (decision === 'not-found' || decision === 'post') {
      if (match(site.next, pathname)) return null
      return new Response(request.method === 'HEAD' ? null : markdownNotFoundBody(pathname), {
        status: 404,
        headers: {
          ...site.headers[site.missing[''].headers],
          ...lowercase(MARKDOWN_NOT_FOUND_HEADERS),
        },
      })
    }
  }
  if (page) {
    const headers = site.headers[page.headers]
    if (asked.get('rsc') !== '1' || !page.rsc) {
      return send(page.body, page.status ?? 200, { ...headers, etag: `"${page.body}"` })
    }
    const segment = asked.get('next-router-segment-prefetch')
    const file = segment === null ? page.rsc : own(page.segments, segment)
    if (!file) return null
    return send(file, page.status ?? 200, {
      ...headers,
      'content-type': 'text/x-component',
      etag: `"${file}"`,
      ...(segment !== null && { 'x-nextjs-postponed': '2' }),
    })
  }

  if (asked.has('rsc') || !PLAIN_PATH.test(pathname) || match(site.next, pathname)) return null
  const notFound = own(site.missing, pathname.split('/')[1]) ?? site.missing['']
  return send(notFound.body, 404, {
    ...site.headers[notFound.headers],
    'cache-control': 'private, no-cache, no-store, max-age=0, must-revalidate',
  })
}
