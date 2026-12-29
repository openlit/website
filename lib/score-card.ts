/*
 * Draws a score on its card, fast enough for Cloudflare's free plan (10 ms of CPU a
 * request). scripts/score-cards.mjs makes each game's card as a PNG whose pixels are
 * stored in three pieces: above the score, the empty band for it, and below. Here only
 * the band is drawn, and put in uncompressed; the rest is copied as it is.
 */

/** The digits and signs of a score, 5 by 7 pixels ('#'). */
export const DIGITS: Record<string, string[]> = {
  0: ['.###.', '#...#', '#...#', '#...#', '#...#', '#...#', '.###.'],
  1: ['.#.', '##.', '.#.', '.#.', '.#.', '.#.', '###'],
  2: ['.###.', '#...#', '....#', '...#.', '..#..', '.#...', '#####'],
  3: ['####.', '....#', '....#', '.###.', '....#', '....#', '####.'],
  4: ['...#.', '..##.', '.#.#.', '#..#.', '#####', '...#.', '...#.'],
  5: ['#####', '#....', '####.', '....#', '....#', '#...#', '.###.'],
  6: ['.###.', '#....', '#....', '####.', '#...#', '#...#', '.###.'],
  7: ['#####', '....#', '...#.', '..#..', '.#...', '.#...', '.#...'],
  8: ['.###.', '#...#', '#...#', '.###.', '#...#', '#...#', '.###.'],
  9: ['.###.', '#...#', '#...#', '.####', '....#', '....#', '.###.'],
  '.': ['.', '.', '.', '.', '.', '.', '#'],
  ',': ['..', '..', '..', '..', '..', '.#', '.#', '#.'],
  // The space before the $ in Vietnamese.
  '\u00a0': ['.', '.', '.', '.', '.', '.', '.'],
  $: ['..#..', '.####', '#.#..', '.###.', '..#.#', '####.', '..#..'],
}

/** The card's size, and the band the score is drawn in. */
export const CARD = { width: 1200, height: 630, top: 154, band: 146 }
/** Places in every card's palette: the ground, the digits and their shadow. */
export const PALETTE = { ground: 0, ink: 1, shadow: 2 }

/** The most a pixel of a digit can measure, and the room a long score keeps at each side. */
const CELL = 15
const MARGIN = 24

/** The band's rows as PNG stores them (a zero, then a place in the palette per pixel). */
function drawBand(score: string) {
  const row = CARD.width + 1
  const pixels = new Uint8Array(row * CARD.band)
  // Arabic and Urdu scores start with a mark that has no shape.
  const glyphs = [...score].flatMap((c) => (DIGITS[c] ? [DIGITS[c]] : []))
  const cells = glyphs.reduce((n, g) => n + g[0].length + 1, -1)
  const cell = Math.min(CELL, Math.floor((CARD.width - 2 * MARGIN) / cells))
  const depth = Math.round(cell * 0.6)
  const left = Math.round((CARD.width - cells * cell) / 2)
  const top = Math.round((CARD.band - 7 * cell - depth) / 2)
  for (const [shift, color] of [
    [depth, PALETTE.shadow],
    [0, PALETTE.ink],
  ]) {
    let x = left + shift
    for (const g of glyphs) {
      g.forEach((line, y) => {
        for (let i = 0; i < line.length; i++) {
          if (line[i] !== '#') continue
          for (let r = 0; r < cell; r++) {
            const at = (top + shift + y * cell + r) * row + 1 + x + i * cell
            pixels.fill(color, at, at + cell)
          }
        }
      })
      x += (g[0].length + 1) * cell
    }
  }
  return pixels
}

const CRC = Uint32Array.from({ length: 256 }, (_, n) => {
  for (let k = 0; k < 8; k++) n = n & 1 ? 0xedb88320 ^ (n >>> 1) : n >>> 1
  return n
})

/** A PNG chunk: length, type, data, checksum. */
export function chunk(type: string, data: Uint8Array) {
  const out = new Uint8Array(data.length + 12)
  const view = new DataView(out.buffer)
  view.setUint32(0, data.length)
  for (let i = 0; i < 4; i++) out[4 + i] = type.charCodeAt(i)
  out.set(data, 8)
  let crc = -1
  for (let i = 4; i < data.length + 8; i++) crc = CRC[(crc ^ out[i]) & 255] ^ (crc >>> 8)
  view.setUint32(data.length + 8, ~crc)
  return out
}

const MOD = 65521
/** zlib's checksum of some bytes. */
export function adler(bytes: Uint8Array) {
  let a = 1
  let b = 0
  for (let i = 0; i < bytes.length;) {
    // As many as fit before the sums could pass 32 bits.
    for (const end = Math.min(i + 3800, bytes.length); i < end; i++) b += a += bytes[i]
    a %= MOD
    b %= MOD
  }
  return b * 65536 + a
}
/** The checksum of two runs of bytes one after the other, from each one's own. */
function joined(first: number, second: number, length: number) {
  const [a1, b1] = [first % 65536, Math.floor(first / 65536)]
  const [a2, b2] = [second % 65536, Math.floor(second / 65536)]
  const a = (a1 + a2 - 1 + MOD) % MOD
  const b = (b1 + b2 + (length % MOD) * ((a1 - 1 + MOD) % MOD)) % MOD
  return b * 65536 + a
}

/** Bytes as zlib keeps them uncompressed: pieces of at most 65,535. */
function stored(bytes: Uint8Array) {
  const MAX = 65535
  const out = new Uint8Array(bytes.length + Math.ceil(bytes.length / MAX) * 5)
  const view = new DataView(out.buffer)
  let to = 0
  for (let i = 0; i < bytes.length; i += MAX) {
    const piece = bytes.subarray(i, i + MAX)
    view.setUint16(to + 1, piece.length, true)
    view.setUint16(to + 3, ~piece.length, true)
    out.set(piece, to + 5)
    to += piece.length + 5
  }
  return out
}

/** The chunk a card keeps the checksums of its top and bottom in. */
export const SUMS = 'scOr'

/** The card with `score` ("$1,234") on it. */
export function drawScore(card: Uint8Array, score: string) {
  const view = new DataView(card.buffer, card.byteOffset, card.byteLength)
  const parts = [card.subarray(0, 8)]
  const band = drawBand(score)
  let sums = [0, 0]
  let pixels = 0
  for (let at = 8; at < card.length;) {
    const length = view.getUint32(at)
    const type = String.fromCharCode(...card.subarray(at + 4, at + 8))
    const next = at + length + 12
    if (type === SUMS) sums = [view.getUint32(at + 8), view.getUint32(at + 12)]
    else if (type !== 'IDAT') parts.push(card.subarray(at, next))
    else if (++pixels === 1) parts.push(card.subarray(at, next))
    else if (pixels === 2) parts.push(chunk('IDAT', stored(band)))
    else {
      const below = (CARD.height - CARD.top - CARD.band) * (CARD.width + 1)
      const sum = joined(joined(sums[0], adler(band), band.length), sums[1], below)
      const bottom = card.slice(at + 8, at + 8 + length)
      new DataView(bottom.buffer).setUint32(length - 4, sum)
      parts.push(chunk('IDAT', bottom))
    }
    at = next
  }
  const out = new Uint8Array(parts.reduce((n, p) => n + p.length, 0))
  let to = 0
  for (const part of parts) {
    out.set(part, to)
    to += part.length
  }
  return out
}
