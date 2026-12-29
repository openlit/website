/*
 * The rules of Hook-Up, the Data sources page's game. Four stores stand on the
 * left, OpenLIT's tower on the right, and loose pipes between them. A store
 * asks to be read: turn the pipes until they lead from it to the tower, on any
 * row, and its reading rushes across and pays. Wait too long and the reading
 * sets off by itself; where the pipes break it spills, and costs a life.
 * Signals on the way pay extra. Nothing leaves the stores: a tank is as full
 * after a reading as before. Distances are the scene's units, times seconds.
 */

export const COLS = 7
export const ROWS = 4
export const TILE = 60
export const GRID = { x: 580, y: 50 }
const LIVES = 3
/** Readings in a wave, and the wave from which two can come at once. */
const PER_WAVE = 4
export const TWO_FROM = 3
/** How much faster it goes once it's connected. */
const RUSH = 0.055

/** Sides of a tile, clockwise from the top. */
const [N, E, S, W] = [0, 1, 2, 3]
const STEPS = [[0, -1], [1, 0], [0, 1], [-1, 0]] as const // prettier-ignore

export type Kind = 'straight' | 'bend' | 'cross'
type Tile = {
  kind: Kind
  /** Quarter turns: a straight runs top to bottom at 0, a bend joins top and right. */
  turn: number
  /** Traces, metrics or logs to pick up here, or -1. */
  signal: number
  /** When it last changed, for the picture. */
  at: number
}
/** A tile a reading goes through, and the sides it comes in and leaves by. */
export type Leg = { i: number; from: number; to: number }

type Reading = {
  id: number
  /** Which store, by its row. */
  store: number
  /** Seconds until it sets off by itself. */
  wait: number
  full: number
  /** The tiles it has been through; the last is the one it's in, `into` 0 to 1. */
  done: Leg[]
  into: number
  /** The pipes lead to the tower: nothing can stop it now. */
  joined: boolean
  signals: number
  /** A way that works, for tests and for laying the pipes. */
  plan: Leg[]
}

export type Game = {
  time: number
  over: boolean
  saved: number
  lives: number
  wave: number
  read: number
  streak: number
  tiles: Tile[]
  readings: Reading[]
  nextIn: number
  ids: number
}

export type Happened =
  | { type: 'joined'; store: number }
  | { type: 'signal'; i: number; signal: number }
  | { type: 'read'; store: number; row: number; amount: number; times: number }
  | { type: 'spilled'; store: number; i: number }
  | { type: 'asks'; store: number }
  | { type: 'wave'; n: number }

export const timesFor = (streak: number) => Math.min(5, 1 + Math.floor(streak / 3))
const waitAt = (wave: number) => Math.max(4.5, 13 - wave * 1.1)
const crawlAt = (wave: number) => Math.max(0.55, 1.5 - wave * 0.11)

/** Where something coming in by this side goes out, or -1 if there's no way in. */
export function through({ kind, turn }: Tile, from: number) {
  if (kind === 'cross') return (from + 2) % 4
  if (kind === 'straight') return from % 2 === turn % 2 ? (from + 2) % 4 : -1
  const [a, b] = [turn % 4, (turn + 1) % 4]
  return from === a ? b : from === b ? a : -1
}

/** The next tile out of this one by a side: its index, 'tower', or null where there's nothing. */
function beyond(i: number, side: number): number | 'tower' | null {
  const col = (i % COLS) + STEPS[side][0]
  const row = Math.floor(i / COLS) + STEPS[side][1]
  if (col >= COLS) return 'tower'
  return col < 0 || row < 0 || row >= ROWS ? null : row * COLS + col
}

/** The pipes from where a reading is now: the tiles they lead through, and whether they reach the tower. */
export function trace(g: Game, r: Reading) {
  const legs: Leg[] = []
  const last = r.done.at(-1)
  let [i, from]: [number | 'tower' | null, number] = last
    ? [beyond(last.i, last.to), (last.to + 2) % 4]
    : [r.store * COLS, W]
  while (typeof i === 'number' && legs.length < COLS * ROWS * 2) {
    const to = through(g.tiles[i], from)
    if (to < 0) break
    legs.push({ i, from, to })
    ;[i, from] = [beyond(i, to), (to + 2) % 4]
  }
  return { legs, joined: i === 'tower' }
}

/** Tiles that can't be turned: a reading has been through, or is sure to go. */
function fixed(g: Game, i: number) {
  return g.readings.some(
    (r) => r.done.some((l) => l.i === i) || (r.joined && trace(g, r).legs.some((l) => l.i === i))
  )
}

/** Turns a tile a quarter, if it's free to. */
export function turnTile(g: Game, i: number) {
  if (g.over || g.tiles[i].kind === 'cross' || fixed(g, i)) return false
  g.tiles[i].turn = (g.tiles[i].turn + 1) % 4
  return true
}

/** A way from a store to the tower that keeps off the tiles in use, or null. */
function wayFrom(store: number, off: Set<number>, wander: number, random: () => number) {
  const legs: Leg[] = []
  let [col, row, from] = [0, store, W]
  while (col < COLS) {
    // Up or down a few, then on to the right.
    const climb = random() < wander ? Math.floor(random() * ROWS) : row
    while (row !== climb) {
      const to = climb > row ? S : N
      legs.push({ i: row * COLS + col, from, to })
      row += climb > row ? 1 : -1
      from = (to + 2) % 4
    }
    legs.push({ i: row * COLS + col, from, to: E })
    col++
    from = W
  }
  return legs.some((l) => off.has(l.i)) ? null : legs
}

const anyTile = (random: () => number, at: number): Tile => ({
  kind: random() < 0.62 ? 'bend' : random() < 0.8 ? 'straight' : 'cross',
  ...{ turn: Math.floor(random() * 4), signal: -1, at },
})

/** A store asks to be read, and pipes that could do it are laid. */
function ask(g: Game, random: () => number, out: Happened[]) {
  const off = new Set(g.readings.flatMap((r) => [...r.done, ...r.plan, ...trace(g, r).legs]).map((l) => l.i)) // prettier-ignore
  const stores = [0, 1, 2, 3].filter((s) => g.readings.every((r) => r.store !== s))
  const wander = Math.min(0.75, 0.22 + g.wave * 0.1)
  for (let go = 0; go < 60; go++) {
    const store = stores[Math.floor(random() * stores.length)]
    const plan = wayFrom(store, off, wander, random)
    if (!plan) continue
    for (const { i, from, to } of plan) {
      const straight = (from + 2) % 4 === to
      const kind = straight ? (random() < 0.12 ? 'cross' : 'straight') : 'bend'
      const was = g.tiles[i]
      const tile = { ...was, kind, at: was.kind === kind ? was.at : g.time } as Tile
      // Turned some other way, most of the time.
      tile.turn = Math.floor(random() * 4)
      if (through(tile, from) === to && random() < 0.7) tile.turn++
      g.tiles[i] = tile
    }
    for (let k = 0; k < 2; k++)
      g.tiles[plan[Math.floor(random() * plan.length)].i].signal = Math.floor(random() * 3)
    const wait = waitAt(g.wave)
    g.readings.push({
      ...{ id: g.ids++, store, wait, full: wait, done: [], into: 0 },
      ...{ joined: false, signals: 0, plan },
    })
    out.push({ type: 'asks', store })
    return
  }
}

export function newGame(random: () => number = Math.random): Game {
  const g: Game = {
    ...{ time: 0, over: false, saved: 0, lives: LIVES, wave: 1, read: 0, streak: 0 },
    tiles: Array.from({ length: COLS * ROWS }, () => anyTile(random, -9)),
    ...{ readings: [], nextIn: 99, ids: 1 },
  }
  ask(g, random, [])
  return g
}

/** New pipes where a reading went, so the board is never the same twice. */
function relay(g: Game, r: Reading, random: () => number) {
  g.readings = g.readings.filter((x) => x !== r)
  for (const { i } of [...r.done, ...r.plan]) if (!fixed(g, i)) g.tiles[i] = anyTile(random, g.time)
}

function arrive(g: Game, r: Reading, out: Happened[]) {
  g.streak++
  const times = timesFor(g.streak)
  // More for the longer way, for signals, and for not cutting it fine.
  const early = Math.round((r.wait / r.full) * 4) * 5
  const amount = (10 + r.done.length + early + r.signals * 10) * times
  g.saved += amount
  const last = r.done.at(-1)
  const row = last ? Math.floor(last.i / COLS) : r.store
  out.push({ type: 'read', store: r.store, row, amount, times })
  if (++g.read < g.wave * PER_WAVE) return
  g.wave++
  out.push({ type: 'wave', n: g.wave })
}

export function step(g: Game, dt: number, random: () => number = Math.random): Happened[] {
  const out: Happened[] = []
  if (g.over) return out
  g.time += dt
  for (const r of [...g.readings]) {
    const { legs, joined } = trace(g, r)
    if (joined && !r.joined) {
      r.joined = true
      out.push({ type: 'joined', store: r.store })
    }
    if (!r.joined && r.wait > 0) {
      r.wait = Math.max(0, r.wait - dt)
      continue
    }
    r.into += dt / (r.joined ? RUSH : crawlAt(g.wave))
    if (r.done.length && r.into < 1) continue
    const next = legs[0]
    if (next) {
      r.done.push(next)
      r.into = 0
      const tile = g.tiles[next.i]
      if (tile.signal >= 0) {
        r.signals++
        out.push({ type: 'signal', i: next.i, signal: tile.signal })
        tile.signal = -1
      }
      continue
    }
    if (joined) arrive(g, r, out)
    else {
      g.lives--
      g.streak = 0
      out.push({ type: 'spilled', store: r.store, i: r.done.at(-1)?.i ?? -1 })
      if (g.lives <= 0) g.over = true
    }
    relay(g, r, random)
    // The next one soon after; from the third wave, sometimes before this is done.
    if (!g.readings.length) g.nextIn = 0.5
  }
  if (g.over) return out
  g.nextIn -= dt
  if (g.nextIn <= 0) {
    ask(g, random, out)
    g.nextIn = g.wave >= TWO_FROM && g.readings.length < 2 ? 5.5 : 99
  }
  return out
}
