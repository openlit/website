import { prefersMarkdown } from './agent/accept'
import { decideNegotiation } from './agent/negotiate'
import { isPreviewHost } from './agent/preview-host'

/*
 * Answers with the files scripts/prebuilt-pages.mjs wrote, before OpenNext and Next
 * load: a request may use 10 ms of CPU on Cloudflare's free plan, and starting Next
 * takes far more. The answers are the ones Next would give. Null is Next's to answer:
 * redirects, the API, forms, and the Markdown proxy.ts writes for `Accept: text/markdown`.
 */

type File = {
  /** The body's file, and its ETag. */
  body: string
  /** Index in Prebuilt.headers. */
  headers: number
}
type Page = File & {
  /** What the browser fetches instead of HTML when someone follows a link. */
  rsc?: string
  /** The parts of `rsc` it fetches ahead of a click. */
  segments?: Record<string, string>
}
export type Prebuilt = {
  headers: Record<string, string>[]
  pages: Record<string, Page>
  /** The 404 page of each language; '' is English. */
  missing: Record<string, File>
  /** The paths Next answers, as one regular expression. */
  next: string
  /** Built paths that aren't pages (redirects). Next answers. */
  other: string[]
}
/** The Worker's static files. */
export type Assets = { fetch(url: string): Promise<Response> }

/** Next's own signals: a server action, a revalidation, a preview. */
const NEXT_HEADERS = ['next-action', 'x-prerender-revalidate', 'x-nextjs-data']
const PREVIEW_COOKIE = /__prerender_bypass|__next_preview_data/
/** Paths spelled any other way (%5C, //) are Next's to normalise. */
const PLAIN_PATH = /^(\/[\w.~-]+)+$/

const own = <T>(record: Record<string, T> | undefined, key: string) =>
  record && Object.hasOwn(record, key) ? record[key] : undefined

/** One address per page: www.openlit.io/pricing → openlit.io/pricing, for good. */
function toMainAddress(url: URL) {
  const to = new URL(url)
  to.hostname = url.hostname.slice('www.'.length)
  return new Response(null, { status: 308, headers: { location: to.href } })
}

let nextPaths: RegExp | undefined

export async function answerPrebuilt(
  request: Request,
  assets: Assets,
  site: Prebuilt
): Promise<Response | null> {
  const asked = request.headers
  if (request.method !== 'GET' && request.method !== 'HEAD') return null
  const url = new URL(request.url)
  if (url.hostname.startsWith('www.')) return toMainAddress(url)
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

  let page = own(site.pages, pathname)
  if (prefersMarkdown(asked.get('accept'))) {
    // As in proxy.ts: a post's copy is built with the site, any other page's is written there.
    const decision = decideNegotiation({ pathname, wantsMarkdown: true, hasMarkdown: false })
    if (decision === 'post') page = own(site.pages, `/markdown${pathname}`)
    // Files (llms.txt, a post's .md) are the same for everyone.
    if (!page || page.rsc || decision === 'not-found') return null
  }
  if (page) {
    const headers = site.headers[page.headers]
    if (asked.get('rsc') !== '1') {
      return send(page.body, 200, { ...headers, etag: `"${page.body}"` })
    }
    const segment = asked.get('next-router-segment-prefetch')
    const file = segment === null ? page.rsc : own(page.segments, segment)
    if (!file) return null
    return send(file, 200, {
      ...headers,
      'content-type': 'text/x-component',
      etag: `"${file}"`,
      ...(segment !== null && { 'x-nextjs-postponed': '2' }),
    })
  }

  if (asked.has('rsc') || !PLAIN_PATH.test(pathname) || site.other.includes(pathname)) return null
  nextPaths ??= new RegExp(site.next, 'i')
  if (nextPaths.test(pathname)) return null
  const notFound = own(site.missing, pathname.split('/')[1]) ?? site.missing['']
  return send(notFound.body, 404, {
    ...site.headers[notFound.headers],
    'cache-control': 'private, no-cache, no-store, max-age=0, must-revalidate',
  })
}
