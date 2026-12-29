/* Pictures made of squares, that a scene (SVG) and its game (canvas) can both draw. */

import { memo } from 'react'
import type { Part } from './paint'

/** A picture's rows as runs of one colour, `px` to a square, its top left at (x, y). */
export function runs(
  grid: string[],
  colors: Record<string, string>,
  px: number,
  x: number,
  y: number
) {
  return grid.flatMap((row, r) =>
    [...row.matchAll(/([a-zA-Z])\1*/g)].map((m): Part => [
      x + m.index * px,
      y + r * px,
      m[0].length * px,
      px,
      colors[m[1]],
    ])
  )
}

/** A picture's squares, in a scene. */
export const Squares = memo(function Squares({ of }: { of: readonly Part[] }) {
  return of.map(([x, y, w, h, fill], i) => (
    <rect key={i} x={x} y={y} width={w} height={h} fill={fill} />
  ))
})
