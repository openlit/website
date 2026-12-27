import { clamp, STEP, toward } from './game.ts'

/*
 * Gone Fishing's rules, apart from how it looks (about-game.tsx draws it).
 * The otter lets a hook down into the river, and the player steers it the
 * whole way. Going down, slip past everything: the first bite turns the reel.
 * Coming up, catch all you can. Every fish is an AI call; the glowing ones
 * are wasted spend, worth the most. A surprise bill snaps the line and takes
 * the catch with it, and there are only so many lines. Each cast goes deeper.
 * A place is across in the scene's units and `d` down from the surface,
 * times seconds.
 */

export const RIVER = { x0: 464, x1: 1136 }
const HOOK = 9
const LINES = 3
/** Seconds at the surface between casts. */
const REST = 0.9
/** Fish on the line for each step of the multiplier, and its most. */
const PER_TIMES = 4
const MOST_TIMES = 5
/** Nothing swims above this. */
const CLEAR = 150

export const KINDS = {
  call: { r: 13, worth: 5, speed: 45 },
  waste: { r: 17, worth: 30, speed: 75 },
  whale: { r: 34, worth: 150, speed: 35 },
  bill: { r: 23, worth: 0, speed: 65 },
} as const
export type Kind = keyof typeof KINDS
export type Fish = {
  id: number
  kind: Kind
  x: number
  d: number
  vx: number
  /** On the line: its place in the catch, from 1. */
  hooked: number
}

export const deepest = (cast: number) => Math.min(2600, 420 + cast * 260)
const downAt = (cast: number) => Math.min(230, 135 + cast * 11)
const upAt = (cast: number) => Math.min(190, 100 + cast * 9)
export const WHALE_FROM = 3
export const timesFor = (caught: number) => Math.min(MOST_TIMES, 1 + Math.floor(caught / PER_TIMES))

export function newGame(random: () => number = Math.random) {
  const g = {
    ...{ random, time: 0, saved: 0, over: false, cast: 1, lines: LINES, ids: 0 },
    x: 800,
    d: 0,
    /** Where a pointer wants the hook, and which way the keys push it. */
    target: null as number | null,
    steer: 0,
    /** Asks to reel in now. */
    reel: false,
    going: 'down' as 'down' | 'up' | 'rest',
    wait: 0,
    fish: [] as Fish[],
    /** What's on the line, and what it'll pay. */
    caught: 0,
    haul: 0,
  }
  stock(g)
  return g
}
export type Game = ReturnType<typeof newGame>

export type Happened =
  | { type: 'bite'; kind: Kind; amount: number; x: number; d: number; n: number }
  | { type: 'turn'; deep: boolean }
  | { type: 'snap'; x: number; d: number; lost: number }
  | { type: 'land'; amount: number; n: number }
  | { type: 'cast'; n: number }

/** Fills the river for a cast: rows of fish, more bills and better fish the deeper it goes. */
function stock(g: Pick<Game, 'fish' | 'cast' | 'ids' | 'random'>) {
  const { cast, random } = g
  g.fish = []
  const end = deepest(cast)
  const bills = Math.min(0.34, 0.06 + cast * 0.035)
  let whale = cast >= WHALE_FROM
  for (let d = CLEAR + random() * 30; d < end + 60; d += 40 + random() * 26) {
    const far = d / end
    const roll = random()
    let kind: Kind = roll < bills ? 'bill' : roll < bills + 0.14 + far * 0.26 ? 'waste' : 'call'
    // One big one, near the bottom.
    if (whale && far > 0.8) {
      kind = 'whale'
      whale = false
    }
    const { r, speed } = KINDS[kind]
    const fast = speed * (0.7 + random() * 0.6) * Math.min(1.7, 1 + cast * 0.05)
    g.fish.push({
      ...{ id: g.ids++, kind, d, hooked: 0 },
      x: RIVER.x0 + r + random() * (RIVER.x1 - RIVER.x0 - 2 * r),
      vx: random() < 0.5 ? -fast : fast,
    })
    if (kind === 'whale') d += 40
  }
}

function turn(g: Game, out: Happened[]) {
  if (g.going !== 'down') return
  g.going = 'up'
  out.push({ type: 'turn', deep: g.d >= deepest(g.cast) })
}

/** Back at the surface, with a catch or a broken line. */
function rest(g: Game) {
  Object.assign(g, { going: 'rest', wait: REST, d: 0, caught: 0, haul: 0 })
}

function bite(g: Game, f: Fish, out: Happened[]) {
  if (f.kind === 'bill') {
    out.push({ type: 'snap', x: g.x, d: g.d, lost: g.haul })
    g.lines--
    g.over = g.lines <= 0
    return rest(g)
  }
  f.hooked = ++g.caught
  const amount = KINDS[f.kind].worth * timesFor(g.caught)
  g.haul += amount
  out.push({ type: 'bite', kind: f.kind, amount, x: f.x, d: f.d, n: g.caught })
  turn(g, out)
}

/** Moves the game on by `dt` seconds, at most STEP, and says what happened. */
export function step(g: Game, dt: number): Happened[] {
  const out: Happened[] = []
  if (g.over) return out
  g.time += dt
  const [low, high] = [RIVER.x0 + HOOK, RIVER.x1 - HOOK]
  if (g.steer) g.x = clamp(g.x + g.steer * 340 * dt, low, high)
  else if (g.target !== null) {
    // Quick when it's far off, easing as it gets there.
    const speed = clamp(Math.abs(g.target - g.x) * 9, 30, 520)
    g.x = clamp(toward(g.x, g.target, speed * dt), low, high)
  }
  for (const f of g.fish) {
    if (f.hooked) continue
    f.x += f.vx * dt
    const { r } = KINDS[f.kind]
    if (f.x < RIVER.x0 + r) f.vx = Math.abs(f.vx)
    if (f.x > RIVER.x1 - r) f.vx = -Math.abs(f.vx)
  }
  if (g.going === 'rest') {
    g.wait -= dt
    if (g.wait > 0) return out
    g.cast++
    g.going = 'down'
    g.reel = false
    stock(g)
    out.push({ type: 'cast', n: g.cast })
    return out
  }
  if (g.reel && g.d > 60) turn(g, out)
  g.reel = false
  if (g.going === 'down') {
    g.d += downAt(g.cast) * dt
    if (g.d >= deepest(g.cast)) turn(g, out)
  } else g.d -= upAt(g.cast) * dt
  if (g.d <= 0) {
    g.saved += g.haul
    out.push({ type: 'land', amount: g.haul, n: g.caught })
    rest(g)
    return out
  }
  for (const f of g.fish) {
    if (f.hooked || Math.abs(f.d - g.d) > 50) continue
    const { r } = KINDS[f.kind]
    // A bill has to bite, not brush past; a fish is glad to.
    const reach = f.kind === 'bill' ? HOOK + r * 0.72 : HOOK + r + (g.going === 'up' ? 5 : -5)
    if (Math.hypot(f.x - g.x, (f.d - g.d) * 1.25) > reach) continue
    bite(g, f, out)
    if (f.kind === 'bill') break
  }
  return out
}

/** Plays a whole game: `play` steers before each step. For tests. */
export function playOut(random: () => number, play: (g: Game) => void, most = 900) {
  const g = newGame(random)
  while (!g.over && g.time < most) {
    play(g)
    step(g, STEP)
  }
  return g
}
