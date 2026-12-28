import assert from 'node:assert/strict'
import { test } from 'node:test'
import { WAITLIST_INBOX } from './i18n/waitlist.ts'
import { joinWaitlist, type Mailer } from './waitlist-signup.ts'

const SITE = 'https://openlit.io'
const ADA = { name: 'Ada', email: 'Ada@Example.com' }

const post = (body: unknown, headers: Record<string, string> = {}) =>
  new Request(`${SITE}/api/waitlist`, {
    method: 'POST',
    headers: { origin: SITE, ...headers },
    body: typeof body === 'string' ? body : JSON.stringify(body),
  })

/** An inbox that keeps what it's sent. */
function inbox() {
  const sent: Parameters<Mailer['send']>[0][] = []
  const mailer: Mailer = {
    async send(message) {
      sent.push(message)
      return { messageId: '1' }
    },
  }
  return { sent, mailer }
}

test('a sign-up is emailed to the inbox, with replies going to the person', async (t) => {
  t.mock.method(console, 'log', () => {})
  const { sent, mailer } = inbox()
  const res = await joinWaitlist(post(ADA), mailer)
  assert.equal(res.status, 200)
  assert.equal(res.headers.get('cache-control'), 'no-store')
  assert.equal(sent.length, 1)
  assert.equal(sent[0].to, WAITLIST_INBOX)
  assert.deepEqual(sent[0].replyTo, { name: 'Ada', email: 'ada@example.com' })
})

test('a sign-up that cannot be sent says so', async (t) => {
  const log = t.mock.method(console, 'error', () => {})
  const mailer: Mailer = {
    send: () => Promise.reject(Object.assign(new Error('no'), { code: 'E_TEST' })),
  }
  assert.equal((await joinWaitlist(post(ADA), mailer)).status, 502)
  assert.equal(log.mock.calls[0].arguments[1].code, 'E_TEST')
  assert.equal((await joinWaitlist(post(ADA))).status, 503)
})

test('bad and unwanted posts send nothing', async () => {
  const { sent, mailer } = inbox()
  const status = async (request: Request) => (await joinWaitlist(request, mailer)).status
  assert.equal(await status(post({})), 422)
  assert.equal(await status(post({ name: 'Ada', email: 'ada' })), 422)
  assert.equal(await status(post('not json')), 400)
  assert.equal(await status(post(ADA, { origin: 'https://example.com' })), 403)
  assert.equal(await status(post(ADA, { 'content-length': '5000' })), 413)
  // The hidden field only bots fill: they're told it worked.
  assert.equal(await status(post({ ...ADA, website: 'x' })), 200)
  assert.equal(sent.length, 0)
})
