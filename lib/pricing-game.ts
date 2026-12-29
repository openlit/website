import { clamp, STEP } from './game.ts'

/*
 * Plan Pinball's rules, apart from how it looks (pricing-game.tsx draws it).
 * A castle with a floor for each plan. Every bumper the ball hits is tokens
 * tracked: they fill the floor's plan, and a full plan opens the gate up to
 * the next one, where each hit pays more. Fall between the flippers and the
 * ball drops a floor; only off the lowest is it lost. Filling the top floor
 * is the jackpot: another ball, and the gates shut for another round that
 * pays more. A place is in the scene's units on its floor (y grows
 * downwards), times seconds.
 */

export const ROOM = { x0: 620, x1: 1020, top: 16, foot: 300 }
export const MID = (ROOM.x0 + ROOM.x1) / 2
export const BALL = 10
export const FLIPPER = { y: 246, out: 84, length: 67, r: 6 }
/** How far each flipper hangs, and how far it swings up. */
const REST = 0.42
const UP = -0.5
const SWING = 13
export const GATE_HALF = 42
const BALLS = 3
const GRAVITY = 430
const TOP_SPEED = 820
const KICK = 400
/** A ball lost this soon after it's served is served again, once. */
const SAFE = 14
/** Seconds between floors. */
const TRAVEL = 0.42

type Bumper = { x: number; y: number; r: number }
/** A floor: what it pays a hit, the hits that fill it, and what's on it. The top one has no gate. */
export const FLOORS: { pays: number; fills: number; gate: number; bumpers: Bumper[] }[] = [
  {
    ...{ pays: 5, fills: 6, gate: 920 },
    bumpers: [
      { x: 706, y: 92, r: 24 },
      { x: 800, y: 74, r: 24 },
      { x: 762, y: 150, r: 24 },
    ],
  },
  {
    ...{ pays: 10, fills: 9, gate: 720 },
    bumpers: [
      { x: 934, y: 88, r: 22 },
      { x: 846, y: 70, r: 22 },
      { x: 884, y: 146, r: 22 },
      { x: 680, y: 134, r: 18 },
    ],
  },
  {
    ...{ pays: 20, fills: 12, gate: 920 },
    bumpers: [
      { x: 690, y: 78, r: 20 },
      { x: 770, y: 62, r: 20 },
      { x: 730, y: 138, r: 20 },
      { x: 820, y: 124, r: 20 },
      { x: 968, y: 140, r: 18 },
    ],
  },
  {
    ...{ pays: 50, fills: 14, gate: 0 },
    bumpers: [
      { x: 820, y: 96, r: 38 },
      { x: 700, y: 84, r: 20 },
      { x: 940, y: 84, r: 20 },
      { x: 692, y: 158, r: 16 },
      { x: 948, y: 158, r: 16 },
    ],
  },
]
const JACKPOT = 1000

type Point = { x: number; y: number }
type Line = [number, number, number, number]
type Travel = { from: Point; to: Point; up: boolean; t: number }

/** The walls every floor has: its sides, cut corners, and slopes down to the flippers. */
export const WALLS: Line[] = [
  [ROOM.x0, ROOM.top + 30, ROOM.x0, 198],
  [ROOM.x1, ROOM.top + 30, ROOM.x1, 198],
  [ROOM.x0, ROOM.top + 30, ROOM.x0 + 30, ROOM.top],
  [ROOM.x1, ROOM.top + 30, ROOM.x1 - 30, ROOM.top],
  [ROOM.x0, 198, MID - FLIPPER.out, FLIPPER.y - FLIPPER.r],
  [ROOM.x1, 198, MID + FLIPPER.out, FLIPPER.y - FLIPPER.r],
]

export function newGame(random: () => number = Math.random) {
  const g = {
    ...{ random, time: 0, saved: 0, over: false, lap: 1, balls: BALLS },
    floor: 0,
    /** Hits on each floor since its gate last shut. */
    hits: FLOORS.map(() => 0),
    /** Bumpers hit since a flipper last touched the ball. */
    combo: 0,
    ball: { x: 0, y: 0, vx: 0, vy: 0, spin: 0 },
    /** On its way between floors. */
    travel: null as Travel | null,
    safe: 0,
    /** Seconds the ball has hardly moved. */
    stuck: 0,
    side: 1,
    /** What the player holds, left then right, and each flipper's angle. */
    held: [false, false],
    /** Seconds both stay up after Space. */
    both: 0,
    angle: [REST, REST],
    turn: [0, 0],
  }
  serve(g)
  return g
}
export type Game = ReturnType<typeof newGame>

export type Happened =
  | { type: 'hit'; bumper: number; amount: number; combo: number; x: number; y: number }
  | { type: 'open'; floor: number }
  | { type: 'climb'; floor: number; first: boolean }
  | { type: 'drop' }
  | { type: 'jackpot'; amount: number }
  | { type: 'lost' }
  | { type: 'again' }
  | { type: 'flip' }

export const isOpen = (g: Game, floor: number) =>
  floor < FLOORS.length - 1 && g.hits[floor] >= FLOORS[floor].fills

/** Where a flipper's pivot and tip are: 0 is the left one. */
export function flipperAt(g: Game, i: number) {
  const face = i ? -1 : 1
  const x = MID - face * FLIPPER.out
  const { length, y } = FLIPPER
  const a = g.angle[i]
  return { face, x, y, tx: x + face * Math.cos(a) * length, ty: y + Math.sin(a) * length }
}

/** A new ball, let go on a slope so it rolls to a flipper. */
function serve(g: Pick<Game, 'ball' | 'floor' | 'side' | 'safe' | 'combo' | 'random'>) {
  g.side = -g.side
  g.floor = 0
  g.combo = 0
  g.safe = SAFE
  const x = MID + g.side * (150 + g.random() * 24)
  g.ball = { x, y: 150, vx: 0, vy: 0, spin: 0 }
}

/** The ball meets something `gap` away along (nx, ny), whose surface moves at (sx, sy). */
function bounce(g: Game, gap: number, n: Point, give: number, s: Point = { x: 0, y: 0 }) {
  const b = g.ball
  b.x += n.x * gap
  b.y += n.y * gap
  const into = (b.vx - s.x) * n.x + (b.vy - s.y) * n.y
  if (into >= 0) return
  b.vx -= (1 + give) * into * n.x
  b.vy -= (1 + give) * into * n.y
}

/** The nearest point of a line to the ball, how deep the ball is in it, and which way is out. */
function meets(b: Point, [x0, y0, x1, y1]: Line, r: number) {
  const [dx, dy] = [x1 - x0, y1 - y0]
  const k = clamp(((b.x - x0) * dx + (b.y - y0) * dy) / (dx * dx + dy * dy), 0, 1)
  const [x, y] = [x0 + dx * k, y0 + dy * k]
  const far = Math.hypot(b.x - x, b.y - y) || 0.001
  return far < r ? { x, y, gap: r - far, n: { x: (b.x - x) / far, y: (b.y - y) / far } } : null
}

/** The ceiling, in two parts either side of an open gate. */
function ceiling(g: Game): Line[] {
  const { x0, x1, top } = ROOM
  if (!isOpen(g, g.floor)) return [[x0, top, x1, top]]
  const { gate } = FLOORS[g.floor]
  return [
    [x0, top, gate - GATE_HALF, top],
    [gate + GATE_HALF, top, x1, top],
  ]
}

function hitBumper(g: Game, i: number, out: Happened[]) {
  const { bumpers, pays, fills } = FLOORS[g.floor]
  const { x, y, r } = bumpers[i]
  const b = g.ball
  const far = Math.hypot(b.x - x, b.y - y) || 0.001
  if (far >= r + BALL) return
  // Never straight up and down, or it could stay on one for ever.
  const lean = Math.atan2(b.y - y, b.x - x) + (g.random() - 0.5) * 0.3
  const n = { x: Math.cos(lean), y: Math.sin(lean) }
  bounce(g, r + BALL - far, n, 0.8)
  const speed = b.vx * n.x + b.vy * n.y
  if (speed < KICK) {
    b.vx += (KICK - speed) * n.x
    b.vy += (KICK - speed) * n.y
  }
  g.combo++
  const amount = pays * g.lap * Math.min(5, g.combo)
  g.saved += amount
  const shut = g.hits[g.floor] < fills
  g.hits[g.floor]++
  out.push({ type: 'hit', bumper: i, amount, combo: g.combo, x: b.x, y: b.y })
  if (!shut || g.hits[g.floor] < fills) return
  if (g.floor < FLOORS.length - 1) return void out.push({ type: 'open', floor: g.floor })
  // The top plan is full: the jackpot, and round again.
  const won = JACKPOT * g.lap
  g.saved += won
  g.lap++
  g.balls = Math.min(5, g.balls + 1)
  g.hits.fill(0)
  out.push({ type: 'jackpot', amount: won })
}

function fly(g: Game, dt: number, out: Happened[]) {
  const b = g.ball
  b.vy += GRAVITY * (1 + Math.min(0.6, (g.lap - 1) * 0.12)) * dt
  const fast = Math.hypot(b.vx, b.vy)
  if (fast > TOP_SPEED) {
    b.vx *= TOP_SPEED / fast
    b.vy *= TOP_SPEED / fast
  }
  b.x += b.vx * dt
  b.y += b.vy * dt
  b.spin += (b.vx / BALL) * dt
  for (const line of [...WALLS, ...ceiling(g)]) {
    const m = meets(b, line, BALL)
    if (m) bounce(g, m.gap, m.n, 0.45)
  }
  for (let i = 0; i < FLOORS[g.floor].bumpers.length; i++) hitBumper(g, i, out)
  for (const i of [0, 1]) {
    const f = flipperAt(g, i)
    const m = meets(b, [f.x, f.y, f.tx, f.ty], BALL + FLIPPER.r)
    if (!m) continue
    // The part of the flipper that's touching swings round its pivot.
    const w = g.turn[i] * f.face
    bounce(g, m.gap, m.n, 0.25, { x: -w * (m.y - f.y), y: w * (m.x - f.x) })
    g.combo = 0
  }
}

/** Off one floor and on to the next, up or down. */
function leave(g: Game, up: boolean) {
  const floor = g.floor + (up ? 1 : -1)
  const from = { x: g.ball.x, y: g.ball.y }
  const to = up ? { x: MID, y: 236 } : { x: FLOORS[floor].gate, y: ROOM.top + BALL + 6 }
  g.travel = { from, to, up, t: 0 }
  g.floor = floor
}

function arrive(g: Game, { to, up }: Travel) {
  const lean = (g.random() - 0.5) * 160
  Object.assign(g.ball, { ...to, vx: lean, vy: up ? -500 : 60 })
  g.travel = null
  g.stuck = 0
}

/** Moves the game on by `dt` seconds, at most STEP, and says what happened. */
export function step(g: Game, dt: number): Happened[] {
  const out: Happened[] = []
  if (g.over) return out
  g.time += dt
  g.both = Math.max(0, g.both - dt)
  const b = g.ball
  const parts = 2
  for (let p = 0; p < parts; p++) {
    const d = dt / parts
    for (const i of [0, 1]) {
      const up = g.held[i] || g.both > 0
      const was = g.angle[i]
      g.angle[i] = clamp(was + (up ? -SWING : SWING * 0.7) * d, UP, REST)
      if (up && was === REST) out.push({ type: 'flip' })
      g.turn[i] = (g.angle[i] - was) / d
    }
    if (!g.travel) fly(g, d, out)
  }
  if (g.travel) {
    g.travel.t += dt / TRAVEL
    if (g.travel.t >= 1) arrive(g, g.travel)
    return out
  }
  g.safe -= dt
  // Nothing should hold it still but a raised flipper; if something does, it gets a push.
  const held = g.held[0] || g.held[1]
  g.stuck = Math.hypot(b.vx, b.vy) < 12 && !held ? g.stuck + dt : 0
  if (g.stuck > 1) {
    b.vx += (g.random() - 0.5) * 300
    b.vy -= 200
  }
  if (b.y < ROOM.top - 4) {
    const first = g.hits[g.floor + 1] === 0
    leave(g, true)
    out.push({ type: 'climb', floor: g.floor, first })
  } else if (b.y > ROOM.foot + BALL) {
    if (g.floor > 0) {
      leave(g, false)
      out.push({ type: 'drop' })
    } else if (g.safe > 0) {
      serve(g)
      g.safe = 0
      out.push({ type: 'again' })
    } else {
      g.balls--
      out.push({ type: 'lost' })
      if (g.balls > 0) serve(g)
      else g.over = true
    }
  }
  return out
}

/** Plays a whole game: `play` sets what's held before each step. For tests. */
export function playOut(random: () => number, play: (g: Game) => void, most = 900) {
  const g = newGame(random)
  while (!g.over && g.time < most) {
    play(g)
    step(g, STEP)
  }
  return g
}
