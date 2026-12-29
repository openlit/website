// The Worker's entry (wrangler.jsonc): OpenNext's own, with the waitlist answered
// first. Starting Next's whole server to send one email takes far more CPU time.
// It imports what the build writes, so tsconfig.json leaves it out.
import site from './.open-next/worker.js'
import { joinWaitlist, type Mailer } from './lib/waitlist-signup'

type Env = { WAITLIST_EMAIL?: Mailer }

const worker = {
  fetch(request: Request, env: Env, ctx: unknown): Response | Promise<Response> {
    if (request.method === 'POST' && new URL(request.url).pathname === '/api/waitlist') {
      return joinWaitlist(request, env.WAITLIST_EMAIL)
    }
    return site.fetch(request, env, ctx)
  },
}

export default worker
