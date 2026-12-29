// The Worker's entry (wrangler.jsonc). It answers what it can by itself: the waitlist, the
// www address, the pages built with the site and the images it has already resized. It
// loads OpenNext's own only for the rest: starting Next's whole server takes far more CPU
// time than Cloudflare's free plan allows.
// It imports what the build writes, so tsconfig.json leaves it out.
import prebuilt from './.open-next/prebuilt.json'
import { toCanonicalHost } from './lib/canonical-host'
import { answerImage, type ImageCache } from './lib/image-cache'
import { answerPrebuilt, type Assets } from './lib/prebuilt'
import { joinWaitlist, type Mailer } from './lib/waitlist-signup'

// Cloudflare's own cache, one per data centre.
declare const caches: { default: ImageCache }

type Env = { WAITLIST_EMAIL?: Mailer; ASSETS: Assets }

const worker = {
  async fetch(
    request: Request,
    env: Env,
    ctx: { waitUntil(work: Promise<unknown>): void }
  ): Promise<Response> {
    if (request.method === 'POST' && new URL(request.url).pathname === '/api/waitlist') {
      return joinWaitlist(request, env.WAITLIST_EMAIL)
    }
    const moved = toCanonicalHost(request)
    if (moved) return moved
    const page = await answerPrebuilt(request, env.ASSETS, prebuilt)
    if (page) return page
    const next = async (): Promise<Response> => {
      const { default: site } = await import('./.open-next/worker.js')
      return site.fetch(request, env, ctx)
    }
    return (await answerImage(request, caches.default, ctx, next)) ?? next()
  },
}

export default worker
