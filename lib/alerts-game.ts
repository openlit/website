/*
 * The rules of the Alerts page's game, Whack-a-Spike
 * (components/features/scenes/alerts-game.tsx), apart from its drawing. Each
 * agent's spend is a column. One that spikes climbs over the alert line, and
 * must be hit before it reaches the top; the sooner, the more is saved. One
 * hit under the line is a false alarm. Either mistake costs a life. Later some
 * columns only come close, and some wear a hard hat and take two hits. Each
 * wave ends in a rush, when everything pays and nothing hurts. Heights are the
 * scene's units, times seconds.
 */

import { clamp, STEP } from './game.ts'

export const COLUMNS = 6
/** Where columns rest, the alert line, and the height that's too late. */
export const HEIGHT = { rest: 34, line: 108, top: 196 }
export const LIVES = 5
/** The first waves with columns that only come close, and with hard hats. */
export const CLOSE_FROM = 2
export const HATS_FROM = 3
const WAVE = 17
const RUSH = 4.5
/** Hits in a row for each step of the multiplier. */
const STREAK = 4
const MOST = 5
/** This close under the line, a spike counts as over it. */
const NEARLY = 7

export type Column = {
  h: number
  /** Resting, spiking, only coming close, popping up in a rush, or on the way down. */
  state: 'rest' | 'spike' | 'close' | 'gold' | 'down'
  /** How high it's going, and how fast. */
  to: number
  speed: number
  hat: boolean
}
export type Game = {
  time: number
  over: boolean
  saved: number
  lives: number
  wave: number
  streak: number
  times: number
  /** Seconds left of the wave, and then of its rush. */
  left: number
  rush: number
  next: number
  /** The column the otter is on, and whether it's to hit it now. */
  at: number
  hit: boolean
  columns: Column[]
}
export type Happened =
  | { type: 'hit'; at: number; h: number; amount: number; times: number; gold: boolean }
  | { type: 'hat' | 'false' | 'over' | 'missed'; at: number; h: number }
  | { type: 'whiff'; at: number; h: number }
  | { type: 'rush' }
  | { type: 'wave'; n: number }

export const newGame = (): Game => ({
  ...{ time: 0, over: false, saved: 0, lives: LIVES, wave: 1, streak: 0, times: 1 },
  ...{ left: WAVE, rush: 0, next: 0.6, at: 2, hit: false },
  columns: Array.from({ length: COLUMNS }, () => ({
    ...{ h: HEIGHT.rest, state: 'rest', to: 0, speed: 0, hat: false },
  })),
})

/** How fast a spike climbs. */
const climbAt = (wave: number) => Math.min(150, 50 + wave * 8)

/** Sends one resting column up. */
function send(g: Game, random: () => number) {
  const resting = g.columns.filter((c) => c.state === 'rest')
  const c = resting[Math.floor(random() * resting.length)]
  if (!c) return
  if (g.rush > 0)
    return Object.assign(c, { state: 'gold', to: 90 + random() * 90, speed: 330, hat: false })
  const speed = climbAt(g.wave) * (0.85 + random() * 0.3)
  if (g.wave >= CLOSE_FROM && random() < 0.28)
    return Object.assign(c, { state: 'close', to: HEIGHT.line - 16 - random() * 14, speed })
  const hat = g.wave >= HATS_FROM && random() < 0.25
  Object.assign(c, { state: 'spike', to: HEIGHT.top, speed: hat ? speed * 0.85 : speed, hat })
}

/** Until the first is caught, someone's still finding out how it works: no lives lost. */
function mistake(g: Game) {
  if (!g.saved && g.wave === 1) return
  g.streak = 0
  g.times = 1
  g.lives--
  if (!g.lives) g.over = true
}

function whack(g: Game): Happened {
  const { at } = g
  const c = g.columns[at]
  const { h, state, hat } = c
  const down = () => Object.assign(c, { state: 'down', speed: 620, hat: false })
  const gold = state === 'gold'
  if (gold || (state === 'spike' && h >= HEIGHT.line - NEARLY)) {
    if (hat) {
      c.hat = false
      c.h = Math.max(HEIGHT.line - NEARLY, h - 34)
      return { type: 'hat', at, h }
    }
    g.streak++
    g.times = Math.min(MOST, 1 + Math.floor(g.streak / STREAK))
    const early = clamp((HEIGHT.top - h) / (HEIGHT.top - HEIGHT.line), 0, 1)
    const amount = (gold ? 5 : 10 + Math.round(early * 2) * 5) * g.times
    g.saved += amount
    down()
    return { type: 'hit', at, h, amount, times: g.times, gold }
  }
  // Nothing's going on there, or nothing counts: just a thud.
  if (g.rush > 0 || state === 'rest' || state === 'down') return { type: 'whiff', at, h }
  down()
  mistake(g)
  return { type: 'false', at, h }
}

/** Moves the game on by `dt`, and says what happened. */
export function step(g: Game, dt = STEP, random: () => number = Math.random): Happened[] {
  if (g.over) return []
  const out: Happened[] = []
  g.time += dt

  if (g.hit) {
    g.hit = false
    out.push(whack(g))
  }

  g.columns.forEach((c, at) => {
    if (c.state === 'rest') return
    if (c.state === 'down') {
      c.h = Math.max(HEIGHT.rest, c.h - c.speed * dt)
      if (c.h === HEIGHT.rest) c.state = 'rest'
      return
    }
    const before = c.h
    c.h = Math.min(c.to, c.h + c.speed * dt)
    if (c.state === 'spike' && before < HEIGHT.line && c.h >= HEIGHT.line)
      out.push({ type: 'over', at, h: c.h })
    if (c.h < c.to) return
    if (c.state === 'spike') {
      mistake(g)
      out.push({ type: 'missed', at, h: c.h })
    }
    Object.assign(c, { state: 'down', speed: c.state === 'gold' ? 110 : 70, hat: false })
  })

  g.next -= dt
  if (g.next <= 0) {
    send(g, random)
    g.next = g.rush > 0 ? 0.17 : Math.max(0.42, 1.55 - g.wave * 0.13) * (0.7 + random() * 0.6)
  }

  if (g.rush > 0) {
    g.rush -= dt
    if (g.rush > 0) return out
    g.wave++
    g.left = WAVE
    g.next = 1.2
    g.lives = Math.min(LIVES, g.lives + 1)
    for (const c of g.columns)
      if (c.state === 'gold') Object.assign(c, { state: 'down', speed: 200 })
    out.push({ type: 'wave', n: g.wave })
  } else if ((g.left -= dt) <= 0 && !g.over) {
    g.rush = RUSH
    g.next = 0
    for (const c of g.columns)
      if (c.state !== 'rest') Object.assign(c, { state: 'down', speed: 300 })
    out.push({ type: 'rush' })
  }
  return out
}
