import { TANK } from 'lib/improvements-game'
import { CREAM, GOLD, LINE, ORANGE, STEEL, type Part } from './paint'

/*
 * The gold tank on the Improvements page, as boxes of [x, y, w, h, colour]:
 * the scene (SVG) and its game (canvas) draw the same one.
 */

const { x0, x1, top, floor } = TANK
const w = x1 - x0
/** The rail the otter's cradle hangs from. */
export const RAIL = top - 26
const DEEP = '#e0a02a'

export const TANK_BACK: readonly Part[] = [
  [x0 - 12, top - 12, w + 24, floor - top + 30, LINE],
  [x0, top - 4, w, floor - top + 4, '#17151d'],
  [x0 + 8, top + 6, 5, 60, '#2c2a36'],
]

/** The gold, `level` of the tank full. */
export function goldAt(level: number): Part[] {
  const h = Math.round(Math.max(0, (floor - top) * level))
  const y = floor - h
  if (h < 3) return []
  return [
    [x0, y, w, h, '#f2b63c'],
    [x0, y, w, 5, '#ffe9a8'],
    [x0, y + Math.round(h * 0.62), w, h - Math.round(h * 0.62), DEEP],
  ]
}

export const TANK_FRONT: readonly Part[] = [
  [x0 - 9, top - 9, 8, floor - top + 24, STEEL],
  [x1 + 1, top - 9, 8, floor - top + 24, STEEL],
  [x0 - 9, floor + 3, w + 18, 9, STEEL],
  [x0 - 30, RAIL, w + 60, 10, LINE],
  [x0 - 27, RAIL + 3, w + 54, 4, STEEL],
  ...[x0 - 24, x1 + 14].flatMap((x): Part[] => [
    [x, RAIL, 10, 300 - RAIL, LINE],
    [x + 3, RAIL + 3, 4, 297 - RAIL, STEEL],
  ]),
]

/** The cradle the otter stands in, where its hammer lands on (0, 0). */
export const CRADLE: readonly Part[] = [
  [-66, 26, 62, 14, LINE],
  [-63, 29, 56, 6, ORANGE],
]
/** Where the otter's feet are in it. */
export const FEET = { x: -36, y: 28 }

/** A crack in the glass, `s` big, its middle on (0, 0). */
export const crack = (s: number): Part[] => [
  [-10 * s, -5 * s, 20 * s, 10 * s, LINE],
  [-4 * s, -11 * s, 9 * s, 22 * s, LINE],
  [-16 * s, 1 * s, 8 * s, 4 * s, LINE],
  [8 * s, -9 * s, 8 * s, 4 * s, LINE],
]

/** A steel plate over one, its middle on (0, 0). */
export const PLATE: readonly Part[] = [
  [-19, -16, 38, 32, LINE],
  [-16, -13, 32, 26, STEEL],
  [-16, -13, 32, 4, '#c3c8d2'],
  ...[-13, 9].flatMap((x) => [-9, 6].map((y): Part => [x, y, 4, 4, LINE])),
]

/** Drops of gold falling from a leak: where each is `t` seconds in, for a leak `s` big. */
export function spray(t: number, s: number, seed: number): Part[] {
  return Array.from({ length: 5 + Math.round(s * 9) }, (_, i): Part => {
    const n = Math.sin(seed * 12.9 + i * 78.2) * 43758.5
    const r = n - Math.floor(n)
    const at = (t * (1.3 + r * 0.5) + i * 0.37) % 1
    const size = 4 + r * 3 + s * 3
    const x = (r - 0.5) * 90 * s * at + (i % 2 ? 8 : -8) * s
    return [x, -14 * s * Math.sin(at * 3) + at * at * 76, size, size, i % 3 ? GOLD : CREAM]
  })
}
