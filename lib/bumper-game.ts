/*
 * The rules of the Dashboards page's game, Bumper Cars
 * (components/features/scenes/bumper-game.tsx), apart from its drawing. The
 * otter drives a bumper car on a raised floor with no walls, under a dashboard
 * of the budget each agent has left. Every bill is an agent's: while it's on the
 * floor that agent's bar drains, and an empty bar costs a life. Bills jump on
 * from the sides and drive at it: rammed over the edge, each saves its
 * dollars, more for several in a row, and its agent's bar fills up again. Big
 * bills are heavy; late fees stop, shake, then charge, and a boost straight at
 * one wins. Pushed off itself, the otter loses one of its lives. Distances are
 * the scene's units (y grows downwards), times seconds.
 */

import { toward } from './game.ts'

/** The floor the cars drive on. */
export const FLOOR = { x0: 500, x1: 1100, y: 226 }
const MIDDLE = (FLOOR.x0 + FLOOR.x1) / 2
const GRAVITY = 1500
/** Below here a fallen car is gone. */
const PIT = 420
export const LIVES = 3
/** Whose bills they are: a bar each on the dashboard. */
export const AGENTS = ['support', 'checkout', 'search', 'triage']
/** How full a bar is again after it has run out. */
const AFTER = 0.65
/** The waves that bring the big bills and the late fees. */
export const BIG_FROM = 3
export const LATE_FROM = 5

const DRIVE = 430
const GRIP = 2600
/** How hard the otter's car holds its place when it isn't driving. */
const BRAKE = 1100
const BOOST = 860
const BOOST_FOR = 0.16
export const BOOST_WAIT = 0.9
/** A boost asked for this early still happens, once it can. */
const EARLY = 0.18
const COMBO_FOR = 2.2
const COMBO_MOST = 5
const WIND_UP = 0.75
const RUSH = 640
/** Seconds the otter can't be pushed, after it comes back. */
const SAFE = 1.6
const REST = 1.2

type Kind = 'otter' | 'bill' | 'big' | 'late'
/**
 * Each car's half width, weight and worth, how much of the budget it spends a
 * second, and how much its agent's bar gets back when it's gone.
 */
export const KINDS: Record<
  Kind,
  { r: number; mass: number; pays: number; spends: number; frees: number }
> = {
  otter: { r: 36, mass: 1.35, pays: 0, spends: 0, frees: 0 },
  bill: { r: 32, mass: 1, pays: 10, spends: 0.045, frees: 0.3 },
  big: { r: 47, mass: 2.6, pays: 30, spends: 0.08, frees: 0.55 },
  late: { r: 32, mass: 1.1, pays: 20, spends: 0.06, frees: 0.4 },
}

export type Car = {
  id: number
  kind: Kind
  /** Whose bill it is, in AGENTS. */
  agent: number
  x: number
  y: number
  vx: number
  vy: number
  /** On the floor, jumping or dropping in, or over the edge. */
  at: 'floor' | 'in' | 'off'
  /** Seconds it slides without driving, after a hit. */
  stun: number
  face: 1 | -1
  /** A late fee's turn: following, shaking, charging; and seconds spent on it. */
  mood: 'follow' | 'wind' | 'rush'
  since: number
}

export type Game = {
  otter: Car
  bills: Car[]
  /** Each agent's budget left, 1 being all of it. */
  budget: number[]
  /** -1 to 1 from the keys, or where the pointer is. */
  steer: number
  target: number | null
  /** Set to boost; how long it's still wanted, seconds of it left, and till the next. */
  push: boolean
  asked: number
  boost: number
  charge: number
  safe: number
  lives: number
  wave: number
  left: number
  wait: number
  combo: number
  sinceOut: number
  saved: number
  time: number
  ids: number
  over: boolean
}

export type Happened =
  | { type: 'bump'; x: number; power: number; mine: boolean; ids: [number, number] }
  /** `last` clears the wave. */
  | { type: 'out'; x: number; agent: number; amount: number; combo: number; last: boolean }
  | { type: 'budget'; agent: number }
  | { type: 'fell'; x: number }
  | { type: 'boost' }
  | { type: 'land'; x: number; id: number }
  | { type: 'wave'; n: number }

const sizeOf = (wave: number) => 2 + wave
const atOnce = (wave: number) => Math.min(6, 1 + Math.ceil(wave / 2))
/** Bills spend slower in the first waves. */
const paceOf = (wave: number) => Math.min(1, 0.55 + wave * 0.1)
const speedOf = (wave: number) => Math.min(520, 140 + wave * 26)

const car = (id: number, kind: Kind, of: Partial<Car>): Car => ({
  id,
  kind,
  agent: 0,
  x: MIDDLE,
  y: FLOOR.y,
  vx: 0,
  vy: 0,
  at: 'floor',
  stun: 0,
  face: 1,
  mood: 'follow',
  since: 0,
  ...of,
})

export function newGame(): Game {
  return {
    otter: car(0, 'otter', {}),
    bills: [],
    budget: AGENTS.map(() => 1),
    steer: 0,
    target: null,
    push: false,
    asked: 0,
    boost: 0,
    charge: 0,
    safe: 0,
    lives: LIVES,
    wave: 1,
    left: sizeOf(1),
    wait: 0.8,
    combo: 0,
    sinceOut: 9,
    saved: 0,
    time: 0,
    ids: 1,
    over: false,
  }
}

function pickKind(g: Game, random: () => number): Kind {
  // The first of a new kind always comes with its wave; after that, now and then.
  const first = g.left === sizeOf(g.wave)
  if (first && g.wave === BIG_FROM) return 'big'
  if (first && g.wave === LATE_FROM) return 'late'
  const roll = random()
  if (g.wave >= LATE_FROM && roll < 0.25) return 'late'
  if (g.wave >= BIG_FROM && roll > 0.8) return 'big'
  return 'bill'
}

/** A bill jumps on from the side further from the otter, landing in from the edge. */
function send(g: Game, random: () => number) {
  const side = g.otter.x > MIDDLE === random() < 0.75 ? -1 : 1
  const from = side < 0 ? FLOOR.x0 - 130 : FLOOR.x1 + 130
  const to = side < 0 ? FLOOR.x0 + 70 + random() * 50 : FLOOR.x1 - 70 - random() * 50
  const time = 0.8
  g.bills.push(
    car(g.ids++, pickKind(g, random), {
      agent: Math.floor(random() * AGENTS.length),
      x: from,
      y: FLOOR.y + 40,
      vx: (to - from) / time,
      vy: -40 / time - (GRAVITY * time) / 2,
      at: 'in',
      face: side < 0 ? 1 : -1,
    })
  )
  g.left--
  g.wait = Math.max(0.5, 1.7 - g.wave * 0.09) * (0.8 + random() * 0.4)
}

function drive(b: Car, g: Game, dt: number) {
  b.since += dt
  const away = g.otter.x - b.x
  const to = away < 0 ? -1 : 1
  const speed = speedOf(g.wave)
  if (b.kind === 'late') {
    if (b.mood === 'follow' && b.since > 0.9 && g.otter.at === 'floor') {
      b.mood = 'wind'
      b.since = 0
    } else if (b.mood === 'wind') {
      b.face = to
      b.vx = toward(b.vx, 0, 1500 * dt)
      if (b.since > WIND_UP) {
        b.mood = 'rush'
        b.since = 0
        b.vx = to * RUSH
      }
      return
    } else if (b.mood === 'rush') {
      // Straight on, whatever is there: the edge doesn't stop it.
      b.vx = toward(b.vx, b.face * RUSH, 1800 * dt)
      return
    }
  }
  b.face = to
  let want = to * speed * (b.kind === 'big' ? 0.75 : 1)
  const near = want > 0 ? FLOOR.x1 - b.x : b.x - FLOOR.x0
  // It brakes at the edge, unless the otter is there to push.
  if (near < 54 && Math.abs(away) > KINDS[b.kind].r + KINDS.otter.r + 12) want = 0
  b.vx = toward(b.vx, want, 900 * dt)
}

/** Two cars that touch trade speed by weight; the harder hit slides. */
function bump(a: Car, b: Car, g: Game, out: Happened[]) {
  const [l, r] = a.x <= b.x ? [a, b] : [b, a]
  const over = KINDS[l.kind].r + KINDS[r.kind].r - (r.x - l.x)
  if (over <= 0) return
  const safe = g.safe > 0
  const weight = (c: Car) => KINDS[c.kind].mass * (c.kind === 'otter' && safe ? 40 : 1)
  const [ml, mr] = [weight(l), weight(r)]
  l.x -= (over * mr) / (ml + mr)
  r.x += (over * ml) / (ml + mr)
  const closing = l.vx - r.vx
  if (closing <= 0) return
  const mine = l.kind === 'otter' || r.kind === 'otter'
  // Whoever drove into it, not whoever stood there, does the pushing.
  const strong = l.vx > -r.vx ? l : r
  const hit = (closing * 1.75 * ml * mr) / (ml + mr)
  l.vx -= hit / ml
  r.vx += hit / mr
  const stun = Math.min(0.75, closing / 900)
  if (closing > 170) {
    if (strong !== l && !(l.kind === 'otter' && safe)) l.stun = stun
    if (strong !== r && !(r.kind === 'otter' && safe)) r.stun = stun
    for (const c of [l, r])
      if (c.mood !== 'follow') {
        c.mood = 'follow'
        c.since = 0
      }
    if (g.boost > 0 && mine) {
      const other = l.kind === 'otter' ? r : l
      other.vx += Math.sign(other.x - g.otter.x) * 130
    }
  }
  if (closing > 60)
    out.push({ type: 'bump', x: (l.x + r.x) / 2, power: closing, mine, ids: [l.id, r.id] })
}

/** Where a car in the air comes down. */
export function landsAt(c: Car) {
  const fast = Math.sqrt(Math.max(0, c.vy * c.vy + 2 * GRAVITY * (FLOOR.y - c.y)))
  return c.x + (c.vx * (fast - c.vy)) / GRAVITY
}

/** Moves a car by its speed, and over the edge or onto the floor. */
function move(c: Car, dt: number, out: Happened[]) {
  c.x += c.vx * dt
  if (c.at === 'floor') {
    if (c.stun > 0) {
      c.stun -= dt
      c.vx = toward(c.vx, 0, 420 * dt)
    }
    if (c.x < FLOOR.x0 || c.x > FLOOR.x1) {
      c.at = 'off'
      c.vx = Math.sign(c.x - MIDDLE) * Math.min(420, Math.max(120, Math.abs(c.vx)))
      c.vy = -160
      return true
    }
    return false
  }
  c.vy += GRAVITY * dt
  c.y += c.vy * dt
  if (c.at === 'in' && c.vy > 0 && c.y >= FLOOR.y) {
    c.y = FLOOR.y
    c.vy = 0
    c.vx *= 0.3
    c.at = 'floor'
    c.since = 0
    out.push({ type: 'land', x: c.x, id: c.id })
  }
  return false
}

/** Moves the world on by `dt` and says what happened. */
export function step(g: Game, dt: number, random: () => number = Math.random): Happened[] {
  const out: Happened[] = []
  if (g.over) return out
  const { otter } = g
  g.time += dt
  g.sinceOut += dt
  if (g.sinceOut > COMBO_FOR) g.combo = 0
  g.safe = Math.max(0, g.safe - dt)
  g.charge = Math.max(0, g.charge - dt)
  g.asked = g.push ? EARLY : Math.max(0, g.asked - dt)
  g.push = false
  if (g.boost > 0) {
    g.boost = Math.max(0, g.boost - dt)
    // It ends slowly, so a boost doesn't carry on over the edge.
    if (!g.boost) otter.vx = Math.max(-DRIVE / 2, Math.min(DRIVE / 2, otter.vx))
  }

  if (otter.at === 'floor') {
    const gap = g.target === null ? 0 : g.target - otter.x
    const dir = g.steer || Math.max(-1, Math.min(1, gap / 45))
    if (Math.abs(dir) > 0.1) otter.face = dir > 0 ? 1 : -1
    if (g.asked > 0 && g.charge <= 0 && otter.stun <= 0) {
      g.asked = 0
      g.boost = BOOST_FOR
      g.charge = BOOST_WAIT
      otter.vx = otter.face * BOOST
      out.push({ type: 'boost' })
    }
    if (g.boost <= 0 && otter.stun <= 0)
      otter.vx = toward(otter.vx, dir * DRIVE, (dir ? GRIP : BRAKE) * dt)
  }
  for (const b of g.bills) if (b.at === 'floor' && b.stun <= 0) drive(b, g, dt)

  if (move(otter, dt, out)) {
    g.lives--
    g.combo = 0
    out.push({ type: 'fell', x: otter.x })
  }
  for (const b of g.bills) {
    if (!move(b, dt, out)) continue
    g.combo = g.sinceOut < COMBO_FOR ? Math.min(COMBO_MOST, g.combo + 1) : 1
    g.sinceOut = 0
    const amount = KINDS[b.kind].pays * g.combo
    g.saved += amount
    g.budget[b.agent] = Math.min(1, g.budget[b.agent] + KINDS[b.kind].frees)
    const last = !g.left && g.bills.every((o) => o.at === 'off')
    out.push({ type: 'out', x: b.x, agent: b.agent, amount, combo: g.combo, last })
  }
  for (const b of g.bills) {
    if (b.at !== 'floor') continue
    g.budget[b.agent] -= KINDS[b.kind].spends * paceOf(g.wave) * dt
    if (g.budget[b.agent] > 0) continue
    g.budget[b.agent] = AFTER
    g.lives--
    g.combo = 0
    out.push({ type: 'budget', agent: b.agent })
    // Falling at the time ends it when the fall does.
    if (g.lives <= 0 && otter.at !== 'off') {
      g.over = true
      return out
    }
  }
  g.bills = g.bills.filter((b) => b.y < PIT)

  const on = [otter, ...g.bills].filter((c) => c.at === 'floor')
  for (let i = 0; i < on.length; i++)
    for (let j = i + 1; j < on.length; j++) bump(on[i], on[j], g, out)

  if (otter.at === 'off' && otter.y > PIT) {
    if (g.lives <= 0) {
      g.over = true
      return out
    }
    Object.assign(otter, { x: MIDDLE, y: -40, vx: 0, vy: 0, at: 'in', stun: 0 })
    g.safe = SAFE + 0.6
  }

  g.wait -= dt
  if (g.left > 0) {
    if (g.wait <= 0 && g.bills.filter((b) => b.at !== 'off').length < atOnce(g.wave))
      send(g, random)
  } else if (!g.bills.length) {
    g.wave++
    g.left = sizeOf(g.wave)
    g.wait = REST
    out.push({ type: 'wave', n: g.wave })
  }
  return out
}
