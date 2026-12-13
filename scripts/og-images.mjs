#!/usr/bin/env node
/**
 * Share cards (Open Graph / X), 1200 x 630, in the site's pixel style: the
 * dark floor grid, the page's hero line with its pixel line in orange, and
 * for feature pages the feature's close-up framed on the right.
 *
 *   node scripts/og-images.mjs
 *
 * Writes public/static/images/og/<page>.png (English) and
 * public/static/images/og/zh/<page>.png (Chinese). Every word comes from the
 * page's data file (data/<page>.ts and data/<page>.zh.ts).
 *
 * Fonts: Inter (Bold, Regular) for Latin and Hiragino Sans GB for Chinese,
 * from the system (macOS). The pixel line is drawn from the 5 x 7 bitmap
 * font below, so it needs no font file.
 */
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import sharp from 'sharp'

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
  cjk: findFont(['Hiragino Sans GB.ttc', 'STHeiti Medium.ttc']),
}

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

/** Text as a transparent PNG, wrapped to `width`. */
async function text(str, { size, weight = 'bold', color, width, cjk = false, spacing = 0 }) {
  const fontfile = cjk ? FONT.cjk : FONT[weight]
  const family = cjk ? 'Hiragino Sans GB' : 'Inter'
  const style = cjk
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
      text: `<span foreground="${color}">${esc(str)}</span>`,
      font: `${family}${style} ${size}`,
      fontfile,
      rgba: true,
      dpi: 72,
      width,
      wrap: cjk ? 'char' : 'word',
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
async function pixelLineCjk(str, scale, color) {
  const small = await sharp({
    text: {
      text: `<span foreground="${color}">${esc(str)}</span>`,
      font: 'Hiragino Sans GB Bold 14',
      fontfile: FONT.cjk,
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
  const zh = locale === 'zh'
  const left = 64
  const colW = shot ? 548 : 600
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
    cjk: zh,
    spacing: 0,
  })
  layers.push({ input: eb.input, left, top: y })
  y += eb.height + 22

  // The hero line, at the largest size that fits in three lines.
  let head
  for (const size of zh ? [46, 40, 36] : [50, 44, 40]) {
    head = await text(line, { size, color: C.ink, width: colW, cjk: zh })
    if (head.height <= size * 1.3 * (zh ? 2 : 3)) break
  }
  layers.push({ input: head.input, left, top: y })
  y += head.height + 22

  let px
  if (zh && /[^\x00-\x7f]/.test(pixel)) px = await pixelLineCjk(pixel, 3, C.orange)
  else {
    let cell = 7
    px = pixelLine(pixel, cell, C.orange)
    while (px.width > colW && cell > 3) px = pixelLine(pixel, --cell, C.orange)
  }
  layers.push({ input: px.input, left, top: y })
  y += px.height + 26

  // The page's one-line answer, if it fits above the footer.
  if (sub) {
    for (const size of [22, 20, 18]) {
      const s = await text(sub, { size, weight: 'regular', color: C.ink2, width: colW, cjk: zh })
      if (y + s.height <= H - 92) {
        layers.push({ input: s.input, left, top: y })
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

const { FEATURES } = await import(path.join(ROOT, 'data/features.ts'))
const { FEATURES_ZH } = await import(path.join(ROOT, 'data/features.zh.ts'))
const { PRICING } = await import(path.join(ROOT, 'data/pricing.ts'))
const { PRICING_ZH } = await import(path.join(ROOT, 'data/pricing.zh.ts'))
const { ABOUT } = await import(path.join(ROOT, 'data/about.ts'))
const { ABOUT_ZH } = await import(path.join(ROOT, 'data/about.zh.ts'))
const { HOME_HERO, HOME_DEFINITION } = await import(path.join(ROOT, 'data/home.ts'))
const { HOME_HERO_ZH, HOME_DEFINITION_ZH } = await import(path.join(ROOT, 'data/home.zh.ts'))

const OG_EYEBROW = {
  en: { features: 'Features', pricing: 'Pricing', about: 'About', home: 'AI cost and ROI' },
  zh: { features: '功能', pricing: '价格', about: '关于', home: 'AI 成本与 ROI' },
}

const screen = (slug) =>
  path.join(ROOT, `public/static/images/features/screens/${slug}-dark-1600.webp`)
const file = (locale, name) => path.join(OUT, locale === 'zh' ? 'zh' : '', `${name}.png`)
const host = (locale, p) =>
  `openlit.io${locale === 'zh' ? (p === '/' ? '/zh' : `/zh${p}`) : p === '/' ? '' : p}`

for (const locale of ['en', 'zh']) {
  const e = OG_EYEBROW[locale]
  for (const base of FEATURES) {
    const f = locale === 'zh' ? { ...base, ...FEATURES_ZH[base.slug] } : base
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
  const home = locale === 'zh' ? HOME_HERO_ZH : HOME_HERO
  await card({
    out: file(locale, 'home'),
    locale,
    eyebrow: e.home,
    line: home.line,
    pixel: home.pixel,
    sub: locale === 'zh' ? HOME_DEFINITION_ZH : HOME_DEFINITION,
    url: host(locale, '/'),
    shot: screen('roi'),
  })
  const pricing = locale === 'zh' ? PRICING_ZH : PRICING
  await card({
    out: file(locale, 'pricing'),
    locale,
    eyebrow: e.pricing,
    line: pricing.hero.line,
    pixel: pricing.hero.pixel,
    sub: pricing.hero.sub,
    url: host(locale, '/pricing'),
    mark: '$0',
  })
  const about = locale === 'zh' ? ABOUT_ZH : ABOUT
  await card({
    out: file(locale, 'about-us'),
    locale,
    eyebrow: e.about,
    line: about.hero.line,
    pixel: about.hero.pixel,
    sub: about.hero.sub,
    url: host(locale, '/about-us'),
    mark: 'ROI',
  })
}
