/* What the Dashboards page's scene (SVG) and its game (canvas) both draw. */

import { LINE, STEEL } from './paint'

/** The otter's cart, facing right, its wheels on (0, 0): x, y, width, height, colour. */
export const CART = [
  [-27, -31, 54, 25, LINE],
  [27, -24, 9, 15, LINE],
  [-24, -28, 48, 19, '#fa7904'],
  [24, -21, 9, 9, '#b4530a'],
  [-24, -28, 48, 5, '#ff9d2e'],
  [-16, -19, 10, 10, '#ffd166'],
  [6, -19, 10, 10, '#ffd166'],
  [-21, -11, 13, 13, LINE],
  [8, -11, 13, 13, LINE],
  [-17, -7, 5, 5, STEEL],
  [12, -7, 5, 5, STEEL],
] as const
/** How high the otter sits in it. */
export const SEAT = -18
