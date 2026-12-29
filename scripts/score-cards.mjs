#!/usr/bin/env node
/**
 * The cards a shared game score is shown on, 1200 x 630: the game's name, room for the
 * score, a dare, and the game being played. lib/score-card.ts puts the score in.
 *
 *   yarn build && yarn next start -p 3000        # in another terminal
 *   node --experimental-strip-types scripts/score-cards.mjs [http://localhost:3000]
 *
 * Plays each game for a few seconds in Chrome for its picture, then writes
 * public/static/images/scores/<code>/<game>.png in every language. Run it when a game
 * looks different, or its name (locales/<code>/ui/game.ts) changes.
 */
import fs from 'node:fs'
import path from 'node:path'
import { constants, deflateRawSync } from 'node:zlib'
import { launch } from 'chrome-launcher'
import sharp from 'sharp'
import { C, H, pixelLine, pixelLineScript, ROOT, text, W } from './card-kit.mjs'

const { adler, CARD, chunk, PALETTE, SUMS } = await import('../lib/score-card.ts')
const { GAME_PAGES } = await import('../lib/score.ts')
const { LOCALES } = await import('../lib/i18n/config.ts')

const BASE = process.argv[2] ?? 'http://localhost:3000'
const OUT = path.join(ROOT, 'public/static/images/scores')
/** The picture's height, at the bottom of the card. */
const ART = 262
const COLORS = 60

const wait = (ms) => new Promise((done) => setTimeout(done, ms))

/** A picture of each game a few seconds in, from its canvas. */
async function play() {
  const chrome = await launch({ chromeFlags: ['--headless=new'] })
  const tabs = await (await fetch(`http://127.0.0.1:${chrome.port}/json`)).json()
  const socket = new WebSocket(tabs.find((t) => t.type === 'page').webSocketDebuggerUrl)
  await new Promise((open) => (socket.onopen = open))
  const waiting = new Map()
  socket.onmessage = ({ data }) => {
    const { id, result } = JSON.parse(data)
    waiting.get(id)?.(result)
  }
  let id = 0
  const send = (method, params = {}) =>
    new Promise((done) => {
      waiting.set(++id, done)
      socket.send(JSON.stringify({ id, method, params }))
    })
  const run = async (expression) =>
    (await send('Runtime.evaluate', { expression, returnByValue: true })).result?.value
  await send('Page.enable')
  const size = { width: 1280, height: 900, deviceScaleFactor: 2, mobile: false }
  await send('Emulation.setDeviceMetricsOverride', size)

  const pictures = {}
  for (const [game, page] of Object.entries(GAME_PAGES)) {
    await send('Page.navigate', { url: BASE + page })
    await wait(3000)
    await run(`{
      const door = [...document.querySelectorAll('main button[aria-label]')]
        .find((b) => /^play|game/i.test(b.ariaLabel))
      door.scrollIntoView({ block: 'center' })
      door.click()
    }`)
    await wait(2500)
    for (let i = 0; i < 14; i++) {
      await run(`{
        const canvas = document.querySelector('[role=application] canvas')
        const box = canvas.getBoundingClientRect()
        const at = {
          bubbles: true, button: 0, pointerId: 1,
          clientX: box.x + box.width * (0.35 + Math.random() * 0.3),
          clientY: box.y + box.height * (0.45 + Math.random() * 0.4),
        }
        canvas.setPointerCapture = () => {}
        for (const type of ['down', 'move', 'up'])
          canvas.dispatchEvent(new PointerEvent('pointer' + type, at))
      }`)
      await wait(200)
    }
    // Whoever jumped comes down again.
    await wait(700)
    const url = await run(`document.querySelector('[role=application] canvas')?.toDataURL()`)
    if (!url) throw new Error(`Could not play ${game} on ${BASE + page}`)
    pictures[game] = Buffer.from(url.split(',')[1], 'base64')
    console.log(`played ${game}`)
  }
  chrome.kill()
  return pictures
}

/** The game whole, without the empty sky round it; one that fills its canvas fills the card's width. */
async function fit(picture) {
  const { width, height } = await sharp(picture).metadata()
  const cut = await sharp(picture).trim().png().toBuffer({ resolveWithObject: true })
  const full = cut.info.width > width * 0.95 && cut.info.height > height * 0.6
  const gap = full ? 0 : 22
  const art = await sharp(cut.data)
    .resize(full ? W : W - 80, ART - gap, { fit: full ? 'cover' : 'inside', position: 'bottom' })
    .png()
    .toBuffer({ resolveWithObject: true })
  return { ...art, gap }
}

/** The card without a score. */
async function draw(name, dare, picture, locale) {
  const middle = (width) => Math.round((W - width) / 2)
  const word = await text('OpenLIT', { size: 28, color: C.ink })
  const logo = await sharp(path.join(ROOT, 'public/static/images/logo.png'))
    .resize(44, 44)
    .png()
    .toBuffer()
  const left = middle(56 + word.width)
  const title = await text(name, { size: 52, color: C.ink, locale })
  const line = /[^\x00-\x7f]/.test(dare)
    ? await pixelLineScript(dare, 3, C.orange, locale)
    : pixelLine(dare, 5, C.orange)
  const art = await fit(picture)
  return sharp({ create: { width: W, height: H, channels: 3, background: C.bg } })
    .composite([
      { input: logo, left, top: 26 },
      { input: word.input, left: left + 56, top: 26 + Math.round((44 - word.height) / 2) },
      { input: title.input, left: middle(title.width), top: 84 },
      { input: line.input, left: middle(line.width), top: CARD.top + CARD.band + 8 },
      { input: art.data, left: middle(art.info.width), top: H - art.info.height - art.gap },
    ])
    .png()
    .toBuffer()
}

const rgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16))

/** The picture as the PNG lib/score-card.ts expects: palette colours, its pixels in three pieces. */
async function pack(picture) {
  const few = await sharp(picture).png({ palette: true, colours: COLORS, dither: 0 }).toBuffer()
  const pixels = await sharp(few).removeAlpha().raw().toBuffer()
  const palette = []
  palette[PALETTE.ground] = rgb(C.bg)
  palette[PALETTE.ink] = rgb(C.ink)
  palette[PALETTE.shadow] = rgb(C.shadow)
  const place = new Map()
  const rows = Buffer.alloc((W + 1) * H)
  for (let y = 0; y < H; y++)
    for (let x = 0; x < W; x++) {
      const at = (y * W + x) * 3
      const color = [pixels[at], pixels[at + 1], pixels[at + 2]]
      const key = color.join()
      if (!place.has(key)) {
        // The ground may come back a shade off: it must match the band's.
        const ground = color.every((v, i) => Math.abs(v - palette[PALETTE.ground][i]) < 4)
        place.set(key, ground ? PALETTE.ground : palette.push(color) - 1)
      }
      rows[y * (W + 1) + 1 + x] = place.get(key)
    }
  const part = (from, to) => rows.subarray(from * (W + 1), to * (W + 1))
  const above = part(0, CARD.top)
  const band = Buffer.alloc(CARD.band * (W + 1))
  const below = part(CARD.top + CARD.band, H)
  // Each piece stands alone, so the middle one can be swapped.
  const flush = { level: 9, finishFlush: constants.Z_FULL_FLUSH }
  const header = Buffer.alloc(13)
  header.writeUInt32BE(W, 0)
  header.writeUInt32BE(H, 4)
  header.set([8, 3, 0, 0, 0], 8)
  const sums = Buffer.alloc(8)
  sums.writeUInt32BE(adler(above), 0)
  sums.writeUInt32BE(adler(below), 4)
  const end = Buffer.alloc(4)
  end.writeUInt32BE(adler(Buffer.concat([above, band, below])))
  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    chunk('IHDR', header),
    chunk('PLTE', Buffer.from(palette.flat())),
    chunk(SUMS, sums),
    chunk('IDAT', Buffer.concat([Buffer.from([0x78, 0xda]), deflateRawSync(above, flush)])),
    chunk('IDAT', deflateRawSync(band, flush)),
    chunk('IDAT', Buffer.concat([deflateRawSync(below, { level: 9 }), end])),
    chunk('IEND', Buffer.alloc(0)),
  ])
}

const pictures = await play()
for (const locale of LOCALES) {
  const { default: t } = await import(`../locales/${locale}/ui/game.ts`)
  fs.mkdirSync(path.join(OUT, locale), { recursive: true })
  for (const game of Object.keys(GAME_PAGES)) {
    const picture = await draw(t.games[game], t.challenge, pictures[game], locale)
    fs.writeFileSync(path.join(OUT, locale, `${game}.png`), await pack(picture))
  }
  console.log(`drew ${locale}`)
}
