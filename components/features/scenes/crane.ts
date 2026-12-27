import { GROUND } from './kit'

/** The assistant's crane, as its scene draws it. Its game borrows the steel for its masts. */

export const STEEL = '#fa7904'
export const STEEL_LOW = '#b4530a'
/** The bottom of the jib in the scene. */
export const JIB = 98
export const JIB_END = 1036
export const MAST_X = 498
/** The cab, hung from the jib beside the mast. */
export const CAB = { x: MAST_X + 16, w: 84, h: 74 }

/** Crossed bracing along a mast or a jib, between `a` and `b`. */
export function brace(from: number, to: number, a: number, b: number, across: boolean) {
  const size = Math.abs(b - a)
  let d = ''
  for (let p = from, i = 0; p + size <= to; p += size, i++) {
    const [s, e] = i % 2 ? [b, a] : [a, b]
    d += across ? `M${p} ${s}L${p + size} ${e}` : `M${s} ${p}L${e} ${p + size}`
  }
  return d
}
export const MAST_BRACE = brace(JIB + 6, GROUND, MAST_X - 12, MAST_X + 12, false)
export const JIB_BRACE = brace(MAST_X + 14, JIB_END - 6, JIB - 14, JIB, true)
