import { test } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { inflateSync } from 'node:zlib'
import sharp from 'sharp'
import { LOCALES } from './i18n/config.ts'
import { GAME_PAGES, scorePath, type GameName } from './score.ts'
import { CARD } from './score-card.ts'
import { answerScore } from './score-page.ts'

const GAMES = Object.keys(GAME_PAGES) as GameName[]
const assets = {
  fetch: async (url: string) => {
    const file = `public${new URL(url).pathname}`
    return existsSync(file) ? new Response(readFileSync(file)) : new Response('', { status: 404 })
  },
}
const ask = (path: string, method = 'GET') =>
  answerScore(new Request(`https://openlit.io${path}`, { method }), assets)

test('every game can share its score', () => {
  const files = readdirSync('locales/en/ui').filter((f) => f.endsWith('-game.ts'))
  assert.deepEqual(files.map((f) => f.replace('-game.ts', '')).sort(), [...GAMES].sort())
})

test('a shared score has a page and a card, for every game and language', async () => {
  for (const locale of LOCALES)
    for (const game of GAMES) {
      const path = scorePath(locale, game, 1234)
      const page = await ask(path)
      const html = await page!.text()
      assert.match(html, /<title>[^<]*1[,.]?234/, path)
      assert.ok(html.includes(`property="og:image" content="https://openlit.io${path}.png"`), path)

      const card = await ask(`${path}.png`)
      const png = Buffer.from(await card!.arrayBuffer())
      // Read the pixels back: inflate checks the sum the card was put together with.
      const parts: Buffer[] = []
      for (let at = 8; at < png.length; at += png.readUInt32BE(at) + 12)
        if (png.toString('latin1', at + 4, at + 8) === 'IDAT')
          parts.push(png.subarray(at + 8, at + 8 + png.readUInt32BE(at)))
      assert.equal(inflateSync(Buffer.concat(parts)).length, 1201 * 630, path)
    }
})

test('the score is on the card', async () => {
  const pixels = async (path: string) =>
    sharp(Buffer.from(await (await ask(path))!.arrayBuffer()))
      .raw()
      .toBuffer()
  const [a, b, again] = await Promise.all(
    ['/play/alerts/265.png', '/play/alerts/266.png', '/play/alerts/265.png'].map(pixels)
  )
  assert.ok(!a.equals(b))
  assert.ok(a.equals(again))
})

test('the longest score fits its card, in every language', async () => {
  for (const locale of LOCALES) {
    const path = scorePath(locale, 'gateway', 999999999.99)
    const image = sharp(Buffer.from(await (await ask(`${path}.png`))!.arrayBuffer()))
    const { data, info } = await image.removeAlpha().raw().toBuffer({ resolveWithObject: true })
    // The band's edges are the ground's colour, and what's between them isn't.
    const at = (x: number, y: number) => data.readUIntBE((y * info.width + x) * 3, 3)
    const ground = at(0, CARD.top)
    let drawn = 0
    for (let y = CARD.top; y < CARD.top + CARD.band; y++)
      for (let x = 0; x < info.width; x++) {
        if (at(x, y) === ground) continue
        assert.ok(x >= 10 && x < info.width - 10, `${path} at ${x}, ${y}`)
        drawn++
      }
    assert.ok(drawn > 10000, path)
  }
})

test("a card writes its score the way the game's language does", async () => {
  const band = async (path: string) => {
    const png = Buffer.from(await (await ask(path))!.arrayBuffer())
    const area = { left: 0, top: CARD.top, width: CARD.width, height: CARD.band }
    return sharp(png).extract(area).removeAlpha().raw().toBuffer()
  }
  const english = await band('/play/alerts/1234.png')
  // "1.234 $" in Vietnamese; Arabic's has an unseen mark that mustn't move it.
  assert.ok(!english.equals(await band('/vi/play/alerts/1234.png')))
  assert.ok(english.equals(await band('/ar/play/alerts/1234.png')))
})

test("another site can't put a shared score in a frame", async () => {
  const page = await ask('/play/alerts/5')
  assert.equal(page!.headers.get('x-frame-options'), 'DENY')
  assert.equal(page!.headers.get('content-security-policy'), "frame-ancestors 'none'")
})

test('only a real game and a plain score are answered', async () => {
  for (const path of [
    '/play/nope/5',
    '/play/constructor/5',
    '/play/alerts',
    '/play/alerts/0',
    '/play/alerts/0.00',
    '/play/alerts/0.40',
    '/play/alerts/5.00',
    '/play/gateway/5',
    '/play/gateway/0.40',
    '/play/gateway/0005.00',
    '/play/alerts/007',
    '/play/alerts/1234567890',
    '/play/alerts/<b>',
    '/play/alerts/5.jpg',
    '/pricing',
  ])
    assert.equal(await ask(path), null, path)
  assert.equal(await ask('/play/alerts/5', 'POST'), null)
  const www = new Request('https://www.openlit.io/play/alerts/5')
  assert.equal(await answerScore(www, assets), null)
  assert.equal(await (await ask('/play/alerts/5', 'HEAD'))!.text(), '')
})
