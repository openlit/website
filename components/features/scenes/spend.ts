import { HEIGHT } from 'lib/alerts-game'
import { CREAM, GOLD, LINE, NIGHT, ORANGE, RED, STEEL, type Part } from './paint'

/* The chart of spend the Alerts page's scene (SVG) and its game (canvas) both draw. */

/** Where the chart starts, its floor and top, and the room each column has. */
export const CHART = { x: 480, y: 50, floor: 262, foot: 290, pitch: 106 }
export const columnX = (i: number) => CHART.x + CHART.pitch * (i + 0.5)
/** The agents whose spend it is. */
export const AGENTS = ['checkout', 'support', 'search', 'billing', 'triage', 'docs']

/** The empty chart for `n` columns: a dark board, and a line every so often. */
export function chartOf(n: number): Part[] {
  const { x, y, floor, foot, pitch } = CHART
  const w = n * pitch
  return [
    [x - 6, y - 6, w + 12, foot - y + 12, LINE],
    [x - 3, y - 3, w + 6, foot - y + 6, ORANGE],
    [x, y, w, foot - y, NIGHT],
    ...[40, 80, 120, 160].map((up): Part => [x, floor - up, w, 1, '#23232e']),
    // Up here it's too late.
    ...Array.from({ length: n * 4 }, (_, i): Part => {
      return [x + (i * w) / (n * 4), floor - HEIGHT.top - 4, w / (n * 8), 4, '#7a2c28']
    }),
  ]
}
/** The strip under the columns that their names are on. */
export const footOf = (n: number): Part[] => [
  [CHART.x, CHART.floor, n * CHART.pitch, CHART.foot - CHART.floor, '#1d1d26'],
  [CHART.x, CHART.floor, n * CHART.pitch, 3, STEEL],
]
/** The alert line across it, `y` up from the floor being 0. */
export const lineOf = (n: number, fill: string): Part[] =>
  Array.from({ length: n * 6 }, (_, i): Part => {
    const step = (n * CHART.pitch) / (n * 6)
    return [CHART.x + i * step, -2, step * 0.65, 4, fill]
  })

const LOOKS = {
  calm: ['#3fbf8f', '#7fe0bb', '#24805d'],
  over: [RED, '#ff9a8f', '#b3302a'],
  gold: [GOLD, '#ffe8a8', '#c98f1b'],
}
type Look = keyof typeof LOOKS

/** A column `h` high, its foot's middle at (0, 0): asleep, or cross once it's over the line. */
export function columnOf(h: number, look: Look, hat = false): Part[] {
  const [mid, light, dark] = LOOKS[look]
  const face: Part[] =
    look === 'calm'
      ? [
          [-19, 15 - h, 12, 4, LINE],
          [7, 15 - h, 12, 4, LINE],
          [-4, 23 - h, 8, 3, LINE],
        ]
      : [
          [-21, 11 - h, 15, 14, CREAM],
          [6, 11 - h, 15, 14, CREAM],
          [-14, 16 - h, 7, 8, LINE],
          [7, 16 - h, 7, 8, LINE],
          // Cross brows, meeting in the middle.
          ...(look === 'over'
            ? ([
                [-23, 7 - h, 9, 5, LINE],
                [-15, 10 - h, 9, 5, LINE],
                [6, 10 - h, 9, 5, LINE],
                [14, 7 - h, 9, 5, LINE],
              ] as const)
            : []),
          [-9, 28 - h, 18, 6, LINE],
        ]
  return [
    [-36, 4 - h, 72, h - 4, LINE],
    [-32, -h, 64, 4, LINE],
    [-32, 4 - h, 64, h - 4, mid],
    [-32, 4 - h, 64, 5, light],
    [-32, 4 - h, 6, h - 4, light],
    [25, 9 - h, 7, h - 9, dark],
    ...Array.from({ length: Math.max(0, Math.floor((h - 44) / 16)) }, (_, i): Part => {
      return [-26, 44 - h + i * 16, 51, 3, dark]
    }),
    ...face,
    ...(hat
      ? ([
          [-40, -h - 1, 80, 9, LINE],
          [-30, -h - 17, 60, 18, LINE],
          [-37, -h + 1, 74, 4, STEEL],
          [-26, -h - 13, 52, 14, STEEL],
          [-22, -h - 13, 16, 5, CREAM],
        ] as const)
      : []),
  ]
}

/** The otter's mallet, held at (0, 0), its head up at the top. */
export const MALLET: readonly Part[] = [
  [-4, -36, 8, 42, LINE],
  [-2, -36, 4, 40, '#b7793e'],
  [-21, -60, 42, 28, LINE],
  [-17, -56, 34, 20, ORANGE],
  [-17, -56, 34, 5, '#ff9d2e'],
  [-17, -56, 5, 20, CREAM],
  [12, -56, 5, 20, CREAM],
]
