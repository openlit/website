/*
 * The rules of the Explore page's game, Ghost Hunt
 * (components/features/scenes/ghost-game.tsx), apart from its drawing. Ghosts
 * of wasted spend slip into the house, take a coin and make off with it. The
 * otter stands in the middle and turns its lantern: a ghost held in the beam
 * slows, wriggles, burns down and bursts, and a coin it carried goes back.
 * Big ones burst into two little ones; shy ones dart out of the light's way,
 * then need a rest. Bursts close together build a combo. With no coins left the game ends.
 * Distances are the scene's units (y grows downwards), times seconds.
 */

export const STEP = 1 / 120
/** Where the light comes from, how far it reaches, and half its spread. */
export const LAMP = { x: 800, y: 226 }
export const REACH = 470
export const SPREAD = 0.15
/** How fast the lantern turns: quick, but not at once. */
const TURN = 11
const KEY_TURN = 2.9
/** Seconds in the middle of the beam that finish a ghost. */
export const BURN = 0.62
/** Later ones take longer. */
const burnFor = (wave: number) => Math.min(1.2, BURN + (wave - 1) * 0.02)
/** Out here a ghost comes in, and a thief is gone for good. */
export const EDGE = 392
const SKY = -30
const GRAB_FOR = 1
const COMBO_FOR = 1.3
export const BOUNTY = 10
const START_COINS = 2
const MOST_COINS = 4
const REST = 1.8
/** The waves that bring the big ones and the shy ones. */
export const BIG_FROM = 3
export const SHY_FROM = 5
/** A shy one darts when the beam's edge is this near, for this long, then rests. */
const SCARE = 0.2
const DART_FOR = 0.32
const DART_SPEED = 330
const REST_FOR = 2.6

type Kind = 'plain' | 'big' | 'small' | 'shy'
/** Each kind's size, how long it takes to burn, how fast it goes and what it pays, against a plain one. */
export const KINDS: Record<Kind, { r: number; burn: number; pace: number; pays: number }> = {
  plain: { r: 19, burn: 1, pace: 1, pays: 1 },
  big: { r: 29, burn: 1.6, pace: 0.7, pays: 2 },
  small: { r: 14, burn: 0.55, pace: 1.1, pays: 1 },
  shy: { r: 19, burn: 0.85, pace: 1, pays: 3 },
}

/** Where each room's coins lie: rooms 1 to 3 along the ground floor, 4 to 6 back above. */
type Heap = { x: number; y: number }

export type Ghost = {
  id: number
  kind: Kind
  x: number
  y: number
  room: number
  state: 'in' | 'grab' | 'out'
  coin: boolean
  /** From 0 to 1, burst. */
  burnt: number
  lit: boolean
  /** Which way it wriggles out of the light, and seconds till it changes its mind. */
  dodge: 1 | -1
  turnIn: number
  /** A shy one's dart: seconds of it left, which way, and seconds till it can again. */
  dart: number
  dartBy: 1 | -1
  tired: number
  /** Seconds since it came in, and spent on this state. */
  age: number
  since: number
}

export type Game = {
  heaps: readonly Heap[]
  coins: number[]
  ghosts: Ghost[]
  /** Where the light points, and where it's sent, in radians. */
  aim: number
  target: number
  /** -1 to 1 from the keys. */
  steer: number
  wave: number
  left: number
  wait: number
  combo: number
  sinceBurst: number
  saved: number
  time: number
  ids: number
  over: boolean
}

export type Happened =
  | {
      type: 'burst'
      kind: Kind
      x: number
      y: number
      amount: number
      combo: number
      room: number | null
    }
  | { type: 'took'; room: number }
  | { type: 'lost'; x: number; y: number }
  | { type: 'wave'; n: number }

const sizeOf = (wave: number) => 3 + wave
/** Gentle for the first waves, then steeper and steeper. */
const speedOf = (wave: number) => Math.min(340, 48 + wave * 4 + wave * wave * 0.6)

export function newGame(heaps: readonly Heap[]): Game {
  return {
    heaps,
    coins: heaps.map(() => START_COINS),
    ghosts: [],
    aim: -Math.PI / 2,
    target: -Math.PI / 2,
    steer: 0,
    wave: 1,
    left: sizeOf(1),
    wait: 0.9,
    combo: 0,
    sinceBurst: 9,
    saved: 0,
    time: 0,
    ids: 0,
    over: false,
  }
}

/** The shorter way round from one angle to another. */
export const turnTo = (from: number, to: number) => {
  const d = (to - from) % (Math.PI * 2)
  return d > Math.PI ? d - Math.PI * 2 : d < -Math.PI ? d + Math.PI * 2 : d
}

/** How far round a ghost this size reaches, past which the beam misses it. */
const wideOf = (r: number, far: number) => SPREAD + Math.atan2(r * 0.6, Math.max(far, 30))

/** How well the beam has a ghost: 1 in its middle, 0 out of it. */
export function lightOn(g: Game, x: number, y: number, r = KINDS.plain.r) {
  const dx = x - LAMP.x
  const dy = y - LAMP.y
  const far = Math.hypot(dx, dy)
  if (far > REACH) return 0
  const off = Math.abs(turnTo(g.aim, Math.atan2(dy, dx)))
  const wide = wideOf(r, far)
  return off > wide ? 0 : 1 - 0.5 * (off / wide)
}

export const coinsLeft = (g: Game) => g.coins.reduce((a, b) => a + b, 0)

/** A room worth robbing: any with coins. */
function pickRoom(g: Game, random: () => number) {
  const rooms = g.coins.flatMap((n, i) => (n > 0 ? [i] : []))
  return rooms.length ? rooms[Math.floor(random() * rooms.length)] : -1
}

function add(g: Game, of: Pick<Ghost, 'kind' | 'x' | 'y' | 'room'>, random: () => number) {
  g.ghosts.push({
    id: g.ids++,
    state: 'in',
    coin: false,
    burnt: 0,
    lit: false,
    dodge: random() < 0.5 ? -1 : 1,
    turnIn: 0.4 + random() * 0.5,
    dart: 0,
    dartBy: 1,
    tired: 0,
    age: 0,
    since: 0,
    ...of,
  })
}

/** The first of a new kind always comes with its wave; after that, now and then. */
function pickKind(g: Game, random: () => number): Kind {
  const first = g.left === sizeOf(g.wave)
  if (first && g.wave === BIG_FROM) return 'big'
  if (first && g.wave === SHY_FROM) return 'shy'
  const roll = random()
  if (g.wave >= SHY_FROM && roll < 0.2) return 'shy'
  if (g.wave >= BIG_FROM && roll > 0.82) return 'big'
  return 'plain'
}

/** A shy ghost off across the beam's path, while its dart lasts. */
function dart(g: Game, b: Ghost, dt: number) {
  const dx = b.x - LAMP.x
  const dy = b.y - LAMP.y
  const far = Math.hypot(dx, dy)
  const off = turnTo(g.aim, Math.atan2(dy, dx))
  b.tired = Math.max(0, b.tired - dt)
  if (b.dart <= 0 && b.tired <= 0 && Math.abs(off) < wideOf(KINDS.shy.r, far) + SCARE) {
    b.dart = DART_FOR
    b.dartBy = off < 0 ? -1 : 1
    b.tired = DART_FOR + REST_FOR
  }
  if (b.dart <= 0) return
  b.dart -= dt
  const go = (DART_SPEED * b.dartBy * dt) / Math.max(far, 1)
  // Never out of the house: a dart doesn't carry a coin off.
  b.x = Math.max(LAMP.x - EDGE + 40, Math.min(LAMP.x + EDGE - 40, b.x - dy * go))
  b.y = Math.max(20, Math.min(280, b.y + dx * go))
}

function send(g: Game, random: () => number) {
  const many = Math.min(g.left, 1 + Math.floor(random() * Math.min(4, 0.8 + g.wave * 0.2)))
  for (let i = 0; i < many; i++) {
    const room = pickRoom(g, random)
    if (room < 0) break
    const side = random() < 0.5 ? -1 : 1
    const kind = i ? 'plain' : pickKind(g, random)
    add(g, { kind, x: LAMP.x + side * EDGE, y: 40 + random() * 210, room }, random)
  }
  g.left -= many
  g.wait = Math.max(0.5, 2.7 - g.wave * 0.13) * (0.75 + random() * 0.5)
}

/** Moves the world on by `dt` and says what happened. */
export function step(g: Game, dt: number, random: () => number = Math.random): Happened[] {
  const out: Happened[] = []
  if (g.over) return out
  g.time += dt
  g.sinceBurst += dt
  if (g.sinceBurst > COMBO_FOR) g.combo = 0

  g.target += g.steer * KEY_TURN * dt
  const by = turnTo(g.aim, g.target)
  g.aim += Math.sign(by) * Math.min(Math.abs(by), TURN * dt)

  const split: Ghost[] = []
  g.ghosts = g.ghosts.filter((b) => {
    b.age += dt
    b.since += dt
    const { r, burn, pace: own, pays } = KINDS[b.kind]
    const speed = speedOf(g.wave) * own
    if (b.kind === 'shy') dart(g, b, dt)
    const light = lightOn(g, b.x, b.y, r)
    b.lit = light > 0
    if (b.lit) b.burnt += (light * dt) / (burnFor(g.wave) * burn)
    else b.burnt = Math.max(0, b.burnt - dt * 0.35)

    if (b.burnt >= 1) {
      g.combo = g.sinceBurst < COMBO_FOR ? g.combo + 1 : 1
      g.sinceBurst = 0
      const amount = BOUNTY * pays * g.combo
      g.saved += amount
      if (b.coin) g.coins[b.room]++
      const room = b.coin ? b.room : null
      out.push({ type: 'burst', kind: b.kind, x: b.x, y: b.y, amount, combo: g.combo, room })
      if (b.kind === 'big') split.push(b)
      return false
    }

    // In the light it crawls, and wriggles sideways to get out of it.
    const pace = b.lit ? 0.3 : 1
    if (b.lit) {
      b.turnIn -= dt
      if (b.turnIn <= 0) {
        b.dodge = b.dodge === 1 ? -1 : 1
        b.turnIn = 0.25 + random() * 0.5
      }
      const across = g.aim + Math.PI / 2
      const push = (32 + g.wave * 4) * b.dodge * dt
      b.x += Math.cos(across) * push
      b.y = Math.min(280, b.y + Math.sin(across) * push)
    }

    if (b.state === 'grab') {
      if (!b.lit && b.since > GRAB_FOR) {
        if (g.coins[b.room] > 0) {
          g.coins[b.room]--
          b.coin = true
          b.state = 'out'
          out.push({ type: 'took', room: b.room })
        } else {
          // Beaten to it: on to another room, or home.
          const next = pickRoom(g, random)
          b.state = next < 0 ? 'out' : 'in'
          if (next >= 0) b.room = next
        }
        b.since = 0
      }
      return true
    }

    if (b.state === 'in') {
      const to = g.heaps[b.room]
      const dx = to.x - b.x
      const dy = to.y - 16 - b.y
      const far = Math.hypot(dx, dy)
      if (far < 6) {
        b.state = 'grab'
        b.since = 0
      } else {
        const go = Math.min(far, speed * pace * dt)
        b.x += (dx / far) * go
        b.y += (dy / far) * go
      }
      return true
    }

    // Off with it, by the nearest way out: a side, or up through the roof.
    const side = b.x < LAMP.x ? -1 : 1
    const go = speed * 0.85 * pace * dt
    if (Math.abs(b.x - LAMP.x) > 120) {
      b.x += side * go
      b.y -= go * 0.15
    } else b.y -= go
    if (Math.abs(b.x - LAMP.x) < EDGE && b.y > SKY) return true
    if (b.coin) out.push({ type: 'lost', x: b.x, y: b.y })
    return false
  })

  // Its two little ones fly apart and make for a room each.
  for (const { x, y } of split)
    for (const side of [-1, 1]) {
      const room = pickRoom(g, random)
      if (room >= 0) add(g, { kind: 'small', x: x + side * 34, y: y - 6, room }, random)
    }

  // A coin still in a ghost's hands can be won back.
  if (coinsLeft(g) === 0 && !g.ghosts.some((b) => b.coin)) {
    g.over = true
    return out
  }

  g.wait -= dt
  if (g.left > 0) {
    if (g.wait <= 0 && coinsLeft(g) > 0) send(g, random)
  } else if (g.ghosts.length === 0) {
    // A quiet moment: the poorest room gets a coin back.
    const poorest = g.coins.indexOf(Math.min(...g.coins))
    if (g.coins[poorest] < MOST_COINS) g.coins[poorest]++
    g.wave++
    g.left = sizeOf(g.wave)
    g.wait = REST
    out.push({ type: 'wave', n: g.wave })
  }
  return out
}
