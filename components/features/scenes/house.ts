/*
 * The house on the Explore page, as its scene (SVG) and its game (canvas)
 * both draw it: where the rooms are, their colours, and what's in them.
 */

export type Kind = 'model' | 'tool' | 'retrieval'

export const LINE = '#120c08'
export const GREY = '#8a8f9c'
export const GOLD = '#ffd166'
export const WOOD = '#c98a4b'
export const NIGHT = '#07070c'

/** Each kind of step's wall, and its colour. */
export const LOOK: Record<Kind, { wall: string; tone: string }> = {
  model: { wall: '#343a6e', tone: '#aab4ff' },
  tool: { wall: '#64491a', tone: GOLD },
  retrieval: { wall: '#1f5445', tone: '#7be0b8' },
}

export const HOUSE = { x: 470, w: 660, top: 64 }
/** The roof's tiers: how far in, how high, and its colour. */
export const ROOF = [
  [-16, 50, '#b4530a'],
  [10, 38, '#d9650a'],
  [36, 26, '#fa7904'],
] as const
export const ROOM = { w: 212, h: 108 }
/** Each floor's top, from the ground up. */
export const FLOORS = [184, 68]
export const LADDER_X = 1108
/** Rooms 1 to 3 go right along the ground floor, 4 to 6 back along the one above. */
export const roomAt = (i: number) => ({
  x: HOUSE.x + 6 + (i < 3 ? i : 5 - i) * (ROOM.w + 6),
  y: FLOORS[i < 3 ? 0 : 1],
})
/** How far across a room its things can go: the end rooms leave space for the ladder. */
export const clearOf = (i: number) => ROOM.w - (i === 2 || i === 3 ? 34 : 0)

const box = (x: number, y: number, w: number, h: number) => `M${x} ${y}h${w}v${h}h${-w}z`

const BOOKS = ['#ef4444', '#7c8cff', GOLD, '#3fbf8f', '#f6f2ea', '#ff8a4c']
const DARK_WOOD = '#7a4a1e'

type Shape = readonly [path: string, fill: string]
/** What a kind of step has in its room, the floor at y = 0. */
export const FURNITURE: Record<Kind, readonly Shape[]> = {
  // A desk and a screen; the robot sits behind it.
  model: [
    [box(8, -24, 58, 6), WOOD],
    [box(12, -18, 5, 18) + box(57, -18, 5, 18), DARK_WOOD],
    [box(46, -40, 20, 15), LINE],
    [box(48, -38, 16, 11), '#c6f24e'],
    [box(50, -35, 10, 2) + box(50, -31, 6, 2), LINE],
  ],
  // A spanner, a hammer and a screwdriver over a workbench with an anvil.
  tool: [
    [box(8, -66, 58, 34), WOOD],
    [box(11, -63, 52, 28), '#8a5a28'],
    ['M17 -60h4v4h4v-4h4v8h-4v14h-4v-14h-4z', '#d9d4cb'],
    ['M34 -60h14v7h-5v15h-4v-15h-5z', GREY],
    ['M54 -60h5v11h-1v11h-3v-11h-1z', '#ff8a4c'],
    [box(4, -24, 66, 7), WOOD],
    [box(9, -17, 6, 17) + box(59, -17, 6, 17), DARK_WOOD],
    ['M30 -30h4v-4h8v4h4v6h-16z', GREY],
  ],
  // Three shelves of books, none quite the same height.
  retrieval: [
    [box(6, -72, 62, 72), DARK_WOOD],
    ...[-68, -46, -24].flatMap((y, row): Shape[] => [
      [box(10, y, 54, 18), '#2a1a10'],
      ...BOOKS.map((_, i): Shape => {
        const short = (i * 5 + row * 3) % 4
        return [box(12 + i * 8.5, y + short + 1, 6, 17 - short), BOOKS[(i + row * 2) % 6]]
      }),
    ]),
  ],
}
