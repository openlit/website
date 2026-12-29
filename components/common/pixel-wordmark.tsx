import { SpriteG, type SpriteName } from '@/components/home/pixel-critters'

/*
 * The footer's sign-off: "OpenLIT" in chunky pixel letters, each cell pushed
 * back into a block (cream face, light top, grey side), with OpenLIT's own
 * otters standing on top and a floor of dark tiles fading out below.
 * Every face of one kind is a single path, so it stays a handful of nodes.
 */

const C = 10 // one pixel of a letter
const D = 6 // how far each block runs back (up and to the right)

// Letters on a 7-row grid; lowercase sits on rows 2 to 6.
const LETTERS: string[][] = [
  ['.###.', '#...#', '#...#', '#...#', '#...#', '#...#', '.###.'], // O
  ['.....', '.....', '####.', '#...#', '####.', '#....', '#....'], // p
  ['.....', '.....', '.###.', '#...#', '#####', '#....', '.####'], // e
  ['.....', '.....', '####.', '#...#', '#...#', '#...#', '#...#'], // n
  ['#....', '#....', '#....', '#....', '#....', '#....', '#####'], // L
  ['###', '.#.', '.#.', '.#.', '.#.', '.#.', '###'], // I
  ['#####', '..#..', '..#..', '..#..', '..#..', '..#..', '..#..'], // T
]

const cells = new Set<string>()
let col = 0
for (const rows of LETTERS) {
  rows.forEach((line, r) =>
    [...line].forEach((ch, c) => {
      if (ch === '#') cells.add(`${col + c},${r}`)
    })
  )
  col += rows[0].length + 1
}
const COLS = col - 1
const filled = (x: number, y: number) => cells.has(`${x},${y}`)

let front = ''
let top = ''
let side = ''
for (const key of cells) {
  const [x, y] = key.split(',').map(Number)
  const X = x * C
  const Y = y * C
  front += `M${X} ${Y}h${C}v${C}h${-C}z`
  if (!filled(x, y - 1)) top += `M${X} ${Y}h${C}l${D} ${-D}h${-C}z`
  if (!filled(x + 1, y)) side += `M${X + C} ${Y}l${D} ${-D}v${C}l${-D} ${D}z`
}

const BASE = 7 * C
const WIDTH = COLS * C + D

// Floor tiles: rows of slanted tiles, fading as they come forward.
const FLOOR = [0, 1, 2, 3].map((row) => {
  const h = 5
  const y = BASE + 4 + row * (h + 2)
  const shift = row * (h + 2)
  let d = ''
  for (let i = -1; i < COLS / 2 + 2; i++) {
    // Leave a few gaps so it reads as loose tiles, not a stripe.
    if ((i * 7 + row * 3) % 11 === 0) continue
    const x = i * 2 * C + (row % 2) * C - shift + 8
    d += `M${x} ${y}h${2 * C - 3}l${-h} ${h}h${-(2 * C - 3)}z`
  }
  return { d, opacity: 0.55 - row * 0.13 }
})

// Who stands where: [sprite, centre x, top of the block they stand on, scale].
const CREW: [SpriteName, number, number, number, boolean?][] = [
  ['flag', 2.5 * C + D / 2, 0, 1.35],
  ['laptop', 14.5 * C + D / 2, 2 * C, 1.35],
  ['fish', 20 * C + D / 2, 2 * C, 1.35, true],
  ['chill', 31.5 * C + D / 2, 0, 0.85],
  ['lantern', 36.5 * C + D / 2, 0, 1.35, true],
]

export default function PixelWordmark({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox={`-12 -40 ${WIDTH + 24} ${BASE + 76}`}
      aria-hidden="true"
      shapeRendering="crispEdges"
      className={`block h-auto w-full ${className}`}
    >
      {FLOOR.map((f, i) => (
        <path key={i} d={f.d} fill="#22222a" opacity={f.opacity} />
      ))}
      <path d={side} fill="#8c8880" />
      <path d={top} fill="#d8d0bd" />
      <path d={front} fill="#f3efe5" />
      {CREW.map(([name, x, y, px, flip]) => (
        <SpriteG key={name} name={name} x={x} y={y - D / 2} px={px} flip={flip} />
      ))}
    </svg>
  )
}
