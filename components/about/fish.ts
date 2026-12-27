import { GOLD, LINE, RED, type Part } from '@/components/features/scenes/paint'
import type { Kind } from 'lib/about-game'

/*
 * What swims in the river, in the About page's scene and in its game, all
 * facing left: an AI call, the glowing ones that are wasted spend, the big
 * one, and a surprise bill with teeth.
 */

const SMALL = [
  ...['...kkkk....', '..kllllk.kk', '.klewllmkmk', '.klllmmmmmk', '..kmmmmk.kk'],
  '...kkkk....',
]
const BIG = [
  ...['......kkkkkk......', '...kkkllllllkk....', '..kllllllllllmk.kk', '.klleellllllmmkkmk'],
  ...['.kleewllllmmmmmmmk', '.kllllllmmmmmmmmmk', '.kwwwlmmmmmmmmkkmk', '..kwwwmmmmmmmk.kkk'],
  ...['...kkkmmmmmkk.....', '......kkkkk.......'],
]
const BILL = [
  ...['......kkk......', '.....krrrk.....', '..kkkkrrrkkkk..', '.krrrrrrrrrrrk.'],
  ...['.krrrrrrrrrrrk.', '.kkkwwwwwkkkwk.', '.kwkkwwwkkwwwk.', '.kwkkwwwkkwwwk.'],
  ...['.kwwwwwwwwwwwk.', '.kkwkwkwkwkwkk.', '.krrrrrrrrrrrk.', '.kwkwkwkwkwkwk.'],
  ...['.kwwwwwwwwwwwk.', '.kwkkwwkkwwkkk.', '..k..kk..kk....'],
]
const DARK = { k: LINE, e: LINE, w: '#ffffff' }

/** Each kind's picture and paint, and how many units a cell of it is. */
export const SWIMMERS: Record<
  Kind,
  { grid: string[]; colors: Record<string, string>; cell: number }
> = {
  call: { grid: SMALL, colors: { ...DARK, l: '#a9d4ee', m: '#5b93bd' }, cell: 3 },
  waste: { grid: SMALL, colors: { ...DARK, l: '#fff1c2', m: GOLD }, cell: 4 },
  whale: { grid: BIG, colors: { ...DARK, l: '#fff1c2', m: '#ffb020' }, cell: 4.5 },
  bill: { grid: BILL, colors: { ...DARK, w: '#f6f2ea', r: RED }, cell: 3.5 },
}

/** The boat: its hull's planks from (0, 0), the waterline, and where the rod's tip is. */
export const BOAT: Part[] = [
  [-46, -14, 92, 5, LINE],
  [-43, -12, 86, 14, LINE],
  [-36, 2, 72, 6, LINE],
  [-40, -11, 80, 5, '#a9693c'],
  [-37, -6, 74, 5, '#8a5530'],
  [-33, -1, 66, 5, '#5f3519'],
]
/** The rod, a step at a time up to its tip. */
export const ROD = [0, 1, 2, 3, 4].map((i): Part => [
  10 + i * 6,
  -28 - i * 6,
  8,
  8,
  i > 2 ? '#c98a55' : '#a9693c',
])
export const TIP = { x: 40, y: -50 }
