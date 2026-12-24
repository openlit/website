import { getCloudflareContext } from '@opennextjs/cloudflare'
import { isLocale } from 'lib/i18n/config'
import { WAITLIST_INBOX } from 'lib/i18n/waitlist'

/*
 * POST /api/waitlist {name, email, company?, locale}: emails one sign-up to
 * contact@openlit.io through the Worker's send_email binding (WAITLIST_EMAIL
 * in wrangler.jsonc). Cloudflare only delivers to verified addresses, so the
 * binding is locked to that one inbox. Nothing is stored here.
 */

type Address = string | { name: string; email: string }
type Mailer = {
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
    headers: { 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex' },
  })

/** One line, no control characters (so nothing can add a header), trimmed and capped. */
const clean = (value: unknown, max: number) =>
  typeof value === 'string'
    ? value
        .replace(/[\u0000-\u001f\u007f]+/g, ' ')
        .trim()
        .slice(0, max)
    : ''

export async function POST(request: Request) {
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

  const mailer = (getCloudflareContext().env as { WAITLIST_EMAIL?: Mailer }).WAITLIST_EMAIL
  if (!mailer) return reply(503, { error: 'unavailable' })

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
    console.error('waitlist: send failed', error)
    return reply(502, { error: 'send_failed' })
  }
  return reply(200, { ok: true })
}
