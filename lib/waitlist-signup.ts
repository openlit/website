import { isLocale } from 'lib/i18n/config'
import { WAITLIST_INBOX } from 'lib/i18n/waitlist'

/*
 * POST /api/waitlist {name, email, company?, locale}: emails one sign-up to WAITLIST_INBOX
 * through the Worker's send_email binding (WAITLIST_EMAIL in wrangler.jsonc).
 * Cloudflare only delivers to verified addresses, so the binding is locked to
 * that one inbox. Nothing is stored here: the logs say how long each send took,
 * and why one failed.
 *
 * worker.ts answers with this before Next's server loads. `next dev` has no
 * Worker in front, so app/api/waitlist/route.ts does it there.
 */

type Address = string | { name: string; email: string }
export type Mailer = {
  send(message: {
    from: Address
    to: Address
    replyTo?: Address
    subject: string
    text: string
  }): Promise<{ messageId: string }>
}

const FROM = { name: 'OpenLIT waitlist', email: 'waitlist@openlit.io' }
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const reply = (status: number, body: Record<string, unknown>) =>
  Response.json(body, {
    status,
    headers: {
      'Cache-Control': 'no-store',
      'X-Robots-Tag': 'noindex',
      'X-Content-Type-Options': 'nosniff',
      'Strict-Transport-Security': 'max-age=31536000; includeSubDomains',
    },
  })

/** One line, no control characters (so nothing can add a header), trimmed and capped. */
const clean = (value: unknown, max: number) =>
  typeof value === 'string'
    ? value
        .replace(/[\u0000-\u001f\u007f]+/g, ' ')
        .trim()
        .slice(0, max)
    : ''

export async function joinWaitlist(request: Request, mailer?: Mailer): Promise<Response> {
  // Only the site's own pages post here.
  const origin = request.headers.get('origin')
  if (origin && new URL(origin).host !== new URL(request.url).host) {
    return reply(403, { error: 'forbidden' })
  }
  if (Number(request.headers.get('content-length') ?? 0) > 4096) {
    return reply(413, { error: 'too_large' })
  }

  let body: Record<string, unknown>
  try {
    body = (await request.json()) as Record<string, unknown>
  } catch {
    return reply(400, { error: 'bad_request' })
  }

  // A field people never see: bots fill it, so say yes and send nothing.
  if (clean(body.website, 200)) return reply(200, { ok: true })

  const name = clean(body.name, 100)
  const email = clean(body.email, 254).toLowerCase()
  const company = clean(body.company, 120)
  const locale = typeof body.locale === 'string' && isLocale(body.locale) ? body.locale : 'en'
  if (!name) return reply(422, { error: 'name' })
  if (!EMAIL.test(email)) return reply(422, { error: 'email' })

  if (!mailer) return reply(503, { error: 'unavailable' })

  const started = Date.now()
  try {
    await mailer.send({
      from: FROM,
      to: WAITLIST_INBOX,
      replyTo: { name, email },
      subject: `Waitlist: ${name}`,
      text: [
        'New OpenLIT Cloud waitlist sign-up',
        '',
        `Name: ${name}`,
        `Email: ${email}`,
        `Company: ${company || 'not given'}`,
        `Language: ${locale}`,
        `Page: ${clean(request.headers.get('referer'), 300) || 'unknown'}`,
        `Time: ${new Date().toISOString()}`,
      ].join('\n'),
    })
  } catch (error) {
    const { code, message } = error as { code?: string; message?: string }
    console.error('waitlist: send failed', { code, message, ms: Date.now() - started })
    return reply(502, { error: 'send_failed' })
  }
  console.log('waitlist: sent', { ms: Date.now() - started })
  return reply(200, { ok: true })
}
