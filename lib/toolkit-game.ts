import { clamp, toward } from './game.ts'

/*
 * The rules of Tool Toss, the Toolkit page's game. Agents come along four
 * shelves towards the otter's bench, each showing the tool it needs. The otter
 * slides the tool in its hand along a shelf: the first agent it meets takes
 * it and is on its way, if that's the one it needs. Enough served in all and
 * it can publish, which gives every agent what it needs at once. An agent
 * that reaches the bench costs a life. Distances are the scene's units (y
 * grows downwards), times seconds.
 */

/** Each shelf's top, highest first. */
export const LANES = [100, 164, 228, 292] as const
/** Where agents come in, and where the bench is. */
export const LANE = { x0: 420, x1: 950 }
export const OTTER_X = 990
const TOOLS = 4
const LIVES = 3
/** Agents served to fill the publish button, and to end a wave. */
export const TO_PUBLISH = 12
const PER_WAVE = 10
/** All four tools from this wave, agents that need two from the next, and quick ones after that. */
export const ALL_FROM = 2
export const TWO_FROM = 3
export const FAST_FROM = 5
const PAYS = 5
const THROW = 760
const CLIMB = 900
const RELOAD = 0.16
/** How far a wrong tool makes an agent jump forward. */
const LURCH = 34
const GAP = 84

export type Agent = {
  id: number
  lane: number
  x: number
  /** The tools it still needs, the next one first. */
  needs: number[]
  fast: boolean
}
type Thrown = { tool: number; lane: number; x: number }

export type Game = {
  time: number
  over: boolean
  saved: number
  lives: number
  wave: number
  served: number
  /** Served in a row, no mistakes. */
  streak: number
  /** How far the publish button has filled, to TO_PUBLISH. */
  ready: number
  version: number
  agents: Agent[]
  thrown: Thrown[]
  /** The tool in hand, and the one it can swap for, which is also next. */
  hand: number
  next: number
  /** The shelf the otter should be at, and how high it is now. */
  lane: number
  y: number
  /** Shelves waiting for a throw. */
  queue: number[]
  swap: boolean
  publish: boolean
  reload: number
  nextIn: number
  ids: number
}

export type Happened =
  | { type: 'throw'; lane: number }
  | { type: 'served'; agent: Agent; tool: number; amount: number; times: number; done: boolean }
  | { type: 'wrong'; agent: Agent; tool: number }
  | { type: 'missed'; lane: number }
  | { type: 'reached'; agent: Agent }
  | { type: 'ready' }
  | { type: 'publish'; version: number; agents: Agent[]; amount: number }
  | { type: 'wave'; n: number }

export const timesFor = (streak: number) => Math.min(5, 1 + Math.floor(streak / 5))
const speedAt = (wave: number) => Math.min(95, 24 + wave * 3.6)
const gapAt = (wave: number) => Math.max(0.55, 2.7 - wave * 0.2)

export function newGame(random: () => number = Math.random): Game {
  const g: Game = {
    ...{ time: 0, over: false, saved: 0, lives: LIVES, wave: 1, served: 0, streak: 0 },
    ...{ ready: 0, version: 1, agents: [], thrown: [], hand: 0, next: 1 },
    ...{ lane: 1, y: LANES[1], queue: [], swap: false, publish: false },
    ...{ reload: 0, nextIn: 1.6, ids: 1 },
  }
  // Two are on their way already, and want what the otter has.
  const lane = Math.floor(random() * 4)
  g.agents.push({ id: -1, lane, x: 600, needs: [0], fast: false })
  g.agents.push({ id: 0, lane: (lane + 1) % 4, x: 500, needs: [1], fast: false })
  return g
}

/** The one nearest the bench on a shelf. */
const front = (g: Game, lane: number) =>
  g.agents.filter((a) => a.lane === lane).reduce<Agent | null>((f, a) => (f && f.x > a.x ? f : a), null) // prettier-ignore

/** The next tool: mostly what the agent nearest the bench needs, if it isn't in hand. */
function draw(g: Game, random: () => number) {
  const kinds = g.wave >= ALL_FROM ? TOOLS : TOOLS - 1
  const waiting = LANES.map((_, lane) => front(g, lane))
    .filter((a) => a !== null)
    .sort((a, b) => b.x - a.x)
    .map((a) => a.needs[0])
    .filter((need) => need !== g.hand)
  if (waiting.length && random() < 0.85) return waiting[random() < 0.75 ? 0 : waiting.length - 1]
  const any = Math.floor(random() * (kinds - 1))
  return any >= g.hand ? any + 1 : any
}

function spawn(g: Game, random: () => number) {
  const free = LANES.map((_, lane) => lane).filter((lane) =>
    g.agents.every((a) => a.lane !== lane || a.x > LANE.x0 + GAP)
  )
  if (!free.length) return
  const kinds = g.wave >= ALL_FROM ? TOOLS : TOOLS - 1
  const need = () => Math.floor(random() * kinds)
  const needs = [need()]
  if (g.wave >= TWO_FROM && random() < 0.24) needs.push((needs[0] + 1 + need()) % kinds)
  const fast = g.wave >= FAST_FROM && needs.length < 2 && random() < 0.2
  const lane = free[Math.floor(random() * free.length)]
  g.agents.push({ id: g.ids++, lane, x: LANE.x0, needs, fast })
}

function serve(g: Game, a: Agent, tool: number, out: Happened[]) {
  a.needs.shift()
  const done = !a.needs.length
  g.streak++
  const times = timesFor(g.streak)
  const amount = PAYS * times
  g.saved += amount
  out.push({ type: 'served', agent: a, tool, amount, times, done })
  if (!done) {
    a.x = Math.max(LANE.x0, a.x - 40)
    return
  }
  g.agents = g.agents.filter((b) => b !== a)
  count(g, 1, out)
  if (g.ready < TO_PUBLISH && ++g.ready === TO_PUBLISH) out.push({ type: 'ready' })
}

function count(g: Game, n: number, out: Happened[]) {
  g.served += n
  if (g.served < g.wave * PER_WAVE) return
  g.wave++
  out.push({ type: 'wave', n: g.wave })
}

/** A tool on its way meets the first agent on its shelf. */
function meet(g: Game, t: Thrown, out: Happened[]) {
  const a = front(g, t.lane)
  if (!a || t.x > a.x + 22) return false
  if (a.needs[0] === t.tool) serve(g, a, t.tool, out)
  else {
    a.x += LURCH
    g.streak = 0
    out.push({ type: 'wrong', agent: a, tool: t.tool })
  }
  return true
}

export function step(g: Game, dt: number, random: () => number = Math.random): Happened[] {
  const out: Happened[] = []
  if (g.over) return out
  g.time += dt
  g.reload = Math.max(0, g.reload - dt)

  if (g.swap) [g.hand, g.next] = [g.next, g.hand]
  g.swap = false
  if (g.publish && g.ready >= TO_PUBLISH) {
    const amount = g.agents.length * PAYS * 2
    g.saved += amount
    g.version++
    out.push({ type: 'publish', version: g.version, agents: g.agents, amount })
    const n = g.agents.length
    Object.assign(g, { agents: [], ready: 0 })
    count(g, n, out)
  }
  g.publish = false

  // Up or down to the shelf asked for, then the throw.
  const to = LANES[g.queue[0] ?? g.lane]
  g.y = toward(g.y, to, CLIMB * dt)
  if (g.queue.length && g.y === to && !g.reload) {
    const lane = g.queue.shift() ?? 0
    g.thrown.push({ tool: g.hand, lane, x: OTTER_X - 30 })
    out.push({ type: 'throw', lane })
    g.hand = g.next
    g.next = draw(g, random)
    g.reload = RELOAD
  }

  for (const t of g.thrown) t.x -= THROW * dt
  g.thrown = g.thrown.filter((t) => {
    if (meet(g, t, out)) return false
    if (t.x > LANE.x0) return true
    g.streak = 0
    out.push({ type: 'missed', lane: t.lane })
    return false
  })

  // Never stuck: what it can swap for turns into something an agent needs.
  const wanted = LANES.map((_, lane) => front(g, lane)?.needs[0]).filter((n) => n !== undefined)
  if (wanted.length && !g.thrown.length && !wanted.includes(g.hand) && !wanted.includes(g.next))
    g.next = wanted[0]

  g.nextIn -= dt
  if (g.nextIn <= 0 || !g.agents.length) {
    spawn(g, random)
    g.nextIn = gapAt(g.wave) * (0.75 + random() * 0.5)
  }
  // Nearest the bench first, so none walks through the one ahead.
  const speed = speedAt(g.wave)
  g.agents.sort((a, b) => b.x - a.x)
  const ahead: number[] = []
  for (const a of g.agents) {
    a.x = clamp(a.x + speed * (a.fast ? 1.7 : 1) * dt, LANE.x0, (ahead[a.lane] ?? 9999) - GAP + 8)
    ahead[a.lane] = a.x
  }
  const first = g.agents.find((a) => a.x >= LANE.x1)
  if (first) {
    g.lives--
    g.streak = 0
    out.push({ type: 'reached', agent: first })
    // The rest step back, for a fair go at the next.
    g.agents = g.agents.filter((a) => a !== first)
    for (const a of g.agents) a.x = Math.max(LANE.x0, a.x - 130)
    if (g.lives <= 0) g.over = true
  }
  return out
}
