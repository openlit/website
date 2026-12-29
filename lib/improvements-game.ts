import { clamp, STEP } from './game.ts'

/*
 * Leak Patrol, the Improvements page's game: the rules, with no drawing or
 * browser in them.
 *
 * Gold drains from a tank through leaks, each a bit of waste with what it
 * costs. They start small and grow, costing more and taking more hits to
 * patch. The otter rides a cradle across the glass and hammers plates over
 * them. Patching the costliest leak builds the multiplier, any other ends it,
 * and what's saved tops the tank up. Every patch is checked a moment later:
 * some don't hold, and need one more hit. The game ends when the tank is dry.
 * Distances are the scene's units (y grows downwards), times seconds.
 */

/** The glass, and the least gold it can hold before it's over. */
export const TANK = { x0: 508, x1: 928, top: 62, floor: 282 }
/** How far from a leak the hammer lands. */
const REACH = 46
/** The kinds of waste, by index, and what each costs at its worst. */
const COSTS = [120, 90, 150, 60, 75, 40]
/** The first wave in which some patches don't hold. */
export const SHAKY_FROM = 3
const SPEED = 640
/** Seconds between hits, tapping and holding. */
const TAP = 0.1
const HOLD = 0.2
/** Seconds until a patch is checked, and until a shaky one gives way. */
const CHECK = 1.1
const GIVES = 3
const WAVE = 17
/** Leaks open at once, at most. */
const MOST = 8

export type Leak = {
  id: number
  kind: number
  x: number
  y: number
  /** 0 to 1: how far it has opened. */
  size: number
  hits: number
  /** Seconds since it was patched, or -1 while it leaks. */
  done: number
  /** The patch won't hold unless it's hit again. */
  shaky: boolean
}
export type Game = {
  time: number
  over: boolean
  saved: number
  fixed: number
  wave: number
  combo: number
  /** Gold in the tank, 1 full. */
  level: number
  x: number
  y: number
  /** Where the pointer wants the cradle, or null when the keys have it. */
  target: { x: number; y: number } | null
  steer: number
  climb: number
  /** Held down: keeps hammering. */
  hold: boolean
  /** One hit asked for. */
  hit: boolean
  /** Seconds until the hammer can fall again. */
  rest: number
  leaks: Leak[]
  next: number
  ids: number
}
export type Happened =
  | { type: 'open'; x: number; y: number }
  | { type: 'swing' }
  | { type: 'clang'; x: number; y: number; id: number }
  | {
      type: 'patched'
      x: number
      y: number
      kind: number
      amount: number
      combo: number
      top: boolean
    }
  | { type: 'held'; x: number; y: number }
  | { type: 'burst'; x: number; y: number }
  | { type: 'wave'; n: number }

/** What a leak costs now. */
export const costOf = (l: Leak) => Math.round((COSTS[l.kind] * (0.25 + 0.75 * l.size)) / 5) * 5
/** Hits it takes, by how far it has opened. */
export const hitsFor = (l: Leak) => 1 + Math.round(l.size * (1 + COSTS[l.kind] / 50))
export const leaking = (l: Leak) => l.done < 0

/** The costliest leak now: the one to patch first. */
export function worst(g: Game) {
  let best: Leak | undefined
  for (const l of g.leaks) if (leaking(l) && (!best || costOf(l) > costOf(best))) best = l
  return best
}

/** Seconds between leaks. */
const gapAt = (wave: number) => Math.max(0.62, 2 - wave * 0.17)
/** What the worst leak takes from the tank each second: the pressure rises. */
const drainAt = (wave: number) => 0.012 + wave * 0.0024
const growAt = (wave: number) => 0.085 + Math.min(0.13, wave * 0.012)

export function newGame(): Game {
  return {
    ...{ time: 0, over: false, saved: 0, fixed: 0, wave: 1, combo: 0, level: 1 },
    ...{ x: 718, y: 176, target: null, steer: 0, climb: 0 },
    ...{ hold: false, hit: false, rest: 0, next: 1.6, ids: 1 },
    leaks: [{ id: 0, kind: 1, x: 640, y: 170, size: 0.35, hits: 0, done: -1, shaky: false }],
  }
}

function open(g: Game, random: () => number): Happened[] {
  if (g.leaks.filter(leaking).length >= MOST) return []
  for (let tries = 0; tries < 14; tries++) {
    const x = TANK.x0 + 40 + random() * (TANK.x1 - TANK.x0 - 80)
    const y = 116 + random() * 136
    if (g.leaks.some((l) => Math.abs(l.x - x) < 70 && Math.abs(l.y - y) < 44)) continue
    const kind = Math.floor(random() * COSTS.length)
    g.leaks.push({ id: g.ids++, kind, x, y, size: 0.05, hits: 0, done: -1, shaky: false })
    return [{ type: 'open', x, y }]
  }
  return []
}

function swing(g: Game, random: () => number): Happened[] {
  const out: Happened[] = [{ type: 'swing' }]
  const near = (l: Leak) => Math.hypot(l.x - g.x, l.y - g.y)
  const l = g.leaks
    .filter((l) => near(l) < REACH && (leaking(l) || l.shaky))
    .sort((a, b) => near(a) - near(b))[0]
  if (!l) return out
  const { x, y, kind } = l
  out.push({ type: 'clang', x, y, id: l.id })
  if (l.shaky) {
    l.shaky = false
    l.done = CHECK
    return [...out, { type: 'held', x, y }]
  }
  l.hits++
  if (l.hits < hitsFor(l)) return out
  const top = worst(g) === l
  g.combo = top ? Math.min(5, g.combo + 1) : 1
  const amount = costOf(l) * g.combo
  g.saved += amount
  g.fixed++
  g.level = Math.min(1, g.level + 0.025 + costOf(l) / 2600)
  l.done = 0
  l.shaky = g.wave >= SHAKY_FROM && random() < 0.28
  return [...out, { type: 'patched', x, y, kind, amount, combo: g.combo, top }]
}

/** Moves the game on by `dt`, and says what happened. */
export function step(g: Game, dt = STEP, random: () => number = Math.random): Happened[] {
  if (g.over) return []
  const out: Happened[] = []
  g.time += dt
  g.rest -= dt

  // The cradle: towards the pointer, or as the keys say.
  let dx = g.steer
  let dy = g.climb
  let far = SPEED * dt
  if (g.target) {
    dx = g.target.x - g.x
    dy = g.target.y - g.y
    far = Math.min(far, Math.hypot(dx, dy))
  }
  const len = Math.hypot(dx, dy)
  if (len > 0) {
    g.x = clamp(g.x + (dx / len) * far, TANK.x0 + 24, TANK.x1 - 24)
    g.y = clamp(g.y + (dy / len) * far, 100, 262)
  }

  if ((g.hit && g.rest <= HOLD - TAP) || (g.hold && g.rest <= 0)) {
    g.hit = false
    g.rest = HOLD
    out.push(...swing(g, random))
  }

  for (const l of g.leaks) {
    if (leaking(l)) {
      l.size = Math.min(1, l.size + growAt(g.wave) * dt)
      g.level -= (costOf(l) / 150) * drainAt(g.wave) * dt
      continue
    }
    const before = l.done
    l.done += dt
    if (l.shaky && l.done > GIVES) {
      Object.assign(l, { done: -1, shaky: false, hits: 0, size: 0.45 })
      out.push({ type: 'burst', x: l.x, y: l.y })
    } else if (!l.shaky && before < CHECK && l.done >= CHECK)
      out.push({ type: 'held', x: l.x, y: l.y })
  }
  g.leaks = g.leaks.filter((l) => l.done < CHECK + 1.4 || l.shaky)

  g.next -= dt
  if (g.next <= 0) {
    g.next = gapAt(g.wave) * (0.7 + random() * 0.6)
    out.push(...open(g, random))
  }
  if (g.time > g.wave * WAVE) {
    g.wave++
    out.push({ type: 'wave', n: g.wave })
    // Each wave starts with a rush.
    for (let i = 0; i < Math.min(3, g.wave - 1); i++) out.push(...open(g, random))
  }
  if (g.level <= 0) {
    g.level = 0
    g.over = true
  }
  return out
}
