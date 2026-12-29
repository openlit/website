/*
 * What the share cards are drawn with (og-images.mjs, score-cards.mjs): their size,
 * colours and fonts, and the site's pixel type.
 */
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import sharp from 'sharp'
// The data and lib files import each other without extensions.
import '../lib/agent/test-register.mjs'

const { DIGITS } = await import('../lib/score-card.ts')

export const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..')
export const W = 1200
export const H = 630

export const C = {
  bg: '#08080b',
  surface: '#0f0f13',
  ink: '#f6f2ea',
  ink2: '#b0aaa0',
  ink3: '#85807a',
  line: 'rgba(246,242,234,0.07)',
  line2: 'rgba(246,242,234,0.15)',
  orange: '#fa7904',
  shadow: '#3a3e4a',
  ember1: '#8a2b16',
  ember2: '#5a1d10',
}

function findFont(names) {
  const dirs = [path.join(os.homedir(), 'Library/Fonts'), '/Library/Fonts', '/System/Library/Fonts']
  // Inter from https://github.com/rsms/inter/releases, if it isn't installed.
  if (process.env.FONT_DIR) dirs.unshift(process.env.FONT_DIR)
  for (const n of names)
    for (const d of dirs) {
      const p = path.join(d, n)
      if (fs.existsSync(p)) return p
    }
  throw new Error(`Font not found: ${names.join(', ')}`)
}
const FONT = {
  bold: findFont(['Inter-Bold.otf', 'Inter-Bold.ttf']),
  regular: findFont(['Inter-Regular.otf', 'Inter-Regular.ttf']),
  semibold: findFont(['Inter-SemiBold.otf', 'Inter-SemiBold.ttf', 'Inter-Bold.otf']),
}
/** Fonts for the scripts Inter doesn't have, from macOS. The rest use Inter. */
const SCRIPT_FONT = {
  zh: { family: 'Hiragino Sans GB', file: 'Hiragino Sans GB.ttc' },
  ja: { family: 'Hiragino Sans', file: 'ヒラギノ角ゴシック W6.ttc' },
  ko: { family: 'Apple SD Gothic Neo', file: 'AppleSDGothicNeo.ttc' },
  ar: { family: 'SF Arabic', file: 'SFArabic.ttf' },
  ur: { family: 'SF Arabic', file: 'SFArabic.ttf' },
}
for (const font of Object.values(SCRIPT_FONT))
  font.path = findFont([font.file, font.file.normalize('NFD')])
export const RTL = new Set(['ar', 'ur'])
/** A right-to-left line may start with a Latin name: a mark says which way it reads. */
const directed = (str, locale) => (RTL.has(locale) ? `\u200f${str}` : str)
/** Written without spaces between words. */
export const NO_SPACES = new Set(['zh', 'ja'])

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

/** Text as a transparent PNG, wrapped to `width`. */
export async function text(
  str,
  { size, weight = 'bold', color, width, locale = 'en', spacing = 0 }
) {
  const script = SCRIPT_FONT[locale]
  const fontfile = script?.path ?? FONT[weight]
  const family = script?.family ?? 'Inter'
  const style = script
    ? weight === 'regular'
      ? ''
      : ' Bold'
    : weight === 'bold'
      ? ' Bold'
      : weight === 'semibold'
        ? ' Semi-Bold'
        : ''
  const { data, info } = await sharp({
    text: {
      text: `<span foreground="${color}">${esc(directed(str, locale))}</span>`,
      font: `${family}${style} ${size}`,
      fontfile,
      rgba: true,
      dpi: 72,
      width,
      wrap: NO_SPACES.has(locale) ? 'char' : 'word',
      align: RTL.has(locale) ? 'right' : 'left',
      spacing,
    },
  })
    .png()
    .toBuffer({ resolveWithObject: true })
  return { input: data, width: info.width, height: info.height }
}

/* ---------------------------------------------------------------- pixel font */

// 5 columns, rows 0-6 above the baseline, 7-8 below it. '#' is a pixel.
const GLYPHS = {
  A: ['.###.', '#...#', '#...#', '#####', '#...#', '#...#', '#...#'],
  B: ['####.', '#...#', '#...#', '####.', '#...#', '#...#', '####.'],
  C: ['.###.', '#...#', '#....', '#....', '#....', '#...#', '.###.'],
  D: ['####.', '#...#', '#...#', '#...#', '#...#', '#...#', '####.'],
  E: ['#####', '#....', '#....', '####.', '#....', '#....', '#####'],
  F: ['#####', '#....', '#....', '####.', '#....', '#....', '#....'],
  G: ['.###.', '#...#', '#....', '#.###', '#...#', '#...#', '.####'],
  H: ['#...#', '#...#', '#...#', '#####', '#...#', '#...#', '#...#'],
  I: ['###', '.#.', '.#.', '.#.', '.#.', '.#.', '###'],
  J: ['..###', '...#.', '...#.', '...#.', '#..#.', '#..#.', '.##..'],
  K: ['#...#', '#..#.', '#.#..', '##...', '#.#..', '#..#.', '#...#'],
  L: ['#....', '#....', '#....', '#....', '#....', '#....', '#####'],
  M: ['#...#', '##.##', '#.#.#', '#.#.#', '#...#', '#...#', '#...#'],
  N: ['#...#', '#...#', '##..#', '#.#.#', '#..##', '#...#', '#...#'],
  O: ['.###.', '#...#', '#...#', '#...#', '#...#', '#...#', '.###.'],
  P: ['####.', '#...#', '#...#', '####.', '#....', '#....', '#....'],
  Q: ['.###.', '#...#', '#...#', '#...#', '#.#.#', '#..#.', '.##.#'],
  R: ['####.', '#...#', '#...#', '####.', '#.#..', '#..#.', '#...#'],
  S: ['.####', '#....', '#....', '.###.', '....#', '....#', '####.'],
  T: ['#####', '..#..', '..#..', '..#..', '..#..', '..#..', '..#..'],
  U: ['#...#', '#...#', '#...#', '#...#', '#...#', '#...#', '.###.'],
  V: ['#...#', '#...#', '#...#', '#...#', '#...#', '.#.#.', '..#..'],
  W: ['#...#', '#...#', '#...#', '#.#.#', '#.#.#', '#.#.#', '.#.#.'],
  X: ['#...#', '#...#', '.#.#.', '..#..', '.#.#.', '#...#', '#...#'],
  Y: ['#...#', '#...#', '.#.#.', '..#..', '..#..', '..#..', '..#..'],
  Z: ['#####', '....#', '...#.', '..#..', '.#...', '#....', '#####'],
  a: ['.....', '.....', '.###.', '....#', '.####', '#...#', '.####'],
  b: ['#....', '#....', '####.', '#...#', '#...#', '#...#', '####.'],
  c: ['.....', '.....', '.###.', '#....', '#....', '#....', '.###.'],
  d: ['....#', '....#', '.####', '#...#', '#...#', '#...#', '.####'],
  e: ['.....', '.....', '.###.', '#...#', '#####', '#....', '.###.'],
  f: ['..##', '.#..', '####', '.#..', '.#..', '.#..', '.#..'],
  g: ['.....', '.....', '.####', '#...#', '#...#', '#...#', '.####', '....#', '.###.'],
  h: ['#....', '#....', '####.', '#...#', '#...#', '#...#', '#...#'],
  i: ['#', '.', '#', '#', '#', '#', '#'],
  j: ['..#', '...', '..#', '..#', '..#', '..#', '..#', '#.#', '.#.'],
  k: ['#...', '#...', '#..#', '#.#.', '##..', '#.#.', '#..#'],
  l: ['#', '#', '#', '#', '#', '#', '#'],
  m: ['.....', '.....', '##.#.', '#.#.#', '#.#.#', '#.#.#', '#.#.#'],
  n: ['.....', '.....', '####.', '#...#', '#...#', '#...#', '#...#'],
  o: ['.....', '.....', '.###.', '#...#', '#...#', '#...#', '.###.'],
  p: ['.....', '.....', '####.', '#...#', '#...#', '#...#', '####.', '#....', '#....'],
  q: ['.....', '.....', '.####', '#...#', '#...#', '#...#', '.####', '....#', '....#'],
  r: ['....', '....', '#.##', '##..', '#...', '#...', '#...'],
  s: ['.....', '.....', '.####', '#....', '.###.', '....#', '####.'],
  t: ['.#..', '.#..', '####', '.#..', '.#..', '.#..', '..##'],
  u: ['.....', '.....', '#...#', '#...#', '#...#', '#...#', '.####'],
  v: ['.....', '.....', '#...#', '#...#', '#...#', '.#.#.', '..#..'],
  w: ['.....', '.....', '#...#', '#.#.#', '#.#.#', '#.#.#', '.#.#.'],
  x: ['.....', '.....', '#...#', '.#.#.', '..#..', '.#.#.', '#...#'],
  y: ['.....', '.....', '#...#', '#...#', '#...#', '#...#', '.####', '....#', '.###.'],
  z: ['.....', '.....', '#####', '...#.', '..#..', '.#...', '#####'],
  ...DIGITS,
  '!': ['#', '#', '#', '#', '#', '.', '#'],
  '?': ['.###.', '#...#', '....#', '...#.', '..#..', '.....', '..#..'],
  ':': ['.', '.', '#', '.', '.', '.', '#'],
  "'": ['#', '#'],
  '’': ['#', '#'],
  '+': ['.....', '.....', '..#..', '..#..', '#####', '..#..', '..#..'],
  '-': ['....', '....', '....', '####'],
  '%': ['##..#', '##..#', '...#.', '..#..', '.#...', '#..##', '#..##'],
  '&': ['.##..', '#..#.', '.##..', '.#...', '#.#.#', '#..#.', '.##.#'],
}

/** A Latin line in the pixel font, as SVG rects with the hard one-step shadow. */
export function pixelLine(str, cell, color) {
  let x = 0
  const rects = []
  for (const ch of str) {
    if (ch === ' ') {
      x += 3
      continue
    }
    const g = GLYPHS[ch]
    if (!g) throw new Error(`No pixel glyph for "${ch}"`)
    g.forEach((row, y) =>
      [...row].forEach((p, cx) => {
        if (p === '#') rects.push([x + cx, y])
      })
    )
    x += Math.max(...g.map((r) => r.length)) + 1
  }
  const w = (x - 1) * cell
  const shadow = Math.max(2, Math.round(cell * 0.6))
  const draw = (dx, fill) =>
    rects
      .map(
        ([cx, cy]) =>
          `<rect x="${cx * cell + dx}" y="${cy * cell + dx}" width="${cell}" height="${cell}" fill="${fill}"/>`
      )
      .join('')
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w + shadow}" height="${9 * cell + shadow}" shape-rendering="crispEdges">${draw(shadow, C.shadow)}${draw(0, color)}</svg>`
  return {
    input: Buffer.from(svg),
    width: w + shadow,
    height: 9 * cell + shadow,
    capHeight: 7 * cell,
  }
}

/** Chinese pixel line: the text drawn small, then scaled up with hard edges. */
export async function pixelLineScript(str, scale, color, locale) {
  const script = SCRIPT_FONT[locale]
  const small = await sharp({
    text: {
      text: `<span foreground="${color}">${esc(directed(str, locale))}</span>`,
      font: `${script?.family ?? 'Inter'} Bold 14`,
      fontfile: script?.path ?? FONT.bold,
      rgba: true,
      dpi: 72,
    },
  })
    .raw()
    .toBuffer({ resolveWithObject: true })
  const { data, info } = small
  for (let i = 3; i < data.length; i += 4) data[i] = data[i] > 100 ? 255 : 0
  const big = await sharp(data, { raw: info })
    .resize(info.width * scale, info.height * scale, { kernel: 'nearest' })
    .png()
    .toBuffer()
  // The same one-step shadow under it.
  const s = Math.max(2, Math.round(scale * 0.6))
  const shadowRgb = sharp(data, { raw: info })
  const { data: sd } = await shadowRgb.raw().toBuffer({ resolveWithObject: true })
  for (let i = 0; i < sd.length; i += 4) {
    sd[i] = 0x3a
    sd[i + 1] = 0x3e
    sd[i + 2] = 0x4a
  }
  const shadow = await sharp(sd, { raw: info })
    .resize(info.width * scale, info.height * scale, { kernel: 'nearest' })
    .png()
    .toBuffer()
  const w = info.width * scale + s
  const h = info.height * scale + s
  const input = await sharp({
    create: { width: w, height: h, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } },
  })
    .composite([
      { input: shadow, left: s, top: s },
      { input: big, left: 0, top: 0 },
    ])
    .png()
    .toBuffer()
  return { input, width: w, height: h, capHeight: info.height * scale }
}
