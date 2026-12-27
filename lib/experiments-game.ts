import { clamp } from './game.ts'

/*
 * The rules of Model Race, the Experiments page's game. The road is a dataset
 * of prompts: downhill ones are easy, bumpy ones middling, steep ones hard.
 * The otter's kart runs on one of three models, and the one that fits the
 * road goes fastest: a smaller one can't climb, a bigger one is slow and burns
 * money. Changing right as the road does is worth a boost. The baseline drives
 * the same road at a steady pace; let it get out of sight and the race is
 * lost. Every few prompts there's a CI gate, which pays if you're ahead.
 */

/** The models by size, and the roads they fit. */
export const SIZES = 3
/** Prompts between two gates; a level is one stretch of them. */
export const PER_LEVEL = 6
/** How far ahead the baseline can get before it's out of sight. */
export const LOST = 480
/** From this level some of the road is grey, and only its slope tells. */
export const GREY_FROM = 4
/** Rise per unit along each road, downwards being more. */
const SLOPES = [0.1, -0.05, -0.36]
/** Seconds either side of the change of road that count as right on it. */
const PERFECT = 0.2
/** Seconds of the wrong model before it bites, and before it breaks a streak. */
const GRACE = 0.25
const MISSED = 0.7
/** Speed with a model this many sizes off: too small, right, too big. */
const PACE: Record<number, number> = { [-2]: 0.3, [-1]: 0.5, 0: 1, 1: 0.62, 2: 0.42 }

/** One prompt's stretch of road, from `at`, where it's `y` high. */
type Stretch = {
  at: number
  len: number
  y: number
  /** Which size fits it. */
  kind: number
  grey: boolean
  /** There's a gate at its start. */
  gate: boolean
}
export type Game = {
  time: number
  saved: number
  over: boolean
  level: number
  x: number
  speed: number
  /** The model in the kart, by size. */
  size: number
  /** The road from just behind the kart to well ahead; `on` is the one under it. */
  road: Stretch[]
  on: number
  /** How many stretches have been laid since the first. */
  laid: number
  /** Where the baseline is. */
  rival: number
  streak: number
  boost: number
  /** When the player last changed, and when the road last did. */
  changed: number
  crossed: number
  /** This stretch: already paid as perfect, already counted as missed, seconds on the wrong model. */
  perfect: boolean
  missed: boolean
  wrong: number
  /** What the player asks for: a size. */
  ask: number | null
}
export type Happened =
  | { type: 'change'; size: number }
  /** Changed right on the line. */
  | { type: 'perfect'; amount: number }
  /** A stretch done on the right model. */
  | { type: 'done'; amount: number }
  /** Too long on the wrong one: `off` is above 0 if it's too big. */
  | { type: 'missed'; off: number }
  | { type: 'burn' }
  | { type: 'gate'; pass: boolean; amount: number; n: number }

/** How much everything pays: more for every four in a row. */
export const timesAt = (streak: number) => Math.min(5, 1 + Math.floor(streak / 4))
/** The right model's speed on a level, and how close to it the baseline goes. */
const speedAt = (level: number) => 300 * Math.min(2, 1 + (level - 1) * 0.055)
const rivalAt = (level: number) => Math.min(1.35, 0.74 + level * 0.022)
/** Seconds a stretch lasts at that speed. */
const secondsAt = (level: number) => Math.max(1, 2.7 * 0.93 ** (level - 1))

/** How high the road is at x. */
export function roadY(s: Stretch, x: number) {
  const along = x - s.at
  const bumps = s.kind === 1 ? Math.sin((along / s.len) * Math.PI * 2 * Math.round(s.len / 88)) : 0
  return s.y + along * SLOPES[s.kind] + bumps * 6
}
export const stretchAt = (road: Stretch[], x: number) => road.findLast((s) => x >= s.at) ?? road[0]

/** Lays road until it reaches `to`. */
function lay(g: Game, to: number, random: () => number) {
  for (;;) {
    const last = g.road[g.road.length - 1]
    if (last.at + last.len > to) return
    const at = last.at + last.len
    const n = ++g.laid
    const level = 1 + Math.floor(n / PER_LEVEL)
    // Never the same twice running.
    const kind = (last.kind + 1 + Math.floor(random() * (SIZES - 1))) % SIZES
    const len = speedAt(level) * secondsAt(level) * (0.8 + random() * 0.4)
    const grey = level >= GREY_FROM && random() < 0.4
    g.road.push({ at, len, y: roadY(last, at), kind, grey, gate: n % PER_LEVEL === 0 })
  }
}

export function newGame(random = Math.random): Game {
  const g: Game = {
    ...{ time: 0, saved: 0, over: false, level: 1, x: 0, speed: 120, size: 0 },
    road: [{ at: -900, len: 1700, y: 0, kind: 0, grey: false, gate: false }],
    ...{ on: 0, laid: 0, rival: -220, streak: 0, boost: 0, changed: -9, crossed: -9 },
    ...{ perfect: true, missed: false, wrong: 0, ask: null },
  }
  lay(g, 2400, random)
  return g
}

export function step(g: Game, dt: number, random = Math.random): Happened[] {
  const out: Happened[] = []
  if (g.over) return out
  g.time += dt
  if (g.ask !== null && g.ask !== g.size) {
    g.size = clamp(g.ask, 0, SIZES - 1)
    g.changed = g.time
    out.push({ type: 'change', size: g.size })
  }
  g.ask = null

  let here = stretchAt(g.road, g.x)
  const off = g.size - here.kind
  g.wrong = off ? g.wrong + dt : 0
  const bites = g.wrong > GRACE
  g.boost = Math.max(0, g.boost - dt)
  const pace = bites ? PACE[off] : g.boost > 0 ? 1.4 : 1
  g.speed += (speedAt(g.level) * pace - g.speed) * Math.min(1, dt * 7)

  // Right on the line, whichever came first.
  if (!off && !g.perfect && Math.abs(g.changed - g.crossed) < PERFECT) {
    g.perfect = true
    g.streak++
    g.boost = 0.7
    const amount = 3 * timesAt(g.streak)
    g.saved += amount
    out.push({ type: 'perfect', amount })
  }
  if (g.wrong > MISSED && !g.missed) {
    g.missed = true
    g.streak = 0
    out.push({ type: 'missed', off })
  }
  // A model bigger than the prompt needs burns money.
  if (off > 0 && bites && Math.floor(g.wrong * 3) > Math.floor((g.wrong - dt) * 3) && g.saved) {
    g.saved--
    out.push({ type: 'burn' })
  }

  const lead = g.x - g.rival
  // It eases off when far ahead and pushes when behind, so it's always a race.
  g.rival += speedAt(g.level) * (rivalAt(g.level) + clamp(lead / 2600, -0.1, 0.22)) * dt
  g.x += g.speed * dt

  const next = stretchAt(g.road, g.x)
  if (next !== here) {
    if (!off) {
      const amount = 2 * timesAt(g.streak)
      g.saved += amount
      out.push({ type: 'done', amount })
    }
    here = next
    Object.assign(g, { crossed: g.time, perfect: false, missed: false, wrong: 0 })
    if (here.gate) {
      const pass = g.x >= g.rival
      const amount = pass ? 15 : 0
      g.saved += amount
      g.level++
      out.push({ type: 'gate', pass, amount, n: g.level })
    }
    while (g.road[1].at + g.road[1].len < g.x - 900) g.road.shift()
    lay(g, g.x + 2400, random)
    g.on = g.road.indexOf(here)
  }
  if (g.rival - g.x > LOST) g.over = true
  return out
}
