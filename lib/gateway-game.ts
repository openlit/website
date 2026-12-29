/*
 * The rules of the gateway page's game, Budget Defender
 * (components/features/scenes/gateway-game.tsx), apart from its drawing. AI
 * calls fall from the sky, each block a thousand of them with its price. A hit
 * makes a block cheap and the difference is saved; one that lands at full
 * price is overspend, and past the budget the game ends. Distances are the
 * scene's units (y grows downwards), times seconds.
 */

/** Where blocks land. */
export const FLOOR = 300
/** Where shots leave the blaster. */
export const MUZZLE = 190
export const BUDGET = 50
/** The world moves in steps no longer than this, so a slow frame can't skip a hit. */
export const STEP = 1 / 120

const PLAYER_SPEED = 620
const HALF = 46
const SHOT_SPEED = 680
const COOLDOWN = 0.2
/** Hits in a row for each step up in the multiplier. */
const STREAK = 5
const TOP_MULTIPLIER = 4
export const SPREAD_FOR = 8
const SHIELDS = 3
const OUTAGE_FOR = 10
const POWER_CHANCE = 0.13
const POWER_FALL = 95

/**
 * The blocks: what a thousand calls cost in dollars, the share a hit cuts, the
 * tokens in them, the provider (an index) and how many hits they take. The
 * last is the huge prompt, which comes by itself every so often.
 */
export const KINDS = [
  { cost: 4.6, cut: 0.8, tokens: 1_800_000, provider: 1, hits: 1, w: 88, h: 40 },
  { cost: 2.8, cut: 0.75, tokens: 1_200_000, provider: 0, hits: 1, w: 88, h: 40 },
  { cost: 3.5, cut: 0.83, tokens: 1_500_000, provider: 2, hits: 1, w: 88, h: 40 },
  { cost: 9.1, cut: 0.9, tokens: 4_000_000, provider: 0, hits: 2, w: 108, h: 48 },
  { cost: 25, cut: 0.9, tokens: 20_000_000, provider: 1, hits: 22, w: 210, h: 66 },
] as const
export const HUGE = KINDS.length - 1
const PROVIDERS = 3

export type Power = 'cache' | 'fallback' | 'routing' | 'cap'

export type Block = {
  /** Its middle, and its top. */
  x: number
  y: number
  kind: number
  hits: number
  /** Cut by a hit, or free from the cache: harmless either way. */
  cheap: 'cut' | 'free' | null
  /** Seconds since it was last hit, for the drawing. */
  since: number
  provider: number
}
type Shot = { x: number; y: number; vx: number }
type Drop = { x: number; y: number; power: Power }

export type Game = {
  x: number
  /** -1, 0 or 1 from the keys; or a place to go to, from a finger or a mouse. */
  dir: number
  target: number | null
  firing: boolean
  /** A press not yet answered with a shot, however short it was. */
  tapped: boolean
  cooldown: number
  /** Nothing falls until the player's first move or shot: time to read how to play. */
  started: boolean
  time: number
  saved: number
  overspent: number
  tokens: number
  streak: number
  blocks: Block[]
  shots: Shot[]
  drops: Drop[]
  /** Seconds of triple shot left, and misses the budget cap will still stop. */
  spread: number
  shields: number
  /** The provider that's down, and for how long. */
  outage: { provider: number; left: number } | null
  /** An outage's fallback is still to drop. */
  fallbackDue: boolean
  nextBlock: number
  nextOutage: number
  nextHuge: number
  huge: number
  over: boolean
}

/** What happened in a step, for the drawing to show. */
export type Happened =
  | { type: 'hit'; x: number; y: number }
  | { type: 'saved'; x: number; y: number; amount: number }
  | { type: 'missed'; x: number; amount: number }
  | { type: 'blocked'; x: number }
  | { type: 'power'; power: Power }
  | { type: 'down'; provider: number }
  | { type: 'up'; provider: number }
  | { type: 'huge' }

/** The part of the scene in play. */
export type Arena = { left: number; right: number; top: number }

export function newGame(x: number): Game {
  return {
    x,
    dir: 0,
    target: null,
    firing: false,
    tapped: false,
    cooldown: 0,
    started: false,
    time: 0,
    saved: 0,
    overspent: 0,
    tokens: 0,
    streak: 0,
    blocks: [],
    shots: [],
    drops: [],
    spread: 0,
    shields: 0,
    outage: null,
    fallbackDue: false,
    nextBlock: 0.3,
    nextOutage: 22,
    nextHuge: 40,
    huge: 0,
    over: false,
  }
}

/** Pulls the trigger; held, it keeps shooting until `firing` is let go. */
export function fire(g: Game) {
  g.started = true
  g.firing = true
  g.tapped = true
}

/** Steers with the keys: -1, 0 or 1. */
export function steer(g: Game, dir: number) {
  g.dir = dir
  if (!dir) return
  g.started = true
  g.target = null
}

/** ×1 to ×4: one more for every five hits with nothing landing at full price. */
export const multiplier = (g: Game) => Math.min(TOP_MULTIPLIER, 1 + Math.floor(g.streak / STREAK))

/** Moves the game on by dt seconds. `random` is Math.random, or a test's own. */
export function step(
  g: Game,
  dt: number,
  arena: Arena,
  random: () => number = Math.random
): Happened[] {
  if (g.over) return []
  const out: Happened[] = []
  if (g.started) g.time += dt
  g.spread = Math.max(0, g.spread - dt)

  move(g, dt, arena)
  shoot(g, dt)
  if (g.started) {
    spawn(g, dt, arena, random, out)
    outage(g, dt, random, out)
  }
  fly(g, dt, arena, random, out)
  fall(g, dt, out)
  collect(g, dt, out)
  return out
}

function move(g: Game, dt: number, arena: Arena) {
  const far = PLAYER_SPEED * dt
  if (g.target !== null) g.x += Math.max(-far, Math.min(far, g.target - g.x))
  else g.x += g.dir * far
  g.x = Math.max(arena.left + HALF, Math.min(arena.right - HALF, g.x))
}

function shoot(g: Game, dt: number) {
  g.cooldown = Math.max(0, g.cooldown - dt)
  if ((!g.firing && !g.tapped) || g.cooldown > 0) return
  g.tapped = false
  g.cooldown = COOLDOWN
  for (const vx of g.spread > 0 ? [-130, 0, 130] : [0]) g.shots.push({ x: g.x, y: MUZZLE, vx })
}

/** Faster and closer together as the game goes on. */
const fallSpeed = (time: number) => Math.min(130, 56 + time * 0.6)
const gapFor = (time: number) => Math.max(0.42, 1.05 - time * 0.0065)

function spawn(g: Game, dt: number, arena: Arena, random: () => number, out: Happened[]) {
  const add = (kind: number, x: number) =>
    g.blocks.push({
      x,
      y: arena.top - KINDS[kind].h,
      kind,
      hits: kind === HUGE ? KINDS[HUGE].hits + g.huge * 8 : KINDS[kind].hits,
      cheap: null,
      since: 1,
      provider: KINDS[kind].provider,
    })
  g.nextHuge -= dt
  if (g.nextHuge <= 0) {
    add(HUGE, (arena.left + arena.right) / 2)
    g.huge++
    g.nextHuge = 45
    out.push({ type: 'huge' })
  }
  g.nextBlock -= dt
  if (g.nextBlock > 0) return
  const boss = g.blocks.some((b) => b.kind === HUGE && !b.cheap)
  g.nextBlock = gapFor(g.time) * (0.8 + random() * 0.4) * (boss ? 1.7 : 1)
  // The two-hit ones come in once the player has found the trigger.
  const kinds = g.time < 12 ? HUGE - 1 : HUGE
  const kind = Math.floor(random() * kinds)
  const half = KINDS[kind].w / 2 + 6
  const place = () => arena.left + half + random() * (arena.right - arena.left - half * 2)
  // Not on top of one that has only just come in.
  const clear = (x: number) =>
    g.blocks.every((b) => b.y > arena.top + 30 || Math.abs(b.x - x) > (KINDS[b.kind].w + 100) / 2)
  let x = place()
  for (let i = 0; i < 5 && !clear(x); i++) x = place()
  add(kind, x)
}

function outage(g: Game, dt: number, random: () => number, out: Happened[]) {
  if (g.outage) {
    g.outage.left -= dt
    if (g.outage.left <= 0) recover(g, out)
    return
  }
  g.nextOutage -= dt
  if (g.nextOutage > 0) return
  const provider = Math.min(PROVIDERS - 1, Math.floor(random() * PROVIDERS))
  g.outage = { provider, left: OUTAGE_FOR }
  g.fallbackDue = true
  out.push({ type: 'down', provider })
}

function recover(g: Game, out: Happened[]) {
  if (!g.outage) return
  out.push({ type: 'up', provider: g.outage.provider })
  g.outage = null
  g.fallbackDue = false
  g.drops = g.drops.filter((d) => d.power !== 'fallback')
  g.nextOutage = 20
}

/** Shots up, and what they hit. */
function fly(g: Game, dt: number, arena: Arena, random: () => number, out: Happened[]) {
  g.shots = g.shots.filter((s) => {
    s.y -= SHOT_SPEED * dt
    s.x += s.vx * dt
    const hit = g.blocks.find((b) => {
      const k = KINDS[b.kind]
      return !b.cheap && Math.abs(b.x - s.x) < k.w / 2 + 5 && s.y < b.y + k.h && s.y > b.y - 10
    })
    if (!hit) return s.y > arena.top - 20
    hit.hits--
    hit.since = 0
    if (hit.hits > 0) out.push({ type: 'hit', x: s.x, y: s.y })
    else {
      save(g, hit, 'cut', out)
      drop(g, hit, random)
    }
    return false
  })
}

function save(g: Game, b: Block, how: 'cut' | 'free', out: Happened[]) {
  const k = KINDS[b.kind]
  b.cheap = how
  b.since = 0
  const amount = k.cost * (how === 'free' ? 1 : k.cut) * multiplier(g)
  g.saved += amount
  g.tokens += k.tokens
  g.streak++
  out.push({ type: 'saved', x: b.x, y: b.y, amount })
}

function drop(g: Game, b: Block, random: () => number) {
  let power: Power | null = null
  if (g.fallbackDue) {
    power = 'fallback'
    g.fallbackDue = false
  } else if (b.kind === HUGE || random() < POWER_CHANCE) {
    power = (['cache', 'routing', 'cap'] as const)[Math.min(2, Math.floor(random() * 3))]
  }
  if (power) g.drops.push({ x: b.x, y: b.y + 20, power })
}

/** Blocks down, and what lands. */
function fall(g: Game, dt: number, out: Happened[]) {
  const speed = fallSpeed(g.time)
  g.blocks = g.blocks.filter((b) => {
    const k = KINDS[b.kind]
    const down = g.outage?.provider === b.provider
    b.since += dt
    b.y += (b.cheap ? 240 : b.kind === HUGE ? 15 : speed * (down ? 1.6 : 1)) * dt
    // A cheap one is drawn smaller, so it lands by its middle.
    if (b.y + (b.cheap ? k.h / 2 : k.h) < FLOOR) return true
    if (b.cheap) return false
    g.tokens += k.tokens
    if (g.shields > 0) {
      g.shields--
      out.push({ type: 'blocked', x: b.x })
      return false
    }
    g.streak = 0
    g.overspent += k.cost
    out.push({ type: 'missed', x: b.x, amount: k.cost })
    if (g.overspent >= BUDGET) g.over = true
    return false
  })
}

function collect(g: Game, dt: number, out: Happened[]) {
  const caught: Power[] = []
  g.drops = g.drops.filter((d) => {
    d.y += POWER_FALL * dt
    if (d.y > MUZZLE + 20 && Math.abs(d.x - g.x) < HALF + 22) {
      caught.push(d.power)
      return false
    }
    return d.y < FLOOR - 14
  })
  for (const power of caught) {
    out.push({ type: 'power', power })
    if (power === 'routing') g.spread = SPREAD_FOR
    else if (power === 'cap') g.shields = SHIELDS
    else if (power === 'cache') cache(g, out)
    else if (g.outage) {
      // Its calls go to the next provider along, at their usual pace.
      const from = g.outage.provider
      for (const b of g.blocks) if (b.provider === from) b.provider = (from + 1) % PROVIDERS
      recover(g, out)
    }
  }
}

/** The call asked most on screen is answered from the cache, every copy of it. */
function cache(g: Game, out: Happened[]) {
  const live = g.blocks.filter((b) => !b.cheap && b.kind !== HUGE)
  const count = (kind: number) => live.filter((b) => b.kind === kind).length
  const kind = live.reduce(
    (best, b) => (count(b.kind) > count(best) ? b.kind : best),
    live[0]?.kind
  )
  for (const b of live) if (b.kind === kind) save(g, b, 'free', out)
}
