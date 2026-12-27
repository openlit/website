import assert from 'node:assert/strict'
import test from 'node:test'
import { seeded, STEP } from './game.ts'
import {
  hitsFor,
  leaking,
  newGame,
  step,
  worst,
  type Game,
  type Happened,
  type Leak,
} from './improvements-game.ts'

const leak = (id: number, x: number, y: number, more: Partial<Leak> = {}): Leak => ({
  ...{ id, kind: 1, x, y, size: 0.5, hits: 0, done: -1, shaky: false },
  ...more,
})

/** A game with only these leaks, and none coming. */
function quiet(...leaks: Leak[]) {
  const g = newGame()
  return Object.assign(g, { leaks, next: 999 })
}

function run(g: Game, seconds: number) {
  const out: Happened[] = []
  const random = seeded(5)
  for (let t = 0; t < seconds; t += STEP) out.push(...step(g, STEP, random))
  return out
}

test('holding the hammer over a leak patches it, and the patch is checked', () => {
  const g = quiet(leak(1, 700, 150))
  g.target = { x: 700, y: 150 }
  g.hold = true
  const out = run(g, 4)
  assert.ok(out.some((e) => e.type === 'patched' && e.top && e.amount > 0))
  assert.ok(out.some((e) => e.type === 'held'))
  assert.equal(g.fixed, 1)
})

test('the costliest leak builds the multiplier, any other ends it', () => {
  const g = quiet(leak(1, 600, 150, { kind: 2 }), leak(2, 800, 150), leak(3, 800, 240, { kind: 5 }))
  const patch = (id: number) => {
    const l = g.leaks.find((l) => l.id === id)!
    g.target = { x: l.x, y: l.y }
    g.hold = false
    run(g, 0.5)
    g.hold = true
    for (let i = 0; i < 400 && leaking(l); i++) run(g, STEP)
  }
  patch(1)
  assert.equal(g.combo, 1)
  g.leaks.push(leak(4, 600, 240, { kind: 2 }))
  patch(4)
  assert.equal(g.combo, 2)
  patch(3)
  assert.equal(g.combo, 1)
})

test('a leak left alone costs more and takes more hits', () => {
  const l = leak(1, 700, 150, { size: 0.05 })
  const g = quiet(l)
  const before = hitsFor(l)
  run(g, 8)
  assert.ok(hitsFor(l) > before && g.level < 1)
})

test('a shaky patch bursts open again unless it is hit', () => {
  const left = quiet(leak(1, 700, 150, { done: 0, shaky: true }))
  assert.ok(run(left, 3.5).some((e) => e.type === 'burst'))
  const hit = quiet(leak(1, 700, 150, { done: 0, shaky: true }))
  hit.target = { x: 700, y: 150 }
  hit.hold = true
  const out = run(hit, 3.5)
  assert.ok(out.some((e) => e.type === 'held') && !out.some((e) => e.type === 'burst'))
})

/** Someone playing: `think` seconds before each move; `wise` is how often they pick the costliest. */
function play(seed: number, think: number, wise: number) {
  const random = seeded(seed)
  const g = newGame()
  let at = 0
  let on = -1
  while (!g.over && g.time < 600 && think < 9) {
    const l = g.leaks.find((l) => l.id === on)
    if (!l || !(leaking(l) || l.shaky)) {
      g.hold = false
      if (on >= 0) at = g.time + think * (0.6 + random() * 0.8)
      on = -1
      if (g.time > at) {
        const open = g.leaks.filter((l) => leaking(l) || (l.shaky && l.done > 0.4))
        const top = random() < wise ? worst(g) : open[Math.floor(random() * open.length)]
        if (top) {
          on = top.id
          g.target = { x: top.x, y: top.y }
        }
      }
    } else g.hold = Math.hypot(g.x - l.x, g.y - l.y) < 40
    step(g, STEP, random)
  }
  while (!g.over && g.time < 600) step(g, STEP, random)
  return { time: g.time, wave: g.wave, saved: g.saved }
}
test('a game is long enough to enjoy and always ends', () => {
  const kinds = { idle: [99, 0], beginner: [0.75, 0.35], ok: [0.45, 0.7], good: [0.22, 1] }
  const said = Object.fromEntries(
    Object.entries(kinds).map(([name, [think, wise]]) => {
      const runs = Array.from({ length: 9 }, (_, i) => play(i + 1, think, wise))
      const mid = (key: 'time' | 'wave' | 'saved') =>
        Math.round(runs.map((r) => r[key]).sort((a, b) => a - b)[runs.length >> 1])
      return [name, { time: mid('time'), wave: mid('wave'), saved: mid('saved') }]
    })
  )
  const say = JSON.stringify(said)
  if (process.env.SAY) console.log(say)
  assert.ok(said.idle.time < 60, say)
  assert.ok(said.beginner.time > 60, say)
  assert.ok(said.good.saved > said.beginner.saved * 2 && said.good.time < 400, say)
})
