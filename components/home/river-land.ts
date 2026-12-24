/** The river's lie of the land, shared by the scene (river-scene.tsx) and its game (river-game.tsx). */

export const W = 1600
export const H = 400
export const WATER = 292
// The part of the drawing shown: its empty edges trimmed, so the rest draws bigger.
export const VX = 96
export const VW = W - 2 * VX
/** Phones: how much of the river's width shows, and from where. */
export const NARROW_VX = 300
export const NARROW_VW = 1000

/** A stepped mountain: stairs up to a flat top, stairs down. */
export function peak(cx: number, steps: number, base: number, w: number, step: number) {
  let d = `M${cx - steps * w} ${base}`
  for (let j = steps; j >= 1; j--) {
    const y = base - (steps - j + 1) * step
    d += ` L${cx - j * w} ${y} L${cx - (j - 1) * w} ${y}`
  }
  for (let j = 1; j <= steps; j++) {
    d += ` L${cx + j * w} ${base - (steps - j + 1) * step} L${cx + j * w} ${base - (steps - j) * step}`
  }
  return `${d} Z`
}

export const FAR = [
  { cx: 180, n: 12 },
  { cx: 540, n: 9 },
  { cx: 1010, n: 14 },
  { cx: 1380, n: 11 },
]
export const NEAR = [
  { cx: 360, n: 5 },
  { cx: 650, n: 4 },
  { cx: 1180, n: 6 },
  { cx: 1530, n: 5 },
]
