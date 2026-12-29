import type { Answer, Rule } from 'lib/evaluations-game'
import { BLUE, CREAM, GOLD, GREEN, LINE, NIGHT, ORANGE, RED, STEEL, type Part } from './paint'
import { runs } from './squares'

/*
 * The courthouse where answers are judged, drawn as squares: for the scene
 * (SVG) and its game (canvas) alike. An answer is a card that can be read at a
 * glance: what was asked on top, then the assistant's face and what it
 * answered about, then its source and its cost.
 */

export const CARD = { x: 800, y: 194, w: 190, h: 176 }
/** The board of rules, held up by the columns. */
export const BOARD = { x: 580, y: 30, w: 440, h: 58 }
/** Where a failed answer goes, and a passed one. */
export const FAIL = { x: 510, y: 172 }
export const PASS = { x: 1090, y: 172 }

/** What people ask about: an order, a login, a return, a gift. */
const SUBJECTS = [
  {
    colors: { l: '#b4bdff', m: BLUE, d: '#4d5bd0', w: CREAM },
    grid: [
      ...['kkkkkkkkkk', 'kllmwwmllk', 'kmmmwwmmmk', 'kkkkkkkkkk', 'klmmwwmmmk'],
      ...['klmmmmmmdk', 'klmmmmmmdk', 'klmmmmmmdk', 'kddddddddk', 'kkkkkkkkkk'],
    ],
  },
  {
    colors: { l: '#fff0c2', m: GOLD, d: '#c98f1f', w: CREAM },
    grid: [
      ...['..kkkkkk..', '.klllmmmk.', '.klmkkmmk.', '.klmkkmdk.', '.kmmmmmdk.'],
      ...['..kkmmkk..', '...kmmkkk.', '...kmmmmk.', '...kmmkkk.', '...kddk...'],
    ],
  },
  {
    colors: { l: '#a5ecd0', m: GREEN, d: '#1f8a63', w: CREAM },
    grid: [
      ...['.kkk..kkk.', 'klllkkmmmk', 'klmmmmmmdk', 'kkkmmmmkkk', '..klmmdk..'],
      ...['..klmmdk..', '..klmmdk..', '..klmmdk..', '..kddddk..', '..kkkkkk..'],
    ],
  },
  {
    colors: { l: '#ffc4ea', m: '#e077c0', d: '#a8478c', w: CREAM },
    grid: [
      ...['.kkk..kkk.', 'kmmmkkmmmk', '.kkmmmmkk.', 'kkkkkkkkkk', 'klllwwlllk'],
      ...['kkkkkkkkkk', '.klmwwmdk.', '.klmwwmdk.', '.kddwwddk.', '.kkkkkkkk.'],
    ],
  },
]
const subject = (i: number, px: number, x: number, y: number) =>
  runs(SUBJECTS[i].grid, { ...SUBJECTS[i].colors, k: LINE }, px, x - 5 * px, y - 5 * px)

const HEAD = ['..kkkkkkkkkk..', '.kggggggggggk.', 'kggssssssssggk']
const JAW = ['kggssssssssggk', '.kddddddddddk.', '..kkkkkkkkkk..']
const SMILE = ['kggsessssesggk', 'kggsessssesggk', 'kggssssssssggk', 'kggsessssesggk']
const FROWN = ['kggesssssseggk', 'kggseesseesggk', 'kggssssssssggk', 'kggsseeeessggk']
/** The assistant's face: a green smile, or a red scowl. */
const face = (polite: boolean, px: number, x: number, y: number) =>
  runs(
    [...HEAD, ...(polite ? [...SMILE, 'kggsseeeessggk'] : [...FROWN, 'kggsessssesggk']), ...JAW],
    {
      k: LINE,
      g: '#c9ccd4',
      d: STEEL,
      s: polite ? '#17301f' : '#3a1414',
      e: polite ? '#9df25c' : RED,
    },
    px,
    x - 7 * px,
    y - 5.5 * px
  )

/** A blue tag with a footnote's [1] on it: the answer says where it got that. */
const tag = (px: number, x: number, y: number) =>
  runs(
    [
      ...['bbbbbbbbbbbbb', 'bwwbbbwbbbwwb', 'bwbbbwwbbbbwb', 'bwbbbbwbbbbwb'],
      ...['bwbbbbwbbbbwb', 'bwwbbwwwbbwwb', 'bbbbbbbbbbbbb'],
    ],
    { b: '#4d5bd0', w: '#ffffff' },
    px,
    x - 6.5 * px,
    y - 3.5 * px
  )

const coin = (x: number, y: number): Part[] => [
  [x - 8, y - 6, 16, 12, LINE],
  [x - 6, y - 8, 12, 16, LINE],
  [x - 6, y - 5, 12, 10, GOLD],
  [x - 2, y - 4, 4, 8, '#b7791f'],
]

/** An answer's card, its middle on (0, 0). */
export function cardOf(a: Omit<Answer, 'id'>): Part[] {
  const { w, h } = CARD
  const [x, y] = [-w / 2, -h / 2]
  return [
    [x - 3, y, w + 6, h, LINE],
    [x, y - 3, w, h + 6, LINE],
    [x, y, w, h, CREAM],
    // What was asked: a question mark, and the subject.
    [x, y, w, 58, '#3a3a46'],
    ...runs(['yyyy', '...y', '.yyy', '.y..', '....', '.y..'], { y: GOLD }, 5, x + 46, y + 14),
    ...subject(a.asked, 4.4, 34, y + 29),
    // Who answered, and about what.
    ...face(a.polite, 5, x + 52, y + 94),
    ...subject(a.about, 5.4, 46, y + 94),
    // Where from, and for how much.
    [x, y + h - 42, w, 42, '#e4dccb'],
    ...(a.source
      ? tag(3.4, x + 40, y + h - 21)
      : [0, 1, 2, 3].flatMap((i): Part[] => [
          [x + 18 + i * 12, y + h - 33, 7, 2, '#a59c8b'],
          [x + 18 + i * 12, y + h - 11, 7, 2, '#a59c8b'],
        ])),
    ...Array.from({ length: a.coins }, (_, i) => coin(w / 2 - 20 - i * 21, y + h - 21)).flat(),
  ]
}

/** A rule's picture on the board, about 34 across, its middle on (x, y). */
export function badge(rule: Rule, x: number, y: number): Part[] {
  if (rule === 'polite') return face(true, 2.4, x, y)
  if (rule === 'source') return tag(2.6, x, y)
  if (rule === 'cost') return coin(x, y)
  return [...subject(0, 1.7, x - 10, y), ...subject(0, 1.7, x + 10, y)]
}

/** A tick, or a cross: what the stamp leaves, 9 squares across, its middle on (0, 0). */
export const mark = (pass: boolean, px: number, fill: string) =>
  runs(
    pass
      ? ['.......xx', '......xxx', '.....xxx.', 'xx..xxx..', 'xxxxxx...', '.xxxx....', '..xx.....']
      : ['xx...xx', 'xxx.xxx', '.xxxxx.', '..xxx..', '.xxxxx.', 'xxx.xxx', 'xx...xx'],
    { x: fill },
    px,
    (pass ? -4.5 : -3.5) * px,
    -3.5 * px
  )

const STONE = '#c9ccd4'
const column = (x: number): Part[] => [
  [x - 27, 91, 54, 209, LINE],
  [x - 24, 94, 48, 10, STONE],
  [x - 18, 104, 36, 184, STONE],
  [x - 21, 104, 3, 184, LINE],
  [x + 18, 104, 3, 184, LINE],
  [x - 10, 106, 4, 180, STEEL],
  [x + 1, 106, 4, 180, STEEL],
  [x + 12, 104, 6, 184, STEEL],
  [x - 24, 288, 48, 12, STONE],
]
/** The columns, and the slab they stand on. */
export const COURT: readonly Part[] = [...column(620), ...column(980)]

const button = ({ x, y }: { x: number; y: number }, pass: boolean): Part[] => {
  const paint = pass ? GREEN : RED
  return [
    [x - 41, y - 38, 82, 76, LINE],
    [x - 38, y - 41, 76, 82, LINE],
    [x - 38, y - 38, 76, 76, paint],
    [x - 32, y - 32, 64, 64, NIGHT],
    ...mark(pass, 6, paint).map(([a, b, w, h, f]): Part => [a + x, b + y, w, h, f]),
  ]
}
/** The way out on each side: the shredder under a cross, the door to people under a tick. */
export const WAYS: readonly Part[] = [
  ...button(FAIL, false),
  ...button(PASS, true),
  [FAIL.x - 47, 232, 94, 68, LINE],
  [FAIL.x - 44, 235, 88, 62, '#5a5f6d'],
  [FAIL.x - 44, 235, 88, 5, STEEL],
  [FAIL.x - 34, 246, 68, 8, LINE],
  [FAIL.x + 26, 264, 8, 8, ORANGE],
  ...[-30, -18, -6, 6].map((d): Part => [FAIL.x + d, 272, 7, 25, CREAM]),
]

/** A judge's wig, for an otter at 3 to a square whose top is at (x, y). */
export const wig = (x: number, y: number): Part[] => [
  [x - 18, y - 6, 36, 18, LINE],
  [x - 24, y, 48, 30, LINE],
  [x - 15, y - 3, 30, 12, CREAM],
  [x - 21, y + 3, 9, 24, CREAM],
  [x + 12, y + 3, 9, 24, CREAM],
  [x - 21, y + 12, 9, 3, STEEL],
  [x - 21, y + 20, 9, 3, STEEL],
  [x + 12, y + 12, 9, 3, STEEL],
  [x + 12, y + 20, 9, 3, STEEL],
  // The face between them.
  [x - 12, y + 9, 24, 21, '#8a5530'],
  [x - 9, y + 12, 3, 3, LINE],
  [x + 6, y + 12, 3, 3, LINE],
  [x - 9, y + 18, 18, 9, '#ecd7b4'],
  [x - 3, y + 18, 6, 3, LINE],
  [x - 9, y + 27, 18, 3, LINE],
]
