/*
 * The rules of the AI Assistant page's game, Wrecking Bot
 * (components/features/scenes/wreck-game.tsx), apart from its drawing. The
 * assistant's robot drives a crane's trolley; a wrecking ball hangs from it and
 * swings with real weight. Cost bugs march on the tower from both sides. A fast
 * ball sends them flying, and a flying bug knocks over the ones it meets; hits
 * close together build a combo. Armoured bugs take one very fast hit or two
 * plain ones, and flying bugs need a high swing. A bug left at the tower eats a
 * panel, and with none left the game ends. Distances are the scene's units (y
 * grows downwards), times seconds.
 */

import { clamp } from './game.ts'

export const GROUND_Y = 300
export const TOWER = { x: 800, half: 104 }
/** The rail the chain hangs from, and how far the trolley goes along it. */
export const RAIL_Y = 74
export const RAIL = { from: 560, to: 1040 }
const CHAIN = 192
export const BALL_R = 24
export const BUG_R = 18
export const PANELS = 4
/** The world moves in steps no longer than this. */
export const STEP = 1 / 240

const GRAVITY = 2600
const DRAG = 0.22
/** The chain never winds over the rail. */
const MAX_ANGLE = 1.35
/** How hard the trolley pulls towards where it's sent. */
const PULL = 150
const BRAKE = 23
const TOP_PULL = 5200
const KEY_SPEED = 640
/** Slower than this the ball only shoves. */
export const HARD = 260
/** This fast goes straight through armour; slower only knocks it off. */
const SMASH = 620
/** How high flying bugs keep, and the waves the new kinds turn up in. */
export const FLY_Y = 200
export const ARMOUR_FROM = 3
export const FLY_FROM = 5
/** What a hit takes out of the swing. */
const HIT_COST = 0.94
/** Seconds between hits that still count as one combo. */
const COMBO_FOR = 1.1
export const HIT = 10
/** Seconds a bug needs to eat a panel. */
export const EAT_FOR = 2.4
const eatFor = (wave: number) => Math.max(0.7, EAT_FOR - (wave - 1) * 0.14)
const REST = 2
/** This close to the tower's middle, bugs go at their own speed. */
const NEAR = 400

export type Bug = {
  x: number
  y: number
  vx: number
  vy: number
  /** Which way the tower is. */
  dir: 1 | -1
  state: 'walk' | 'eat' | 'fly' | 'gone'
  armour: boolean
  wings: boolean
  /** Seconds before it can be hit again, once its armour is off. */
  dazed: number
  /** Seconds spent eating. */
  ate: number
  turn: number
  spin: number
}

export type Game = {
  /** The trolley, and where it's sent. */
  x: number
  vx: number
  target: number
  /** -1 to 1 from the keys. */
  steer: number
  /** The chain's angle from straight down, to the right, and how fast it turns. */
  angle: number
  turn: number
  bugs: Bug[]
  panels: number
  wave: number
  /** Bugs still to come in this wave, and seconds to the next one. */
  left: number
  wait: number
  /** The last wave whose new kind has turned up. */
  met: number
  combo: number
  sinceHit: number
  saved: number
  over: boolean
  time: number
}

export type Happened =
  | { type: 'hit'; x: number; y: number; amount: number; combo: number; force: number }
  | { type: 'down'; x: number }
  | { type: 'clang'; x: number; y: number }
  | { type: 'eaten' }
  | { type: 'wave'; n: number }

export const ballAt = (g: Game) => ({
  x: g.x + CHAIN * Math.sin(g.angle),
  y: RAIL_Y + CHAIN * Math.cos(g.angle),
  vx: g.vx + CHAIN * g.turn * Math.cos(g.angle),
  vy: -CHAIN * g.turn * Math.sin(g.angle),
})

const sizeOf = (wave: number) => 3 + wave * 2

export function newGame(): Game {
  return {
    x: TOWER.x,
    vx: 0,
    target: TOWER.x,
    steer: 0,
    angle: 0,
    turn: 0,
    bugs: [],
    panels: PANELS,
    wave: 1,
    left: sizeOf(1),
    wait: 0.8,
    met: 0,
    combo: 0,
    sinceHit: 9,
    saved: 0,
    over: false,
    time: 0,
  }
}

/** Sends the next few bugs in, from just past the edge of the view. */
function send(g: Game, half: number, random: () => number) {
  const dir = random() < 0.5 ? 1 : -1
  const many = Math.min(g.left, 1 + Math.floor(random() * Math.min(4, 1 + g.wave * 0.6)))
  const speed = Math.min(330, 56 + g.wave * 13) * (0.9 + random() * 0.2)
  // A new kind comes in with its first wave, then now and then.
  const kind = random()
  const armour = g.wave >= ARMOUR_FROM && (g.met < ARMOUR_FROM || kind < 0.3)
  const wings = !armour && g.wave >= FLY_FROM && (g.met < FLY_FROM || kind > 0.8)
  if (armour) g.met = Math.max(g.met, ARMOUR_FROM)
  if (wings) g.met = FLY_FROM
  for (let i = 0; i < many; i++)
    g.bugs.push({
      x: TOWER.x - dir * (half + 30 + i * 42),
      y: wings ? FLY_Y : GROUND_Y - BUG_R,
      vx: 0,
      vy: 0,
      dir,
      state: 'walk',
      armour,
      wings,
      dazed: 0,
      ate: 0,
      turn: 0,
      spin: wings ? speed * 0.75 : speed,
    })
  g.left -= many
  g.wait = Math.max(0.3, 2.6 - g.wave * 0.2) * (0.8 + random() * 0.4)
}

/** Knocks a bug off its feet and pays for it. */
function launch(g: Game, b: Bug, vx: number, vy: number, out: Happened[]) {
  b.state = 'fly'
  b.vx = vx
  b.vy = vy
  b.spin = vx / 40
  g.combo = g.sinceHit < COMBO_FOR ? g.combo + 1 : 1
  g.sinceHit = 0
  const amount = HIT * g.combo
  g.saved += amount
  const force = Math.hypot(vx, vy)
  out.push({ type: 'hit', x: b.x, y: b.y, amount, combo: g.combo, force })
}

/** Moves the world on by `dt` and says what happened. `half` is half the view's width. */
export function step(
  g: Game,
  dt: number,
  half = 360,
  random: () => number = Math.random
): Happened[] {
  const out: Happened[] = []
  if (g.over) return out
  g.time += dt
  g.sinceHit += dt
  if (g.sinceHit > COMBO_FOR) g.combo = 0

  // The trolley, then the ball it drags about.
  g.target = clamp(g.target + g.steer * KEY_SPEED * dt, RAIL.from, RAIL.to)
  const pull = clamp((g.target - g.x) * PULL - g.vx * BRAKE, -TOP_PULL, TOP_PULL)
  g.vx += pull * dt
  g.x += g.vx * dt
  const swing = -(GRAVITY * Math.sin(g.angle) + pull * Math.cos(g.angle)) / CHAIN
  g.turn += (swing - DRAG * g.turn) * dt
  g.angle += g.turn * dt
  if (Math.abs(g.angle) > MAX_ANGLE) {
    g.angle = Math.sign(g.angle) * MAX_ANGLE
    g.turn *= -0.2
  }

  const ball = ballAt(g)
  for (const b of g.bugs) {
    if (b.state === 'fly') {
      b.vy += 1500 * dt
      b.x += b.vx * dt
      b.y += b.vy * dt
      b.turn += b.spin * dt
      if (b.y > GROUND_Y - BUG_R && b.vy > 0) {
        b.state = 'gone'
        out.push({ type: 'down', x: b.x })
      } else if (Math.abs(b.x - TOWER.x) > half + 80) b.state = 'gone'
      continue
    }
    b.dazed = Math.max(0, b.dazed - dt)
    // Flying ones go for the panels, which are narrower than the hut.
    const edge = (b.wings ? 90 : TOWER.half) + BUG_R - 6
    if (b.state === 'walk') {
      // `spin` is its walking speed until it's hit; a shove wears off.
      // On a wide screen they hurry in from the far edges.
      const pace = Math.abs(b.x - TOWER.x) > NEAR ? 2.5 : 1
      b.x += (b.dir * b.spin * pace + b.vx) * dt
      b.vx -= b.vx * Math.min(1, dt * 5)
      if (Math.abs(b.x - TOWER.x) < edge) {
        b.x = TOWER.x - b.dir * edge
        b.state = 'eat'
      }
    } else {
      b.ate += dt
      if (b.ate > eatFor(g.wave)) {
        b.state = 'gone'
        g.panels--
        out.push({ type: 'eaten' })
        if (g.panels === 0) {
          g.over = true
          return out
        }
        continue
      }
    }
    const dx = b.x - ball.x
    const dy = b.y - ball.y
    const d = Math.hypot(dx, dy)
    if (d > BALL_R + BUG_R || b.dazed > 0) continue
    const speed = Math.hypot(ball.vx, ball.vy)
    if (speed > HARD && ball.vx * dx + ball.vy * dy > 0) {
      if (b.armour && speed < SMASH) {
        // Off comes the helmet, and back it goes.
        b.armour = false
        b.dazed = 0.35
        b.state = 'walk'
        b.ate = 0
        b.vx = Math.sign(ball.vx || 1) * 320
        g.turn *= 0.7
        out.push({ type: 'clang', x: b.x, y: b.y })
        continue
      }
      launch(g, b, ball.vx * 1.15, -170 - Math.min(420, speed * 0.4), out)
      g.turn *= HIT_COST
    } else if (b.state === 'walk') b.vx = Math.sign(dx || 1) * 130
  }

  // A flying bug takes down the ones it meets.
  for (const f of g.bugs) {
    if (f.state !== 'fly') continue
    for (const b of g.bugs) {
      if (b.state !== 'walk' && b.state !== 'eat') continue
      if (Math.hypot(b.x - f.x, b.y - f.y) > BUG_R * 2) continue
      launch(g, b, f.vx * 0.85, -260, out)
      f.vx *= 0.6
    }
  }
  if (g.bugs.some((b) => b.state === 'gone')) g.bugs = g.bugs.filter((b) => b.state !== 'gone')

  g.wait -= dt
  if (g.left > 0) {
    if (g.wait <= 0) send(g, half, random)
  } else if (g.bugs.length === 0) {
    // Cleared: a panel goes back up before the next wave.
    if (g.panels < PANELS) g.panels++
    g.wave++
    g.left = sizeOf(g.wave)
    g.wait = REST
    out.push({ type: 'wave', n: g.wave })
  }
  return out
}
