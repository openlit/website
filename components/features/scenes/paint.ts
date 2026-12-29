/* The colours the scenes (SVG) and their games (canvas) both use, light and dark alike. */

/** A block of a picture: where it is, its size and its colour. */
export type Part = readonly [x: number, y: number, w: number, h: number, fill: string]

/** The dark edge round everything. */
export const LINE = '#120c08'
export const STEEL = '#8a8f9c'
export const CREAM = '#f6f2ea'
export const GOLD = '#ffd166'
export const ORANGE = '#fa7904'
export const RED = '#ff5a4c'
export const BLUE = '#7c8cff'
export const GREEN = '#3fbf8f'
/** A sign's dark face. */
export const NIGHT = '#0d0d12'
