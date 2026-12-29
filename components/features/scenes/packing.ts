import { BELT, CELL, COLS, CRATE, ROWS } from 'lib/datasets-game'
import { CREAM, LINE, ORANGE, RED, STEEL, type Part } from './paint'

/* What the Datasets scene and its game both draw: the belt, the crate, the shelf, the bin and the examples. */

/** Each kind of example: its colour, and its light edge. */
export const PAINT: readonly (readonly [string, string])[] = [
  ['#fa7904', '#ffb066'],
  ['#7c8cff', '#b5bfff'],
  ['#3fbf8f', '#8fe3c2'],
  ['#ffd166', '#ffe9b0'],
  ['#d97bc8', '#f3b8e8'],
]
const DULL = ['#77747f', '#a5a2ad'] as const

/** One page of an example, its corner at (x, y): a coloured card with lines of words, or a crack. */
export function page(x: number, y: number, s: number, paint: number, broken = false, dull = false) {
  const [mid, light] = dull ? DULL : PAINT[paint]
  const u = s / 10
  const parts: Part[] = [
    [x, y, s, s, LINE],
    [x + u / 2, y + u / 2, s - u, s - u, mid],
    [x + u / 2, y + u / 2, s - u, u, light],
  ]
  if (broken) {
    const zig = [4, 5.6, 4.2, 2.8, 4.4]
    zig.forEach((at, i) => {
      parts.push([x + at * u, y + (0.5 + i * 1.8) * u, 3 * u, 1.8 * u, LINE])
      parts.push([x + (at + 0.8) * u, y + (0.5 + i * 1.8) * u, 1.4 * u, 1.8 * u, RED])
    })
  } else {
    parts.push([x + 2.4 * u, y + 3.4 * u, 5.2 * u, u, LINE])
    parts.push([x + 2.4 * u, y + 5.8 * u, 3.6 * u, u, LINE])
  }
  return parts
}

const WOOD = '#8a5a2a'
const DARK = '#5f3519'
const PALE = '#b8803f'
export const WIDE = COLS * CELL
export const HIGH = ROWS * CELL
/** The crate's front edge, where its version is written. */
export const LIP = { y: CRATE.y + HIGH, h: 20 }

const { x, y } = CRATE
export const CRATE_PARTS: readonly Part[] = [
  [x - 13, y - 9, WIDE + 26, HIGH + 32, LINE],
  [x - 10, y - 6, WIDE + 20, HIGH + 26, WOOD],
  [x - 10, y - 6, WIDE + 20, 3, PALE],
  [x - 10, LIP.y, WIDE + 20, 3, PALE],
  [x - 10, y - 3, 3, HIGH + 3, PALE],
  [x - 3, y - 3, WIDE + 6, HIGH + 3, DARK],
  [x, y, WIDE, HIGH, '#1d1410'],
  ...Array.from({ length: COLS * ROWS }, (_, i): Part => {
    const [c, r] = [i % COLS, Math.floor(i / COLS)]
    return [x + c * CELL + 1, y + r * CELL + 1, CELL - 2, CELL - 2, '#2b1e17']
  }),
]

const END = BELT.x1 + 8
export const BELT_PARTS: readonly Part[] = [
  ...[644, 954].flatMap((at): Part[] => [
    [at - 7, BELT.y + 8, 14, 300 - BELT.y - 8, LINE],
    [at - 4, BELT.y + 8, 8, 300 - BELT.y - 8, STEEL],
  ]),
  [BELT.x0 - 28, BELT.y - 2, END - BELT.x0 + 28, 18, LINE],
  [BELT.x0 - 25, BELT.y + 1, END - BELT.x0 + 22, 12, '#4a4a58'],
  [BELT.x0 - 25, BELT.y + 1, END - BELT.x0 + 22, 3, STEEL],
  ...Array.from({ length: 21 }, (_, i): Part => [BELT.x0 - 16 + i * 30, BELT.y + 7, 5, 5, LINE]),
]

/** Where the belt ends: what's left on it is thrown away. */
export const BIN = { x: 1046, y: 206, w: 88 }
export const BIN_PARTS: readonly Part[] = [
  [BIN.x - 9, BIN.y - 3, BIN.w + 18, 15, LINE],
  [BIN.x - 6, BIN.y, BIN.w + 12, 9, STEEL],
  [BIN.x - 3, BIN.y + 12, BIN.w + 6, 88 + 3, LINE],
  [BIN.x, BIN.y + 12, BIN.w, 85, '#5b6070'],
  [BIN.x, BIN.y + 12, 6, 85, STEEL],
  // A red cross: what doesn't belong.
  ...[0, 1, 2, 3, 4, 5, 6].flatMap((i): Part[] => [
    [BIN.x + 24 + i * 6, BIN.y + 32 + i * 6, 8, 8, RED],
    [BIN.x + 60 - i * 6, BIN.y + 32 + i * 6, 8, 8, RED],
  ]),
]

/** The shelf of saved versions, and where each stands on it. */
export const SLOTS = [
  [514, 162],
  [590, 162],
  [514, 222],
  [590, 222],
] as const
export const SHELF_PARTS: readonly Part[] = [
  [472, 108, 10, 192, LINE],
  [622, 108, 10, 192, LINE],
  [474, 108, 6, 192, DARK],
  [624, 108, 6, 192, DARK],
  ...[162, 222].flatMap((at): Part[] => [
    [470, at, 164, 9, LINE],
    [472, at + 1, 160, 6, WOOD],
    [472, at + 1, 160, 2, PALE],
  ]),
]

/** A small packed crate, its bottom middle at (x, y); its label goes on the pale strip. */
export const box = (cx: number, by: number): Part[] => [
  [cx - 30, by - 40, 60, 40, LINE],
  [cx - 27, by - 37, 54, 37, WOOD],
  [cx - 27, by - 37, 54, 4, ORANGE],
  [cx - 27, by - 5, 54, 5, DARK],
  [cx - 20, by - 27, 40, 17, CREAM],
]
