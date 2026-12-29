/**
 * Original pixel-art critters for OpenLIT, built around the Otter mascot.
 * Each sprite is a grid of palette keys; '.' is empty. Overlays use '_' to keep
 * the pixel underneath. Drawn once, as runs of rects with crisp edges, into one
 * cached sprite sheet (spriteSheet, served as /sprites.svg); SpriteG (inside
 * another SVG) and Sprite (on its own) each place one <use> of it.
 */

export const PALETTE: Record<string, string> = {
  k: '#120c08', // outline
  b: '#8a5530', // fur
  d: '#5f3519', // dark fur
  c: '#ecd7b4', // muzzle and belly
  e: '#0b0b0b', // eye
  n: '#2a1a12', // nose
  g: '#3a3a46', // metal
  s: '#1c2a10', // screen
  l: '#c6f24e', // lime
  o: '#f97316', // OpenLIT orange
  y: '#ffd166', // flame
  f: '#8fb8cf', // fish
  w: '#f6f2ea', // white
  j: '#3fbf8f', // jade
  p: '#7c8cff', // lapis
}

type Grid = string[]

function paint(base: Grid, width: number, overlays: [number, number, string][]): Grid {
  const rows = base.map((r) => r.padEnd(width, '.').split(''))
  for (const [row, col, s] of overlays) {
    for (let i = 0; i < s.length; i++) {
      if (s[i] !== '_' && rows[row] && col + i < width) rows[row][col + i] = s[i]
    }
  }
  return rows.map((r) => r.join(''))
}

const OTTER: Grid = [
  '....kk....kk....',
  '...kbbkkkkbbk...',
  '..kbbbbbbbbbbk..',
  '..kbbebbbbebbk..',
  '..kbccccccccbk..',
  '..kbcccnncccbk..',
  '...kbccccccbk...',
  '....kkbbbbkk....',
  '...kbbccccbbk...',
  '..kbbccccccbbk..',
  '..kbbccccccbbk..',
  '..kbbccccccbbk..',
  '..kbbccccccbbk..',
  '...kbbccccbbk...',
  '..kkbbbbbbbbkk..',
  '..kddk....kddk..',
  '..kkkk....kkkk..',
]

const W = 18

export const SPRITES = {
  otter: paint(OTTER, W, [
    [10, 1, 'k'],
    [11, 0, 'kd'],
    [12, 0, 'kdk'],
    [13, 1, 'kk'],
  ]),
  laptop: paint(OTTER, W, [
    [9, 3, 'kkkkkkkkkk'],
    [10, 3, 'kgllllssgk'],
    [11, 3, 'kgssllllgk'],
    [12, 3, 'kgslllssgk'],
    [13, 2, 'kkkkkkkkkkkk'],
  ]),
  lantern: paint(OTTER, W, [
    [7, 14, 'kk'],
    [8, 13, 'k__k'],
    [9, 13, 'kkkk'],
    [10, 12, 'bkoyk'],
    [11, 12, 'bkyyk'],
    [12, 13, 'koyk'],
    [13, 13, 'kkkk'],
  ]),
  fish: paint(OTTER, W, [
    [9, 3, '_kffffffk_k'],
    [10, 3, 'kfeffffffkk'],
    [11, 3, '_kffffffk_k'],
  ]),
  flag: paint(OTTER, W, [
    [0, 14, 'kkkk'],
    [1, 14, 'kook'],
    [2, 14, 'kook'],
    [3, 14, 'kkkk'],
    [4, 14, 'k'],
    [5, 14, 'k'],
    [6, 13, 'bk'],
    [7, 13, 'bk'],
    [8, 13, 'k'],
  ]),
  // The building site's foreman (the AI Assistant scene): a hard hat and a clipboard.
  foreman: paint(OTTER, W, [
    [0, 4, 'kkkkkkkk'],
    [1, 3, 'kyywwyyyyk'],
    [2, 1, 'kooooooooooook'],
    [8, 13, 'kkkk'],
    [9, 12, 'kkggkk'],
    [10, 12, 'bkwwwk'],
    [11, 12, 'bkwgwk'],
    [12, 13, 'kwwwk'],
    [13, 13, 'kkkkk'],
  ]),
  // The Why panels' otters, sat on a line: one stressed (worried brows,
  // staring eyes, a frown, a tear, paws on its cheeks), one at ease (shades,
  // a toothy grin, a paw behind its head, a drink).
  stressed: paint(
    [
      '........kkk..........kkk........',
      '.......kbbdk.kkkkkk.kdbbk.......',
      '......kbddbkkbbbbbbkkbddbk......',
      '.....kbbbbbbbbbbbbbbbbbbbbk.....',
      '....kbbbbbbbkkbbbbkkbbbbbbbk....',
      '....kbbbbbkkbbbbbbbbkkbbbbbk....',
      '....kbbbbkkkkbbbbbbkkkkbbbbk....',
      '....kbbbkwwwwkbbbbkwwwwkbbbk....',
      '....kbbbkwkkwkbbbbkwkkwkbbbk....',
      '....kbbbkwkkwkbbbbkwkkwkbbbk....',
      '....kbbbkwwwwkbbbbkwwwwkbbbk....',
      '....kbbbpkkkkcccccckkkkbbbbk....',
      '....kbbbpcccccckkcccccccbbbk....',
      '....kbbbccccccccccccccccbbbk....',
      '....kbbbcccccckkkkccccccbbbk....',
      '....kbbbccccckcccckcccccbbbk....',
      '....kbbbbccccccccccccccbbbbk....',
      '......kkbbbbbbbbbbbbbbbbkk......',
      '.......kbbbbccccccccbbbbk.......',
      '......kbbbbccccccccccbbbbk......',
      '......kbbbbccccccccccbbbbk......',
      '.....kbbbbbccccccccccbbbbbk.....',
      '.....kbbbbbccccccccccbbbbbk.....',
      '.....kddddbccccccccccbddddk.....',
      '.....kkkkkkkkkkkkkkkkkkkkkk.....',
    ],
    32,
    [
      [0, 28, 'p'],
      [1, 28, 'pp'],
      [3, 30, 'p'],
      [4, 30, 'p'],
      [11, 3, 'kkk'],
      [12, 2, 'kbbbk'],
      [13, 2, 'kbbbk'],
      [14, 3, 'kkk'],
      [15, 3, 'kbk'],
      [16, 4, 'kbk'],
      [17, 5, 'kbk'],
      [11, 26, 'kkk'],
      [12, 25, 'kbbbk'],
      [13, 25, 'kbbbk'],
      [14, 26, 'kkk'],
      [15, 26, 'kbk'],
      [16, 25, 'kbk'],
      [17, 24, 'kbk'],
    ]
  ),
  chill: paint(
    [
      '........kkk..........kkk........',
      '.......kbbdk.kkkkkk.kdbbk.......',
      '......kbddbkkbbbbbbkkbddbk......',
      '.....kbbbbbbbbbbbbbbbbbbbbk.....',
      '....kbbbbbbbbbbbbbbbbbbbbbbk....',
      '....kkkkkkkkkkkkkkkkkkkkkkkk....',
      '....kbkwwkkkkkbbbbkwwkkkkkbk....',
      '....kbkwkkkkkkbbbbkwkkkkkkbk....',
      '....kbbkkkkkkbbbbbbkkkkkkbbk....',
      '....kbbbbbbbbbbbbbbbbbbbbbbk....',
      '....kbbbccccccccccccccccbbbk....',
      '....kbbbccccccckkcccccccbbbk....',
      '....kbbbccccccccccccccccbbbk....',
      '....kbbbckcccccccccccckcbbbk....',
      '....kbbbcckwwwwwwwwwwkccbbbk....',
      '....kbbbccckkkkkkkkkkcccbbbk....',
      '....kbbbbccccccccccccccbbbbk....',
      '......kkbbbbbbbbbbbbbbbbkk......',
      '.......kbbbbccccccccbbbbk.......',
      '......kbbbbccccccccccbbbbk......',
      '......kbbbbccccccccccbbbbk......',
      '.....kbbbbbccccccccccbbbbbk.....',
      '.....kbbbbbccccccccccbbbbbk.....',
      '.....kddddbccccccccccbddddk.....',
      '.....kkkkkkkkkkkkkkkkkkkkkk.....',
    ],
    32,
    [
      [0, 0, 'kkkk'],
      [1, 0, 'kbbbk'],
      [2, 0, 'kbbbk'],
      [3, 0, 'kbbk'],
      [4, 0, 'kbbk'],
      [5, 0, 'kbbk'],
      [6, 0, 'kbbk'],
      [7, 0, 'kbbk'],
      [8, 0, 'kbbk'],
      [9, 1, 'kbbk'],
      [10, 1, 'kbbk'],
      [11, 1, 'kbbk'],
      [12, 1, 'kbbk'],
      [13, 1, 'kbbk'],
      [14, 1, 'kbbk'],
      [15, 1, 'kbbk'],
      [16, 2, 'kbbk'],
      [17, 3, 'kbbk'],
      [8, 30, 'l'],
      [9, 30, 'l'],
      [10, 29, 'l'],
      [11, 27, 'kkkkk'],
      [12, 27, 'koook'],
      [13, 27, 'kyyyk'],
      [14, 26, 'kbook'],
      [15, 26, 'kbkkk'],
      [16, 25, 'kbk'],
      [17, 24, 'kbk'],
    ]
  ),
  gift: [
    '...kkk..kkk...',
    '..kyyk..kyyk..',
    '..kyyykkyyyk..',
    '...kkkyykkk...',
    'kkkkkkyykkkkkk',
    'kooookyykooook',
    'kooookyykooook',
    'kkkkkkyykkkkkk',
    '.koookyykoook.',
    '.koookyykoook.',
    '.koookyykoook.',
    '.koookyykoook.',
    '.kkkkkkkkkkkk.',
  ],
  pup: [
    '..k....k..',
    '.kbkkkkbk.',
    '.kbebbebk.',
    '.kbccccbk.',
    '.kccnncck.',
    '..kcccck..',
    '.kbccccbk.',
    '.kbccccbk.',
    '..kbbbbk..',
    '..kk..kk..',
  ],
  bot: [
    '......ll......',
    '......kk......',
    '..kkkkkkkkkk..',
    '..kggggggggk..',
    '..kgllggllgk..',
    '..kggggggggk..',
    '..kggkkkkggk..',
    '..kkkkkkkkkk..',
    '...kooooook...',
    '...koyyyyok...',
    '...kooooook...',
    '....kk..kk....',
    '....kk..kk....',
  ],
} satisfies Record<string, Grid>

export type SpriteName = keyof typeof SPRITES

/** One sprite as runs of rects, as an SVG string. */
function runs(grid: Grid) {
  let out = ''
  grid.forEach((row, y) => {
    let x = 0
    while (x < row.length) {
      const ch = row[x]
      let end = x + 1
      while (end < row.length && row[end] === ch) end++
      if (ch !== '.' && PALETTE[ch]) {
        out += `<rect x="${x}" y="${y}" width="${end - x}" height="1.02" fill="${PALETTE[ch]}"/>`
      }
      x = end
    }
  })
  return out
}

/*
 * Every sprite lives once in one cached file, /sprites.svg (app/sprites.svg),
 * as a <symbol>. Each sprite on a page is then a single <use> pointing at it,
 * not dozens of rects: far fewer elements for the browser to build, and the
 * file is downloaded once for every page. The version in the URL changes
 * whenever a sprite does, so a stale copy is never shown.
 */
export function spriteSheet() {
  const symbols = (Object.keys(SPRITES) as SpriteName[])
    .map((name) => {
      const { w, h } = size(name)
      return `<symbol id="${name}" viewBox="0 0 ${w} ${h}" shape-rendering="crispEdges">${runs(SPRITES[name])}</symbol>`
    })
    .join('')
  return `<svg xmlns="http://www.w3.org/2000/svg">${symbols}</svg>`
}

const VERSION = (() => {
  const text = JSON.stringify(SPRITES) + JSON.stringify(PALETTE)
  let h = 0
  for (let i = 0; i < text.length; i++) h = (h * 31 + text.charCodeAt(i)) | 0
  return (h >>> 0).toString(36)
})()

const href = (name: SpriteName) => `/sprites.svg?v=${VERSION}#${name}`

function size(name: SpriteName) {
  const g = SPRITES[name]
  return { w: g[0].length, h: g.length }
}

/** A sprite inside another SVG, its feet centered on (x, y). */
export function SpriteG({
  name,
  x,
  y,
  px = 6,
  flip = false,
}: {
  name: SpriteName
  x: number
  y: number
  px?: number
  flip?: boolean
}) {
  const { w, h } = size(name)
  const t = flip
    ? `translate(${x + (w * px) / 2},${y - h * px}) scale(${-px},${px})`
    : `translate(${x - (w * px) / 2},${y - h * px}) scale(${px})`
  return (
    <g transform={t}>
      <use href={href(name)} width={w} height={h} />
    </g>
  )
}

/** A standalone sprite. Height follows className; width follows the grid. */
export function Sprite({
  name,
  flip = false,
  className = '',
}: {
  name: SpriteName
  flip?: boolean
  className?: string
}) {
  const { w, h } = size(name)
  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      className={className}
      style={{ aspectRatio: `${w} / ${h}`, transform: flip ? 'scaleX(-1)' : undefined }}
      aria-hidden="true"
    >
      <use href={href(name)} width={w} height={h} />
    </svg>
  )
}
