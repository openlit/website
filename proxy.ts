import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { prefersMarkdown } from './lib/agent/accept'
import { MARKDOWN_NOT_FOUND_HEADERS, markdownNotFoundBody } from './lib/agent/not-found-markdown'
import { decideNegotiation, normalizePathname } from './lib/agent/negotiate'
import { markdownForPathname } from './lib/llms/pages'
import { isPreviewHost, PREVIEW_ROBOTS } from './lib/agent/preview-host'

/**
 * next.config.js `headers()` are not applied to rendered pages on Cloudflare
 * Pages (next-on-pages), so set the safe baseline here. CSP and X-Frame-Options
 * stay in next.config.js until they are tested against the live site.
 */
const BASELINE_HEADERS: Record<string, string> = {
  'Strict-Transport-Security': 'max-age=31536000; includeSubDomains',
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
}

function withBaselineHeaders<T extends Response>(response: T): T {
  for (const [key, value] of Object.entries(BASELINE_HEADERS)) {
    if (!response.headers.has(key)) response.headers.set(key, value)
  }
  return response
}

export function proxy(request: NextRequest) {
  const response = withBaselineHeaders(handle(request))
  // Preview deployments must never compete with openlit.io in search results.
  if (isPreviewHost(request.headers.get('host'))) {
    response.headers.set('X-Robots-Tag', PREVIEW_ROBOTS)
  }
  return response
}

function handle(request: NextRequest) {
  const pathname = normalizePathname(request.nextUrl.pathname)
  const wantsMarkdown = prefersMarkdown(request.headers.get('accept'))
  const markdown = wantsMarkdown ? markdownForPathname(pathname) : null
  const decision = decideNegotiation({
    pathname,
    wantsMarkdown,
    hasMarkdown: Boolean(markdown),
  })

  if (decision === 'post') {
    return NextResponse.rewrite(new URL(`/markdown${pathname}`, request.url))
  }

  if (decision === 'next' || !markdown) {
    if (decision === 'not-found') {
      return new NextResponse(markdownNotFoundBody(pathname), {
        status: 404,
        headers: MARKDOWN_NOT_FOUND_HEADERS,
      })
    }
    return NextResponse.next()
  }

  const canonical =
    pathname === '/' ? 'https://openlit.io/' : `https://openlit.io${pathname.replace(/\.md$/, '')}`

  return new NextResponse(markdown, {
    status: 200,
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
      Vary: 'Accept',
      'Cache-Control': 'public, max-age=3600, stale-while-revalidate=86400',
      'X-Robots-Tag': 'all',
      'X-Llms-Txt': 'https://openlit.io/llms.txt',
      Link: `<${canonical}>; rel="canonical", <https://openlit.io/llms.txt>; rel="llms-txt", <https://openlit.io/llms-full.txt>; rel="llms-full-txt"`,
    },
  })
}

export const config = {
  matcher: ['/((?!_next/static|_next/image).*)'],
}
