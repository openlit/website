import { COLS, GRID, ROWS, TILE, type Kind } from 'lib/data-sources-game'
import { CREAM, GREEN, LINE, NIGHT, ORANGE, RED, STEEL, type Part } from './paint'

/* What the Data sources scene and its game both draw: the stores, the pipes and OpenLIT's tower. */

export const STORES = [
  { name: 'ClickHouse', ink: '#ffd166' },
  { name: 'Tempo', ink: '#8f9cff' },
  { name: 'Prometheus', ink: RED },
  { name: 'Loki', ink: GREEN },
] as const

/** Traces, metrics and logs: the tower's screens, and what waits on the pipes. */
export const SIGNALS = [ORANGE, '#ffd166', GREEN] as const

const EMPTY = '#2a2a35'
const HALF = TILE / 2

/** A length of pipe from a tile's middle to one side: outline, then steel, then the glass inside. */
function arm(side: number, w: number, fill: string, far = HALF): Part {
  const near = w / 2
  if (side === 0) return [-near, -far, w, far + near, fill]
  if (side === 1) return [-near, -near, far + near, w, fill]
  if (side === 2) return [-near, -near, w, far + near, fill]
  return [-far, -near, far + near, w, fill]
}

const pipe = (...sides: number[]): readonly Part[] => [
  ...sides.map((s) => arm(s, 30, LINE)),
  ...sides.map((s) => arm(s, 24, STEEL)),
  ...sides.map((s) => arm(s, 24, '#b9bdc9', HALF - 25)),
  ...sides.map((s) => arm(s, 12, EMPTY)),
]
/** Each kind of pipe as it is before it's turned, its middle at (0, 0). */
export const PIPE: Record<Kind, readonly Part[]> = {
  ...{ straight: pipe(0, 2), bend: pipe(0, 1), cross: pipe(0, 1, 2, 3) },
}

/** What's inside a pipe on one side of a tile: `share` of it, coming in from the side or going out to it. */
export function inside(side: number, share: number, fill: string, comingIn: boolean): Part {
  // Coming in it fills the middle too, so the two halves never lie over each other.
  const len = (comingIn ? HALF + 6 : HALF - 6) * share
  const near = comingIn ? HALF - len : 6
  if (side === 0) return [-6, -near - len, 12, len, fill]
  if (side === 1) return [near, -6, len, 12, fill]
  if (side === 2) return [-6, near, 12, len, fill]
  return [-near - len, -6, len, 12, fill]
}

/** The middle of a tile. */
export const spot = (i: number) =>
  [GRID.x + (i % COLS) * TILE + HALF, GRID.y + Math.floor(i / COLS) * TILE + HALF] as const

const [right, foot] = [GRID.x + COLS * TILE, GRID.y + ROWS * TILE]
export const BOARD: readonly Part[] = [
  [GRID.x - 9, GRID.y - 9, right - GRID.x + 18, 268, LINE],
  [GRID.x - 6, GRID.y - 6, right - GRID.x + 12, foot - GRID.y + 12, '#3a3a48'],
  [GRID.x, GRID.y, right - GRID.x, foot - GRID.y, NIGHT],
  ...Array.from({ length: COLS * ROWS }, (_, i): Part => {
    const [x, y] = spot(i)
    return [x - HALF + 1, y - HALF + 1, TILE - 2, TILE - 2, '#1a1a23']
  }),
]

export const TANK = { x: 462, w: 108, h: 52 }
/** A store's tank on its row: full, and it stays full. */
export function tank(row: number, ink: string): Part[] {
  const y = GRID.y + row * TILE + (TILE - TANK.h) / 2
  const { x, w, h } = TANK
  return [
    [x + w - 2, y + h / 2 - 15, 14, 30, LINE],
    [x + w - 2, y + h / 2 - 12, 14, 24, STEEL],
    [x, y, w, h, LINE],
    [x + 3, y + 3, w - 6, h - 6, STEEL],
    [x + 7, y + 7, w - 14, h - 14, ink],
    [x + 7, y + 7, w - 14, 4, CREAM],
    [x + 10, y + 16, w - 20, 21, LINE],
  ]
}

export const TOWER = { x: 1012, w: 126, top: 28, screens: [66, 95, 124], copies: 158 }
export const TOWER_PARTS: readonly Part[] = [
  ...Array.from({ length: ROWS }, (_, r): Part[] => {
    const y = GRID.y + r * TILE + HALF
    return [
      [right + 2, y - 15, 14, 30, LINE],
      [right + 2, y - 12, 14, 24, STEEL],
    ]
  }).flat(),
  [TOWER.x, TOWER.top, TOWER.w, 300 - TOWER.top, LINE],
  [TOWER.x + 3, TOWER.top + 3, TOWER.w - 6, 297 - TOWER.top, '#3d3d4c'],
  [TOWER.x - 6, TOWER.top - 6, TOWER.w + 12, 14, LINE],
  [TOWER.x - 3, TOWER.top - 3, TOWER.w + 6, 8, ORANGE],
  ...TOWER.screens.map((y): Part => [TOWER.x + 11, y, TOWER.w - 22, 25, LINE]),
  [TOWER.x + 11, TOWER.copies, TOWER.w - 22, 58, LINE],
]
