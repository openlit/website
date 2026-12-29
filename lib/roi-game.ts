import { clamp, STEP, toward } from './game.ts'

/*
 * Tipping Point, the ROI page's game: the rules, with no drawing or browser
 * in them.
 *
 * Agents land on a springy beam, and everyone on it eats into the budget.
 * The good ones throw off gems, the value they earn; the otter runs along
 * the beam and picks them up to fill the budget again. Its weight also keeps
 * the beam level: lean too far and everything slides, and a good agent that
 * slides off is money gone. Three gems pay an agent back, and it flies off.
 * Agents that cost more than they earn are heavy, eat more, and earn
 * nothing: a kick sends them off. It ends when the budget is empty. Places
 * on the beam are distances from its middle, times seconds.
 */

/** Half the beam's length, and the most it leans, in radians. */
export const ARM = 285
const LEAN = 0.3
/** From this lean on, agents slide. */
export const SLIPS = 0.115
/** Gems picked up that pay an agent back. */
export const PAYS = 3
/** How near the otter picks a gem up, and how near its kick reaches. */
const GRAB = 32
export const KICK = 66
/** The first wave with agents that cost more than they earn. */
export const POOR_FROM = 2
/** Heavier good ones come from this wave on. */
export const BIG_FROM = 4
/** How long a kick waits. */
export const WAITS = 0.45
export const OTTER = 2.4
/** How far the beam gives under a weight at its end. */
const GIVE = 0.095
const SPEED = 430
const WAVE = 18
/** What fills the budget again, as parts of it: a gem, a poor agent gone. */
const GEM_FILLS = 0.075
const POOR_FILLS = 0.08
/** What a good agent sliding off takes with it. */
const LOST = 0.2
/** What the agents eat each second: some, and more from the poor ones, and as waves go by. */
const eats = (g: Game) =>
  0.02 + g.wave * 0.0042 + 0.017 * g.agents.filter((a) => a.poor && a.drop <= 0).length
/** How long a gem lies there. */
const GEM = 6.5
const FALL = 1.1

export type Agent = {
  id: number
  x: number
  v: number
  weight: number
  poor: boolean
  /** What it earns for each dollar it costs. */
  roi: number
  /** Seconds until it lands; then until its next gem. */
  drop: number
  next: number
  /** Its gems the otter has picked up. */
  given: number
}
type Gem = { from: number; x: number; v: number; h: number; vh: number; age: number }
export type Game = {
  time: number
  over: boolean
  saved: number
  /** What's left to spend, 1 full. */
  budget: number
  /** Agents paid back. */
  paid: number
  wave: number
  /** How it leans, radians, right side down above 0; and how fast that changes. */
  lean: number
  spin: number
  x: number
  face: number
  steer: number
  target: number | null
  /** Seconds a kick asked for still waits for someone in reach, and until the next can land. */
  kick: number
  rest: number
  agents: Agent[]
  gems: Gem[]
  /** Gems picked up in a row, none lost. */
  streak: number
  next: number
  ids: number
}
export type Happened =
  | { type: 'land'; x: number; weight: number }
  | { type: 'gem'; x: number; amount: number; times: number }
  | { type: 'gone'; x: number }
  | { type: 'paid'; x: number; amount: number }
  | { type: 'kick'; x: number; poor: boolean }
  | { type: 'dropped'; x: number; amount: number }
  | { type: 'lost'; x: number }
  | { type: 'wave'; n: number }

/** The multiplier for gems in a row. */
export const timesOf = (streak: number) => Math.min(6, 1 + Math.floor(streak / 4))
const most = (wave: number) => Math.min(6, 3 + Math.floor(wave / 3))
const gapAt = (wave: number) => Math.max(1.8, 3.5 - wave * 0.2)

const agent = (id: number, x: number, more: Partial<Agent> = {}): Agent => ({
  ...{ id, x, v: 0, weight: 1, poor: false, roi: 4, drop: FALL, next: 1, given: 0 },
  ...more,
})

export function newGame(): Game {
  return {
    ...{ time: 0, over: false, saved: 0, budget: 1, paid: 0, wave: 1, lean: 0, spin: 0 },
    ...{ x: 40, face: 1, steer: 0, target: null, kick: 0, rest: 0 },
    ...{ agents: [agent(0, -130, { drop: 0.5 })], gems: [], streak: 0, next: 2.4, ids: 1 },
  }
}

/** Where the beam is `x` along, up or down from its middle, as the scene draws it. */
export const spot = (g: Game, x: number) => ({
  x: x * Math.cos(g.lean),
  y: x * Math.sin(g.lean),
})

function send(g: Game, random: () => number) {
  const poor = g.wave >= POOR_FROM && random() < 0.34 && !g.agents.some((a) => a.poor)
  if (g.agents.length >= most(g.wave) + (poor ? 1 : 0)) return
  // They crowd to one side for a wave, then the other.
  const side = g.wave % 2 ? -1 : 1
  for (let i = 0; i < 12; i++) {
    const x = (random() < 0.15 ? -side : side) * (60 + random() * 165)
    if (g.agents.some((a) => Math.abs(a.x - x) < 62)) continue
    const big = g.wave >= BIG_FROM && random() < 0.35
    const weight = poor ? 1.9 : big ? 1.5 : 1
    // Never more to one side than the otter can level from the other.
    const load = g.agents.reduce((sum, a) => sum + a.weight * a.x, weight * x)
    if (Math.abs(load) > OTTER * ARM * 0.8) continue
    g.agents.push(
      agent(g.ids++, x, {
        poor,
        weight,
        roi: poor ? 0.2 + Math.floor(random() * 5) / 10 : (big ? 6 : 3) + random() * 4,
      })
    )
    return
  }
}

/** Moves the game on by `dt`, and says what happened. */
export function step(g: Game, dt = STEP, random: () => number = Math.random): Happened[] {
  if (g.over) return []
  const out: Happened[] = []
  g.time += dt
  g.rest -= dt

  const want = g.target === null ? g.steer : clamp((g.target - g.x) / 14, -1, 1)
  if (want) g.face = Math.sign(want)
  g.x = clamp(g.x + want * SPEED * dt, -ARM + 14, ARM - 14)

  // The beam leans with what's on it, and springs back.
  let load = OTTER * g.x
  for (const a of g.agents) if (a.drop <= 0) load += a.weight * a.x
  const rest = (load / ARM) * GIVE
  g.spin += ((rest - g.lean) * 46 - g.spin * 6.4) * dt
  g.lean += g.spin * dt
  if (Math.abs(g.lean) > LEAN) {
    g.lean = Math.sign(g.lean) * LEAN
    g.spin *= -0.3
  }
  const over = Math.abs(g.lean) - SLIPS
  const pull = over > 0 ? Math.sign(g.lean) * (24 + over * 620) : 0

  if (g.kick > 0 && g.rest <= 0) {
    const near = g.agents
      .filter((a) => a.drop <= 0 && Math.abs(a.x - g.x) < KICK)
      .sort((a, b) => Number(b.poor) - Number(a.poor) || Math.abs(a.x - g.x) - Math.abs(b.x - g.x))
    const hit = near[0]
    if (hit) {
      // Off the short way; a good one only gets a nudge, away from the otter.
      const away = Math.sign(hit.x - g.x) || g.face
      hit.v = hit.poor ? (Math.sign(hit.x) || away) * 680 : away * 190
      g.rest = 0.35
      g.kick = 0
      out.push({ type: 'kick', x: hit.x, poor: hit.poor })
    }
  }
  g.kick = Math.max(0, g.kick - dt)

  const stay: Agent[] = []
  for (const a of g.agents) {
    if (a.drop > 0) {
      a.drop -= dt
      if (a.drop <= 0) {
        g.spin += (a.x / ARM) * a.weight * 0.35
        out.push({ type: 'land', x: a.x, weight: a.weight })
      }
      stay.push(a)
      continue
    }
    a.v = toward(a.v + pull * dt, 0, (pull ? 40 : 420) * dt)
    a.x += a.v * dt
    if (Math.abs(a.x) > ARM + 8) {
      if (a.poor) {
        g.saved += 25
        g.budget = Math.min(1, g.budget + POOR_FILLS)
        out.push({ type: 'dropped', x: a.x, amount: 25 })
      } else {
        g.budget -= LOST
        g.streak = 0
        out.push({ type: 'lost', x: a.x })
      }
      continue
    }
    if (a.given >= PAYS) {
      // Paid back: it leaves, and its weight with it.
      const amount = Math.round(a.roi) * 5
      g.saved += amount
      g.paid++
      out.push({ type: 'paid', x: a.x, amount })
      continue
    }
    a.next -= dt
    if (!a.poor && a.next <= 0) {
      a.next = 1.7 + random() * 0.5
      const v = (random() - 0.5) * 210
      g.gems.push({ from: a.id, x: a.x, v, h: 34, vh: 250, age: 0 })
    }
    stay.push(a)
  }
  // Two never stand in the same place.
  for (const a of stay)
    for (const b of stay)
      if (a.id < b.id && a.drop <= 0 && b.drop <= 0 && Math.abs(a.x - b.x) < 44) {
        const push = ((44 - Math.abs(a.x - b.x)) / 2) * (a.x < b.x ? -1 : 1)
        a.x += push
        b.x -= push
      }
  g.agents = stay

  g.gems = g.gems.filter((e) => {
    e.age += dt
    e.vh -= 900 * dt
    e.h = Math.max(0, e.h + e.vh * dt)
    const down = e.h <= 0
    if (down) e.v = toward(e.v + (Math.abs(g.lean) > 0.03 ? g.lean * 900 : 0) * dt, 0, 90 * dt)
    e.x += e.v * dt
    if (Math.abs(e.x - g.x) < GRAB && e.h < 46 && e.age > 0.18) {
      g.streak++
      const times = timesOf(g.streak)
      const amount = 5 * times
      g.saved += amount
      g.budget = Math.min(1, g.budget + GEM_FILLS)
      const from = g.agents.find((a) => a.id === e.from)
      if (from) from.given++
      out.push({ type: 'gem', x: e.x, amount, times })
      return false
    }
    if (Math.abs(e.x) < ARM + 6 && e.age < GEM) return true
    g.streak = Math.max(0, g.streak - 4)
    out.push({ type: 'gone', x: e.x })
    return false
  })

  g.next -= dt
  if (g.next <= 0) {
    g.next = gapAt(g.wave) * (0.8 + random() * 0.4)
    send(g, random)
  }
  g.budget -= eats(g) * dt
  if (g.budget <= 0) {
    g.budget = 0
    g.over = true
  }
  if (g.time > g.wave * WAVE) {
    g.wave++
    out.push({ type: 'wave', n: g.wave })
  }
  return out
}
