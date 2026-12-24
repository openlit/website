/*
 * The rules of the home page's river game (components/home/river-game.tsx),
 * apart from its drawing. An otter flies low over the river on rocket boosters and
 * the tokens measured climb by themselves. It boosts over the expensive calls and collects
 * techniques: a measuring one makes the tokens climb faster, an optimizing
 * one shrinks the next call to a small cheap log it flies over. Distances
 * are the river scene's units, times seconds.
 */

/** Where the otter hovers, just over the water. */
export const GROUND = 304
export const OTTER = { w: 46, h: 78 }
/** One press is always the whole boost, three times the tallest call. It falls faster than it rises: crisp, not floaty. */
const JUMP = 1100
const RISE = 3000
const FALL = 4200
/** Held, the boosters slow the way down to this. */
const GLIDE = 220
export const START_SPEED = 400
const TOP_SPEED = 820
const FASTER = 7
const JUMP_BUFFER = 0.15
/** The world moves in steps no longer than this, so a slow frame can't skip a call. */
export const STEP = 1 / 120
/** Tokens measured a second, for each measuring technique held (and one to start). */
const RATE = 600
/** Kinds of call, and of each sort of technique (their labels are the drawing's). */
export const CALLS = 5
export const TECHNIQUES = 4
/** How high techniques float: in the otter's way, or over a call. */
const LOW = 44
const HIGH = 215

export type Call = {
  x: number
  w: number
  /** How far it stands above the otter's hover. */
  h: number
  kind: number
  bot: boolean
  /** Optimized: small, and in nobody's way. */
  cheap: boolean
  /** Seconds since it was optimized, counted once it's in full view: the drawing's clock. */
  cut: number
}
export type Technique = {
  x: number
  y: number
  sort: 'measure' | 'optimize'
  kind: number
  taken: boolean
}

export type Game = {
  /** The otter's height above its hover, and its speed upwards. */
  up: number
  v: number
  /** Kept down, it glides. */
  held: boolean
  /** Seconds a press just before landing still counts. */
  buffer: number
  /** Seconds since it last came down. */
  landed: number
  speed: number
  distance: number
  tokens: number
  /** How many times the starting rate the tokens climb at. */
  rate: number
  collected: number
  calls: Call[]
  techniques: Technique[]
  /** How far until the next call appears. */
  next: number
  /** Optimized with no call in sight: the next to appear comes cheap. */
  owed: number
  /** The first coin is out. */
  started: boolean
  over: boolean
}

export function newGame(): Game {
  return {
    up: 0,
    v: 0,
    held: false,
    buffer: 0,
    landed: 1,
    speed: START_SPEED,
    distance: 0,
    tokens: 0,
    rate: 1,
    collected: 0,
    calls: [],
    techniques: [],
    next: 200,
    owed: 0,
    started: false,
    over: false,
  }
}

export function press(g: Game) {
  g.held = true
  g.buffer = JUMP_BUFFER
}

export function release(g: Game) {
  g.held = false
}

/**
 * Moves the game on by dt seconds, and gives what was collected. `player` is
 * where the otter stands and `right` where calls come in; `random` is
 * Math.random, or a test's own.
 */
export function step(
  g: Game,
  dt: number,
  player: number,
  right: number,
  random: () => number = Math.random
): Technique[] {
  if (g.over) return []
  g.speed = Math.min(TOP_SPEED, g.speed + FASTER * dt)
  const dx = g.speed * dt
  g.distance += dx
  g.tokens += RATE * g.rate * dt

  jump(g, dt)
  g.next -= dx
  if (g.next <= 0) spawn(g, right, random)

  const left = player - OTTER.w / 2
  const edge = player + OTTER.w / 2
  for (const c of g.calls) {
    c.x -= dx
    if (c.cheap && c.x + c.w < right - 30) c.cut += dt
    if (!c.cheap && c.x + 8 < edge && c.x + c.w - 8 > left && g.up < c.h - 8) g.over = true
  }
  const got: Technique[] = []
  for (const t of g.techniques) {
    t.x -= dx
    if (t.taken || Math.abs(t.x - player) > 50) continue
    if (t.y < g.up - 14 || t.y > g.up + OTTER.h + 14) continue
    t.taken = true
    g.collected++
    if (t.sort === 'measure') g.rate++
    else {
      // The next one, not the one it's flying over now.
      const ahead = g.calls.find((c) => !c.cheap && c.x > player + 60)
      if (ahead) ahead.cheap = true
      else g.owed++
    }
    got.push(t)
  }
  if (g.calls[0] && g.calls[0].x < -200) g.calls.shift()
  g.techniques = g.techniques.filter((t) => !t.taken && t.x > -120)
  return got
}

function jump(g: Game, dt: number) {
  g.landed += dt
  g.buffer = Math.max(0, g.buffer - dt)
  if (g.up === 0 && g.buffer > 0) {
    g.v = JUMP
    g.buffer = 0
  }
  if (g.up === 0 && g.v === 0) return
  g.v -= (g.v < 0 ? FALL : RISE) * dt
  if (g.held) g.v = Math.max(g.v, -GLIDE)
  g.up += g.v * dt
  if (g.up <= 0) {
    g.up = 0
    g.v = 0
    g.landed = 0
  }
}

function spawn(g: Game, right: number, random: () => number) {
  if (!g.started) {
    // First, a coin right in the way: what to collect, shown by collecting it.
    g.started = true
    g.techniques.push({ x: right + 40, y: LOW, sort: 'measure', kind: 0, taken: false })
    g.next = g.speed * 0.9
    return
  }
  const bot = random() < 0.35
  const call: Call = {
    x: right + 20,
    w: bot ? 50 : 104,
    h: bot ? 65 : 34,
    kind: Math.floor(random() * CALLS),
    bot,
    cheap: g.owed > 0,
    cut: 0,
  }
  if (call.cheap) g.owed--
  g.calls.push(call)
  // Always room to land and take a breath, whatever the speed.
  const gap = g.speed * (1.25 + random() * 0.9)
  if (random() < 0.7) {
    // Over the call, for a good jump; or between calls, for the taking.
    const high = random() < 0.5
    g.techniques.push({
      x: high ? call.x + call.w / 2 : call.x + call.w + gap / 2,
      y: high ? HIGH : LOW,
      sort: random() < 0.5 ? 'measure' : 'optimize',
      kind: Math.floor(random() * TECHNIQUES),
      taken: false,
    })
  }
  g.next = call.w + gap
}
