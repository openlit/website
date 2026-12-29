import { ARM } from 'lib/roi-game'
import { CREAM, GOLD, LINE, ORANGE, RED, STEEL, type Part } from './paint'

/*
 * The balance beam on the ROI page, as boxes of [x, y, w, h, colour]: the
 * scene (SVG) and its game (canvas) draw the same one.
 */

/** What the beam turns on: its middle. Everything on the beam stands at height 0 from here. */
export const PIVOT = { x: 790, y: 212 }

/** The stand under it, in the scene. */
export const STAND: readonly Part[] = [
  ...[0, 1, 2, 3, 4].flatMap((i): Part[] => {
    const w = 30 + i * 22
    const y = PIVOT.y + 10 + i * 16
    return [
      [PIVOT.x - w / 2 - 3, y, w + 6, 18, LINE],
      [PIVOT.x - w / 2, y + (i ? 0 : 3), w, i ? 16 : 13, i % 2 ? '#c56304' : ORANGE],
    ]
  }),
]

/** The beam itself, round its middle: red at the ends, where things fall off. */
export const BEAM: readonly Part[] = [
  [-ARM - 6, 0, ARM * 2 + 12, 16, LINE],
  [-ARM - 3, 3, ARM * 2 + 6, 10, STEEL],
  [-ARM - 3, 3, ARM * 2 + 6, 3, '#c3c8d2'],
  [-ARM - 3, 3, 26, 10, RED],
  [ARM - 23, 3, 26, 10, RED],
  ...[-3, -2, -1, 1, 2, 3].map((i): Part => [i * 70 - 3, 7, 6, 3, LINE]),
  [-13, -2, 26, 24, LINE],
  [-9, 2, 18, 16, GOLD],
]

/** What an agent costs, as the crate it stands on: bigger for more. Its top is `crateTop` high. */
export const crateTop = (weight: number) => 10 + weight * 11
export function crate(weight: number, poor: boolean): Part[] {
  const h = crateTop(weight)
  const w = 30 + weight * 11
  return [
    [-w / 2 - 3, -h - 3, w + 6, h + 3, LINE],
    [-w / 2, -h, w, h, poor ? RED : '#a8713f'],
    [-w / 2, -h, w, 4, poor ? '#ff9d92' : '#c98d57'],
    [-3, -h + 6, 6, h - 9, poor ? CREAM : GOLD],
  ]
}

/** A gem: what an agent earns. Its foot at height 0. */
export const GEM: readonly Part[] = [
  [-7, -21, 14, 4, LINE],
  [-11, -18, 22, 11, LINE],
  [-7, -7, 14, 4, LINE],
  [-3, -4, 6, 4, LINE],
  [-5, -18, 10, 4, '#aef0dc'],
  [-9, -15, 18, 6, '#3fbf8f'],
  [-6, -9, 12, 3, '#3fbf8f'],
  [-3, -7, 6, 4, '#2a9a70'],
  [-6, -15, 4, 3, '#e0faf2'],
]
