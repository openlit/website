// The Worker's entry (wrangler.jsonc). It answers what it can by itself: the waitlist, shared
// game scores, the www address, redirects, the pages built with the site, 404s and images.
// Next, in a file of its own (scripts/prebuilt-pages.mjs), is read only for the rest: that
// alone takes more CPU time than Cloudflare's free plan allows. So import nothing big here.
// It imports what the build writes, so tsconfig.json leaves it out.
import { handleImageRequest } from './.open-next/cloudflare/images.js'
import prebuilt from './.open-next/prebuilt.json'
import { answerImage, type ImageCache } from './lib/image-cache'
import { answerPrebuilt, type Assets } from './lib/prebuilt'
import { answerScore } from './lib/score-page'
import { joinWaitlist, type Mailer } from './lib/waitlist-signup'

// OpenNext's image code reads this, and only Next's own start sets it.
Object.assign(globalThis, { __NEXT_BASE_PATH__: '' })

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
    const score = await answerScore(request, env.ASSETS)
    if (score) return score
    const page = await answerPrebuilt(request, env.ASSETS, prebuilt)
    if (page) return page
    const image = await answerImage(request, caches.default, ctx, () =>
      handleImageRequest(new URL(request.url), request.headers, env)
    )
    if (image) return image
    const { default: site } = await import('./.open-next/next/worker.js')
    return site.fetch(request, env, ctx)
  },
}

export default worker
