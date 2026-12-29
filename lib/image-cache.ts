/*
 * Keeps the images Next resizes (/_next/image). OpenNext resizes them again for every
 * view and lets no one store them: slow for the visitor, and each resize is paid for.
 */

/** Cloudflare's cache, as far as it is used here. */
export type ImageCache = {
  match(key: string): Promise<Response | undefined>
  put(key: string, response: Response): Promise<void>
}

/** A week, as `minimumCacheTTL` in next.config.js. */
const CACHE_CONTROL = 'public, max-age=604800'
/** `images.formats` in next.config.js: the first one the browser takes is what it gets. */
const FORMATS = ['image/avif', 'image/webp']

/** The image, kept or made by `resize`. Null when the request isn't for one. */
export async function answerImage(
  request: Request,
  cache: ImageCache,
  ctx: { waitUntil(work: Promise<unknown>): void },
  resize: () => Promise<Response>
): Promise<Response | null> {
  const url = new URL(request.url)
  if (request.method !== 'GET' || url.pathname !== '/_next/image') return null

  // Only what decides the image, so other parameters can't fill the cache.
  // Cloudflare's cache ignores `Vary`, so the format is part of the key.
  const key = new URL('/_next/image', url)
  for (const name of ['url', 'w', 'q']) key.searchParams.set(name, url.searchParams.get(name) ?? '')
  const accept = request.headers.get('accept') ?? ''
  key.searchParams.set('format', FORMATS.find((format) => accept.includes(format)) ?? '')

  const kept = await cache.match(key.href)
  if (kept) return kept

  const made = await resize()
  if (made.status !== 200) return made
  const image = new Response(made.body, made)
  image.headers.set('cache-control', CACHE_CONTROL)
  ctx.waitUntil(cache.put(key.href, image.clone()))
  return image
}
