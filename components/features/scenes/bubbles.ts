import { CREAM, LINE, ORANGE, RED, STEEL, type Part } from './paint'
import { runs } from './squares'

/* What the Topics page's scene (SVG) and its game (canvas) both draw. */

/** Each topic's colour, its light and its shade. */
export const COLORS = [
  ['#fa7904', '#ff9d2e', '#b4530a'],
  ['#7c8cff', '#aab4ff', '#4c5bd4'],
  ['#ffd166', '#ffe8a8', '#c98f1b'],
  ['#3fbf8f', '#7fe0bb', '#24805d'],
  ['#e879c6', '#f7b2e2', '#a8458a'],
  ['#5cc8f5', '#a9e4fb', '#2b84ad'],
]

/** What each asks about: money, a parcel, a way back, a gift, a key, a card. */
const MARKS = [
  ['.kkkk', 'k.k..', '.kkk.', '..k.k', 'kkkk.'],
  ['kkkkk', 'k.k.k', 'k.k.k', 'k...k', 'kkkkk'],
  ['..k..', '.kkkk', 'k.k.k', 'k...k', '.kkk.'],
  ['.k.k.', 'kkkkk', '..k..', 'kk.kk', 'kk.kk'],
  ['.kk..', 'k..k.', '.kk..', '..kk.', '..kk.'],
  ['kkkkk', '.....', 'kkkkk', 'k..kk', 'kkkkk'],
]
export const markOf = (topic: number, px: number, y = 0): Part[] =>
  runs(MARKS[topic], { k: LINE }, px, -2.5 * px, y - 2.5 * px)

/** An empty speech bubble in three shades of a colour, its middle at (0, 0). */
export function bubble([mid, light, dark]: readonly string[], w: number, h: number): Part[] {
  const [x, y] = [-w / 2, -h / 2]
  return [
    [x + 4, y, w - 8, h, LINE],
    [x, y + 4, w, h - 8, LINE],
    [x + 10, y + h - 4, 16, 10, LINE],
    [x + 6, y + 4, w - 12, h - 8, mid],
    [x + 4, y + 6, w - 8, h - 12, mid],
    [x + 14, y + h - 5, 8, 7, dark],
    [x + 6, y + 4, w - 12, 5, light],
    [x + 4, y + 6, 5, h - 16, light],
    [x + 6, y + h - 9, w - 12, 5, dark],
  ]
}

/** Spam: a red bubble with a scowl. */
export const spam = (w: number, h: number): Part[] => [
  ...bubble([RED, '#ff8a80', '#b3302a'], w, h),
  ...runs(
    ['kk.....kk', '.kk...kk.', '..k...k..', '.........', '..kkkkk..'],
    { k: LINE },
    4,
    -18,
    -13
  ),
]

/** The otter's band and blade, its feet at (0, 0), facing right, at three to a square. */
export const NINJA: readonly Part[] = [
  [-16, -44, 32, 6, RED],
  [-24, -43, 9, 5, RED],
  [-28, -39, 7, 5, RED],
  [14, -27, 6, 6, LINE],
  ...Array.from({ length: 9 }, (_, i): Part => [17 + i * 3, -33 - i * 4, 7, 8, LINE]),
  ...Array.from({ length: 9 }, (_, i): Part => [19 + i * 3, -31 - i * 4, 3, 5, i ? CREAM : ORANGE]),
  [15, -26, 4, 4, STEEL],
]
