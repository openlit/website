#!/usr/bin/env node
/**
 * Share cards (Open Graph / X), 1200 x 630, in the site's pixel style: the
 * dark floor grid, the page's hero line with its pixel line in orange, and
 * for feature pages the feature's close-up framed on the right.
 *
 *   node scripts/og-images.mjs
 *
 *   node scripts/og-images.mjs ko ja     only those languages
 *
 * Writes public/static/images/og/<page>.png (English) and og/<code>/<page>.png.
 * Every word comes from the page's words (data/ and locales/<code>).
 *
 * Fonts: Inter (Bold, Regular) and, for other scripts, macOS's own. The pixel
 * line is drawn from the 5 x 7 bitmap font below, or from small type scaled up.
 */
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import sharp from 'sharp'
// The data files import each other without extensions.
import '../lib/agent/test-register.mjs'

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..')
const OUT = path.join(ROOT, 'public/static/images/og')
const W = 1200
const H = 630

const C = {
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
const RTL = new Set(['ar', 'ur'])
/** A right-to-left line may start with a Latin name: a mark says which way it reads. */
const directed = (str, locale) => (RTL.has(locale) ? `\u200f${str}` : str)
/** Written without spaces between words. */
const NO_SPACES = new Set(['zh', 'ja'])

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

/** Text as a transparent PNG, wrapped to `width`. */
async function text(str, { size, weight = 'bold', color, width, locale = 'en', spacing = 0 }) {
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
  '!': ['#', '#', '#', '#', '#', '.', '#'],
  '?': ['.###.', '#...#', '....#', '...#.', '..#..', '.....', '..#..'],
  ':': ['.', '.', '#', '.', '.', '.', '#'],
  "'": ['#', '#'],
  '’': ['#', '#'],
  '+': ['.....', '.....', '..#..', '..#..', '#####', '..#..', '..#..'],
  '-': ['....', '....', '....', '####'],
  $: ['..#..', '.####', '#.#..', '.###.', '..#.#', '####.', '..#..'],
  '%': ['##..#', '##..#', '...#.', '..#..', '.#...', '#..##', '#..##'],
  '&': ['.##..', '#..#.', '.##..', '.#...', '#.#.#', '#..#.', '.##.#'],
}

/** A Latin line in the pixel font, as SVG rects with the hard one-step shadow. */
function pixelLine(str, cell, color) {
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
async function pixelLineScript(str, scale, color, locale) {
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

/* ------------------------------------------------------------------- layout */

/** The faint floor grid, fading out from the left column. */
function floor() {
  const lines = []
  for (let x = 0; x <= W; x += 48) lines.push(`<rect x="${x}" y="0" width="1" height="${H}"/>`)
  for (let y = 0; y <= H; y += 48) lines.push(`<rect x="0" y="${y}" width="${W}" height="1"/>`)
  return Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <defs>
    <radialGradient id="f" cx="30%" cy="40%" r="75%">
      <stop offset="0" stop-color="#fff" stop-opacity="1"/>
      <stop offset="0.7" stop-color="#fff" stop-opacity="0.25"/>
      <stop offset="1" stop-color="#fff" stop-opacity="0"/>
    </radialGradient>
    <mask id="m"><rect width="${W}" height="${H}" fill="url(#f)"/></mask>
  </defs>
  <rect width="${W}" height="${H}" fill="${C.bg}"/>
  <g fill="${C.line}" mask="url(#m)">${lines.join('')}</g>
</svg>`)
}

/** An ember checkerboard of `w` x `h`, the site's .fp-pixels tone in the dark theme. */
function checker(w, h, size = 24) {
  const cells = []
  for (let y = 0; y < h; y += size)
    for (let x = 0; x < w; x += size)
      if ((x / size + y / size) % 2 === 0)
        cells.push(`<rect x="${x}" y="${y}" width="${size}" height="${size}"/>`)
  return Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" shape-rendering="crispEdges"><rect width="${w}" height="${h}" fill="${C.ember1}"/><g fill="${C.ember2}">${cells.join('')}</g></svg>`
  )
}

/** The close-up framed as an app window, bleeding off the right edge. */
async function windowPanel(file) {
  const x = 648
  const y = 78
  const w = W - x + 40
  const h = 474
  const pad = 2
  const shot = await sharp(file)
    .resize(w - pad * 2, h - pad * 2, { fit: 'cover', position: 'left top' })
    .png()
    .toBuffer()
  const frame = Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><rect x="1" y="1" width="${w - 2}" height="${h - 2}" rx="10" fill="${C.surface}" stroke="${C.line2}" stroke-width="2"/></svg>`
  )
  const mask = Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${w - pad * 2}" height="${h - pad * 2}"><rect width="${w - pad * 2}" height="${h - pad * 2}" rx="8" fill="#fff"/></svg>`
  )
  const rounded = await sharp(shot)
    .composite([{ input: mask, blend: 'dest-in' }])
    .png()
    .toBuffer()
  return [
    { input: checker(w, h), left: x - 24, top: y + 24 },
    { input: frame, left: x, top: y },
    { input: rounded, left: x + pad, top: y + pad },
  ]
}

/** A big pixel mark on the right, for pages without a close-up. */
function pixelPanel(label) {
  const x = 700
  const y = 110
  const w = 420
  const h = 410
  const mark = pixelLine(label, label.length > 3 ? 14 : 22, C.ink)
  return [
    { input: checker(w, h, 30), left: x, top: y },
    {
      input: Buffer.from(
        `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><rect x="2" y="2" width="${w - 4}" height="${h - 4}" fill="none" stroke="${C.line2}" stroke-width="4"/></svg>`
      ),
      left: x,
      top: y,
    },
    {
      input: mark.input,
      left: Math.round(x + (w - mark.width) / 2),
      top: Math.round(y + (h - mark.capHeight) / 2),
    },
  ]
}

async function card({ out, locale, eyebrow, line, pixel, sub, url, shot, mark }) {
  const wide = NO_SPACES.has(locale) || locale === 'ko'
  const left = 64
  const colW = shot ? 548 : 600
  /** Where a line starts: at the column's right edge for right-to-left languages. */
  const at = (width) => (RTL.has(locale) ? left + colW - width : left)
  const layers = []

  const logo = await sharp(path.join(ROOT, 'public/static/images/logo.png'))
    .resize(44, 44)
    .png()
    .toBuffer()
  layers.push({ input: logo, left, top: 52 })
  const word = await text('OpenLIT', { size: 30, color: C.ink })
  layers.push({ input: word.input, left: left + 56, top: 52 + Math.round((44 - word.height) / 2) })

  let y = 136
  const eb = await text(eyebrow, {
    size: 18,
    weight: 'semibold',
    color: C.orange,
    locale,
    spacing: 0,
  })
  layers.push({ input: eb.input, left: at(eb.width), top: y })
  y += eb.height + 22

  // The hero line, at the largest size that fits in three lines.
  let head
  for (const size of wide ? [46, 40, 36] : [50, 44, 40]) {
    head = await text(line, { size, color: C.ink, width: colW, locale })
    if (head.height <= size * 1.3 * (wide ? 2 : 3)) break
  }
  layers.push({ input: head.input, left: at(head.width), top: y })
  y += head.height + 22

  let px
  // The bitmap font has English letters only; other scripts are drawn small and scaled up.
  if (/[^\x00-\x7f]/.test(pixel)) {
    for (const scale of [3, 2]) {
      px = await pixelLineScript(pixel, scale, C.orange, locale)
      if (px.width <= colW) break
    }
  } else {
    let cell = 7
    px = pixelLine(pixel, cell, C.orange)
    while (px.width > colW && cell > 3) px = pixelLine(pixel, --cell, C.orange)
  }
  layers.push({ input: px.input, left: at(px.width), top: y })
  y += px.height + 26

  // The page's one-line answer, if it fits above the footer.
  if (sub) {
    for (const size of [22, 20, 18]) {
      const s = await text(sub, { size, weight: 'regular', color: C.ink2, width: colW, locale })
      if (y + s.height <= H - 92) {
        layers.push({ input: s.input, left: at(s.width), top: y })
        break
      }
    }
  }

  const foot = await text(url, { size: 20, weight: 'semibold', color: C.ink3 })
  layers.push({ input: foot.input, left, top: H - 64 })

  const panel = shot ? await windowPanel(shot) : pixelPanel(mark)
  await fs.promises.mkdir(path.dirname(out), { recursive: true })
  await sharp(floor())
    .composite([...panel, ...layers])
    .png({ compressionLevel: 9, palette: true, quality: 90, effort: 10 })
    .toFile(out)
  const kb = Math.round(fs.statSync(out).size / 1024)
  console.log(`${path.relative(ROOT, out)}  ${kb} KB`)
}

/* -------------------------------------------------------------------- pages */

const load = (file) => import(path.join(ROOT, file))
const { FEATURES } = await load('data/features.ts')
const { PRICING } = await load('data/pricing.ts')
const { ABOUT } = await load('data/about.ts')
const { HOME_HERO, HOME_DEFINITION } = await load('data/home.ts')

/** A language's words for the cards. */
async function wordsIn(locale) {
  if (locale === 'en') {
    const shell = (await load('locales/en/ui/shell.ts')).default
    return {
      shell,
      features: {},
      PRICING,
      ABOUT,
      HOME_HERO,
      HOME_DEFINITION,
      home: 'AI cost and ROI',
    }
  }
  const page = (name) => load(`locales/${locale}/pages/${name}.ts`)
  const home = await page('home')
  return {
    shell: (await load(`locales/${locale}/ui/shell.ts`)).default,
    features: (await page('features')).FEATURE_WORDS,
    PRICING: (await page('pricing')).PRICING,
    ABOUT: (await page('about')).ABOUT,
    HOME_HERO: home.HOME_HERO,
    HOME_DEFINITION: home.HOME_DEFINITION,
    home: home.HOME_KEYWORDS[0].replace(/^./, (c) => c.toUpperCase()),
  }
}

const screen = (slug) =>
  path.join(ROOT, `public/static/images/features/screens/${slug}-dark-1600.webp`)
const file = (locale, name) => path.join(OUT, locale === 'en' ? '' : locale, `${name}.png`)
const host = (locale, p) => `openlit.io${locale === 'en' ? '' : `/${locale}`}${p === '/' ? '' : p}`

// Every language, or those named: node scripts/og-images.mjs ko ja
const ALL = ['en', 'zh', 'vi', 'ko', 'ja', 'es', 'ar', 'ur']
const only = process.argv.slice(2).filter((a) => ALL.includes(a))
for (const locale of only.length ? only : ALL) {
  const t = await wordsIn(locale)
  const e = t.shell.dests
  for (const base of FEATURES) {
    const f = { ...base, ...t.features[base.slug] }
    await card({
      out: file(locale, `features-${f.slug}`),
      locale,
      eyebrow: `${e.features} / ${f.name}`,
      line: f.hero.line,
      pixel: f.hero.pixel,
      sub: f.summary,
      url: host(locale, `/features/${f.slug}`),
      shot: screen(f.slug),
    })
  }
  await card({
    out: file(locale, 'home'),
    locale,
    eyebrow: t.home,
    line: t.HOME_HERO.line,
    pixel: t.HOME_HERO.pixel,
    sub: t.HOME_DEFINITION,
    url: host(locale, '/'),
    shot: screen('roi'),
  })
  await card({
    out: file(locale, 'pricing'),
    locale,
    eyebrow: e.pricing,
    line: t.PRICING.hero.line,
    pixel: t.PRICING.hero.pixel,
    sub: t.PRICING.hero.sub,
    url: host(locale, '/pricing'),
    mark: '$0',
  })
  await card({
    out: file(locale, 'about-us'),
    locale,
    eyebrow: e.about,
    line: t.ABOUT.hero.line,
    pixel: t.ABOUT.hero.pixel,
    sub: t.ABOUT.hero.sub,
    url: host(locale, '/about-us'),
    mark: 'ROI',
  })
}
