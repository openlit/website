// The Worker's entry (wrangler.jsonc). It answers what it can by itself, the waitlist and
// the pages built with the site, and loads OpenNext's own only for the rest: starting
// Next's whole server takes far more CPU time than Cloudflare's free plan allows.
// It imports what the build writes, so tsconfig.json leaves it out.
import prebuilt from './.open-next/prebuilt.json'
import { answerPrebuilt, type Assets } from './lib/prebuilt'
import { joinWaitlist, type Mailer } from './lib/waitlist-signup'

type Env = { WAITLIST_EMAIL?: Mailer; ASSETS: Assets }

const worker = {
  async fetch(request: Request, env: Env, ctx: unknown): Promise<Response> {
    if (request.method === 'POST' && new URL(request.url).pathname === '/api/waitlist') {
      return joinWaitlist(request, env.WAITLIST_EMAIL)
    }
    const page = await answerPrebuilt(request, env.ASSETS, prebuilt)
    if (page) return page
    const { default: site } = await import('./.open-next/worker.js')
    return site.fetch(request, env, ctx)
  },
}

export default worker
