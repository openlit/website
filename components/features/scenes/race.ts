import { BLUE, CREAM, GOLD, LINE, ORANGE, STEEL, type Part } from './paint'

/* The hill race's karts, roads and gate, for the Experiments scene and its game. */

/** Each size of model, and the road it fits: small, medium, big. */
export const COLORS = [GOLD, BLUE, ORANGE]
export const DIRT = '#5b4433'
export const DIRT_LOW = '#47352a'
/** How wide and how high each size of kart is. */
const KARTS = [
  { w: 54, h: 15 },
  { w: 66, h: 19 },
  { w: 82, h: 24 },
]
/** How far a kart's driver sits above the road. */
export const seatOf = (size: number) => KARTS[size].h + 2

/** One, two or three blocks: how big a model is, its middle on (x, y). */
export const blocks = (size: number, x: number, y: number, fill: string): Part[] =>
  Array.from({ length: size + 1 }, (_, i): Part => [
    ...([x - 11 + i * 8, y + 7 - (i + 1) * 5, 6, (i + 1) * 5] as const),
    fill,
  ])

/** A kart facing right, its wheels on (0, 0): the bigger the model, the bigger its engine. */
export function kartOf(size: number, fill: string): Part[] {
  const { w, h } = KARTS[size]
  const [x, y] = [-w / 2, -h - 7]
  const wheel = 15 + size * 3
  const wheels = [x + 3, w / 2 - wheel - 3].flatMap((a): Part[] => [
    [a, -wheel + 2, wheel, wheel - 4, LINE],
    [a + 2, -wheel, wheel - 4, wheel, LINE],
    [a + 5, -wheel + 5, wheel - 10, wheel - 10, STEEL],
  ])
  const pipes = Array.from({ length: size + 1 }, (_, i): Part[] => [
    [x - 9, y + 1 + i * 7, 14, 6, LINE],
    [x - 7, y + 2 + i * 7, 12, 3, STEEL],
  ])
  return [
    ...pipes.flat(),
    [x - 3, y, w + 6, h, LINE],
    [x, y - 3, w, h + 6, LINE],
    [x, y, w, h, fill],
    [x, y, w, 3, 'rgba(255, 255, 255, 0.45)'],
    [w / 2 - 8, y + 5, 6, 5, CREAM],
    [x, y + h - 5, w, 5, 'rgba(18, 12, 8, 0.25)'],
    ...wheels,
  ]
}

/** A gate over the road, its feet at (x, y): its sign is 74 by 22, from (x - 37, y - 128). */
export const gateAt = (x: number, y: number): Part[] => [
  ...[-34, 24].flatMap((d): Part[] => [
    [x + d - 2, y - 108, 14, 112, LINE],
    [x + d + 1, y - 108, 8, 112, STEEL],
  ]),
  [x - 41, y - 132, 82, 32, LINE],
]
