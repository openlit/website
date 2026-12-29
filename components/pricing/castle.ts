/* The castle of plans, in the pricing scene and in its game. */

/** Each plan's colour, lowest first: the middle, a light and a dark one. */
export const TONES = [
  ['#c6f24e', '#e9ffb0', '#7d9e2a'],
  ['#fa7904', '#ffb066', '#a84e00'],
  ['#7c8cff', '#c2c9ff', '#4a57b8'],
  ['#ffd166', '#fff1c2', '#b7791f'],
] as const
/** What each plan tracks a month, in tokens; the top one is priced with you. */
export const TRACKS = [50e6, 200e6, 1e9, 0]
