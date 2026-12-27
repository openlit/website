/*
 * The rules of the Topics page's game, Topic Slash
 * (components/features/scenes/topics-game.tsx), apart from its drawing. People
 * throw their questions into the air and the otter's blade goes where the
 * player moves it, cutting what it passes through. Cuts of one topic straight
 * after each other are a group; three or more are a topic found, which pays
 * extra and wins back a miss. A question that falls uncut is a miss, cutting
 * spam costs two, and with none left it's over. A hot topic is one huge
 * question to cut again and again. Distances are the scene's units (y grows
 * downwards), times seconds.
 */

import { clamp } from './game.ts'

export const FIELD = { x0: 480, x1: 1120, y0: 6, ground: 300 }
export const TOPICS = 6
/** Cuts of one topic in a row that make a topic found. */
const ENOUGH = 3
/** The waves spam and hot topics start in. */
export const SPAM_FROM = 2
export const HOT_FROM = 3
/** How many can fall before it's over. */
export const MISSES = 10
export const HOT_CUTS = 12
const SPAM_COST = 2
const PER_LEVEL = 5
/** Seconds after a cut that the next still joins its group. */
const TOGETHER = 0.75
const G = 340
const FROM_Y = 330
const R = { ask: 31, spam: 27, hot: 62 }
/** How fast the arrow keys move the blade. */
const KEY_SPEED = 780

export type Kind = keyof typeof R
export type Flyer = {
  id: number
  kind: Kind
  topic: number
  x: number
  y: number
  vx: number
  vy: number
  g: number
  turn: number
  spin: number
  /** Seconds until it's thrown. */
  wait: number
  cuts: number
  /** Seconds until a hot one can be cut again. */
  rest: number
}
export type Point = { x: number; y: number }
export type Game = {
  time: number
  over: boolean
  saved: number
  left: number
  found: number
  level: number
  thrown: number
  next: number
  /** How many of each topic have been cut. */
  counts: number[]
  /** The group being cut now. */
  group: { topic: number; n: number; amount: number; for: number; x: number; y: number } | null
  blade: Point | null
  /** Where the blade has been moved to since the last step. */
  path: Point[]
  keys: Point
  air: Flyer[]
  id: number
}
export type Happened =
  | { type: 'throw'; x: number; kind: Kind; topic: number }
  | { type: 'cut'; it: Flyer; angle: number; amount: number; n: number; done: boolean }
  | { type: 'found'; topic: number; n: number; amount: number; x: number; y: number }
  | { type: 'missed'; x: number; topic: number }
  | { type: 'level'; n: number }

type Random = () => number

export const topicsAt = (level: number) => Math.min(TOPICS, 2 + level)

export const newGame = (): Game => ({
  ...{ time: 0, over: false, saved: 0, left: MISSES, found: 0, level: 1, thrown: 0, next: 0.5 },
  ...{ counts: Array(TOPICS).fill(0), group: null, blade: null, path: [], keys: { x: 0, y: 0 } },
  ...{ air: [], id: 0 },
})

/** Throws one up to `peak`, to come down where it's heading, `wait` seconds from now. */
function toss(g: Game, kind: Kind, topic: number, x: number, peak: number, wait: number) {
  // The same height every wave, but sooner up and down.
  const pull = G * (kind === 'hot' ? 0.45 : 1 + Math.min(1.6, (g.level - 1) * 0.06))
  g.air.push({
    ...{ id: g.id++, kind, topic, x, y: FROM_Y, g: pull, wait, cuts: 0, rest: 0 },
    ...{ vx: (800 - x) * 0.06, vy: -Math.sqrt(2 * pull * (FROM_Y - peak)) },
    ...{ turn: 0, spin: ((g.id % 3) - 1) * 0.35 },
  })
}

/** A row of one topic, thrown to line up at the top; then a second row, spam or a hot one. */
function throwSome(g: Game, random: Random) {
  const { level } = g
  const some = topicsAt(level)
  g.thrown++
  if (level >= HOT_FROM && g.thrown % PER_LEVEL === 3) {
    toss(g, 'hot', Math.floor(random() * some), 720 + random() * 160, 120, 0)
    g.next = 3.6
    return
  }
  const row = (topic: number, n: number, peak: number, wait: number) => {
    const gap = 72
    const wide = (n - 1) * gap
    const from = FIELD.x0 + 45 + random() * (FIELD.x1 - FIELD.x0 - 90 - wide)
    for (let i = 0; i < n; i++) toss(g, 'ask', topic, from + i * gap, peak + (i % 2) * 14, wait)
  }
  const most = Math.min(5, 3 + Math.floor(level / 3))
  const topic = Math.floor(random() * some)
  const n = Math.max(2, most - Math.floor(random() * 2))
  row(topic, level === 1 && g.thrown < 3 ? 3 : n, 62 + random() * 34, 0)
  if (level > 1 && random() < 0.1 + level * 0.07)
    row((topic + 1 + Math.floor(random() * (some - 1))) % some, Math.max(2, n - 1), 158, 0.35)
  if (level >= SPAM_FROM && random() < 0.2 + level * 0.05)
    toss(g, 'spam', 0, 540 + random() * 520, 84 + random() * 90, 0.2 + random() * 0.5)
  g.next = Math.max(1.05, 3.1 - level * 0.13)
}

/** How near the way from `a` to `b` comes to `p`. */
function near(a: Point, b: Point, p: Point) {
  const [dx, dy] = [b.x - a.x, b.y - a.y]
  const along = clamp(((p.x - a.x) * dx + (p.y - a.y) * dy) / (dx * dx + dy * dy || 1), 0, 1)
  return Math.hypot(a.x + dx * along - p.x, a.y + dy * along - p.y)
}

/** The group is done: with enough in it, a topic is found. */
function close(g: Game): Happened[] {
  const { group } = g
  g.group = null
  if (!group || group.n < ENOUGH) return []
  const extra = group.n * 10
  g.saved += extra
  g.found++
  g.left = Math.min(MISSES, g.left + 1)
  const { topic, n, x, y } = group
  return [{ type: 'found', topic, n, amount: group.amount + extra, x, y }]
}

function cut(g: Game, it: Flyer, angle: number): Happened[] {
  const out: Happened[] = []
  if (it.kind === 'spam') {
    g.left = Math.max(0, g.left - SPAM_COST)
    return [...close(g), { type: 'cut', it, angle, amount: 0, n: 0, done: true }]
  }
  if (it.kind === 'hot') {
    it.cuts++
    it.rest = 0.07
    const done = it.cuts >= HOT_CUTS
    const amount = done ? 100 : 10
    g.saved += amount
    g.counts[it.topic]++
    return [{ type: 'cut', it, angle, amount, n: it.cuts, done }]
  }
  if (g.group && g.group.topic !== it.topic) out.push(...close(g))
  const group = (g.group ??= { topic: it.topic, n: 0, amount: 0, for: 0, x: it.x, y: it.y })
  Object.assign(group, { n: group.n + 1, for: TOGETHER, x: it.x, y: it.y })
  const amount = 5 * group.n
  group.amount += amount
  g.saved += amount
  g.counts[it.topic]++
  out.push({ type: 'cut', it, angle, amount, n: group.n, done: true })
  return out
}

export function step(g: Game, dt: number, random: Random = Math.random): Happened[] {
  if (g.over) return []
  const out: Happened[] = []
  g.time += dt

  g.next -= dt
  // The next lot waits for a hot one to go.
  if (g.next <= 0 && !g.air.some((o) => o.kind === 'hot')) {
    if (g.thrown && g.thrown % PER_LEVEL === 0 && g.level <= g.thrown / PER_LEVEL)
      out.push({ type: 'level', n: ++g.level })
    throwSome(g, random)
  }

  for (const o of g.air) {
    if (o.wait > 0) {
      o.wait -= dt
      if (o.wait > 0) continue
    }
    if (o.y === FROM_Y) out.push({ type: 'throw', x: o.x, kind: o.kind, topic: o.topic })
    o.rest = Math.max(0, o.rest - dt)
    o.vy += o.g * dt
    o.x += o.vx * dt
    o.y += o.vy * dt
    o.turn += o.spin * dt
  }

  const { keys } = g
  if (keys.x || keys.y) {
    const from = g.blade ?? { x: 800, y: 160 }
    const by = (KEY_SPEED * dt) / Math.hypot(keys.x, keys.y)
    const x = clamp(from.x + keys.x * by, FIELD.x0 - 20, FIELD.x1 + 20)
    g.path.push({ x, y: clamp(from.y + keys.y * by, FIELD.y0, FIELD.ground) })
  }
  for (const to of g.path.splice(0)) {
    const from = g.blade ?? to
    g.blade = to
    if (from.x === to.x && from.y === to.y) continue
    const angle = Math.atan2(to.y - from.y, to.x - from.x)
    // In the order the blade meets them.
    const met = g.air
      .filter((o) => o.wait <= 0 && !o.rest && near(from, to, o) < R[o.kind])
      .sort(
        (a, b) => Math.hypot(a.x - from.x, a.y - from.y) - Math.hypot(b.x - from.x, b.y - from.y)
      )
    for (const it of met) {
      const done = cut(g, it, angle)
      out.push(...done)
      if (it.kind !== 'hot' || it.cuts >= HOT_CUTS) g.air = g.air.filter((o) => o !== it)
    }
  }

  if (g.group && (g.group.for -= dt) <= 0) out.push(...close(g))

  g.air = g.air.filter((o) => {
    if (o.vy < 0 || o.y < FROM_Y) return true
    // Until the first cut, someone's still finding out how it works.
    if (o.kind === 'ask' && (g.saved || g.level > 1)) {
      g.left = Math.max(0, g.left - 1)
      out.push({ type: 'missed', x: o.x, topic: o.topic })
    }
    return false
  })
  if (!g.left) g.over = true
  return out
}
