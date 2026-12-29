/**
 * www.openlit.io is the same Worker (wrangler.jsonc). Without this it would be a second
 * copy of the site, splitting links and search results between two addresses.
 * Null when the request is already on the right host.
 */
export function toCanonicalHost(request: Request): Response | null {
  const url = new URL(request.url)
  if (url.hostname !== 'www.openlit.io') return null
  return new Response(null, {
    status: 308,
    headers: {
      location: `https://openlit.io${url.pathname}${url.search}`,
      'cache-control': 'public, max-age=86400',
    },
  })
}
