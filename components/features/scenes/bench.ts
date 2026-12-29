import { LANE, LANES, OTTER_X } from 'lib/toolkit-game'
import { CREAM, GOLD, LINE, NIGHT, ORANGE, STEEL, type Part } from './paint'

/* What the Toolkit scene and its game both draw: the shelves, the ladder and the tools. */

/** Each tool's colour: a skill, a prompt, rules and an MCP server. */
export const INK = ['#c6f24e', '#ffd166', '#7c8cff', '#fa7904'] as const

const MUTED = '#8f8a80'
const OAK = '#6b4a1e'

/** The tools, about 26 wide and 32 high, their middles at (0, 0): a hammer, a scroll, a book, a plug. */
export const TOOL: readonly (readonly Part[])[] = [
  [
    [-13, -16, 26, 13, LINE],
    [-5, -6, 10, 23, LINE],
    [-11, -14, 22, 9, INK[0]],
    [-3, -5, 6, 20, '#a8743a'],
    [-11, -14, 22, 3, CREAM],
  ],
  [
    [-13, -16, 26, 32, LINE],
    [-9, -10, 18, 20, CREAM],
    [-11, -14, 22, 5, INK[1]],
    [-11, 9, 22, 5, INK[1]],
    [-6, -6, 12, 2, MUTED],
    [-6, -1, 9, 2, MUTED],
    [-6, 4, 12, 2, MUTED],
  ],
  [
    [-13, -15, 26, 30, LINE],
    [-11, -13, 22, 26, INK[2]],
    [-11, -13, 5, 26, '#4a55b0'],
    [8, -11, 3, 22, CREAM],
    [-3, -6, 9, 3, CREAM],
    [-3, 0, 6, 3, CREAM],
  ],
  [
    [-8, -17, 7, 11, LINE],
    [1, -17, 7, 11, LINE],
    [-12, -9, 24, 19, LINE],
    [-5, 8, 10, 9, LINE],
    [-6, -15, 3, 9, GOLD],
    [3, -15, 3, 9, GOLD],
    [-10, -7, 20, 15, INK[3]],
    [-10, -7, 20, 3, '#ffb066'],
    [-3, 8, 6, 7, STEEL],
  ],
]

const [left, right] = [LANE.x0 - 40, LANE.x1 + 6]
/** The four shelves agents come along, and the ladder the otter climbs beside them. */
export const SHOP: readonly Part[] = [
  ...[470, 700, 930].flatMap((x): Part[] => [
    [x, 60, 12, 240, LINE],
    [x + 3, 60, 6, 240, '#4a3424'],
  ]),
  ...LANES.flatMap((y, i): Part[] => [
    [left, y, right - left, 12, LINE],
    [left, y + 3, right - left - 3, 6, OAK],
    [left, y + 3, right - left - 3, 2, '#a8743a'],
    // The bench's edge, where a shelf ends.
    [right - 14, y - 6, 17, 18, LINE],
    [right - 11, y - 3, 11, 12, i % 2 ? GOLD : ORANGE],
  ]),
  [OTTER_X - 27, 40, 8, 260, LINE],
  [OTTER_X + 19, 40, 8, 260, LINE],
  [OTTER_X - 25, 40, 4, 260, STEEL],
  [OTTER_X + 21, 40, 4, 260, STEEL],
  ...Array.from({ length: 14 }, (_, i): Part => [OTTER_X - 19, 50 + i * 18, 38, 4, STEEL]),
]

/** A sign holding up a tool, its middle at (0, 0). */
export const CARD: readonly Part[] = [
  [-19, -22, 38, 44, LINE],
  [-17, -20, 34, 40, CREAM],
  [-14, -17, 28, 34, NIGHT],
]
