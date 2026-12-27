import assert from 'node:assert/strict'
import test from 'node:test'
import {
  LOST,
  newGame,
  PER_LEVEL,
  roadY,
  step,
  stretchAt,
  type Game,
  type Happened,
} from './experiments-game.ts'
import { seeded, STEP } from './game.ts'

/** Changes to the right model `late` seconds after the road does (before it, if negative), give or take. */
function play(seed: number, late: number, spread: number, sure: number, most = 400) {
  const random = seeded(seed)
  const g = newGame(random)
  const out: Happened[] = []
  let seen: number | null = null
  let at = 0
  let want = 0
  while (!g.over && g.time < most) {
    const next = stretchAt(g.road, g.x + g.speed * 0.5)
    if (next.at !== seen) {
      seen = next.at
      at = g.time + 0.5 + late + (random() - 0.5) * spread
      want = random() < sure ? next.kind : (next.kind + 1) % 3
    }
    if (sure && g.time > at) {
      g.ask = want
      // Wrong: puts it right a while later.
      if (want !== next.kind) {
        want = next.kind
        at = g.time + 0.9
      } else at = Infinity
    }
    out.push(...step(g, STEP, random))
  }
  return { g, out }
}
const middle = (n: number[]) => n.sort((a, b) => a - b)[n.length >> 1]
const runs = (late: number, spread: number, sure: number) =>
  Array.from({ length: 11 }, (_, i) => play(i + 1, late, spread, sure).g)

const go = (g: Game, seconds: number) => {
  const out: Happened[] = []
  for (let t = 0; t < seconds && !g.over; t += STEP) out.push(...step(g, STEP, seeded(3)))
  return out
}

test('the right model is fastest, a small one is slow, a big one is slow and burns money', () => {
  const speed = (size: number, kind: number) => {
    const g = newGame(seeded(1))
    g.road = [{ at: -900, len: 9000, y: 0, kind, grey: false, gate: false }]
    Object.assign(g, { size, saved: 50 })
    const out = go(g, 2)
    return [g.speed, out.filter((e) => e.type === 'burn').length]
  }
  assert.ok(speed(1, 1)[0] > speed(2, 1)[0] && speed(2, 1)[0] > speed(0, 1)[0])
  assert.equal(speed(1, 1)[1], 0)
  assert.equal(speed(0, 2)[1], 0)
  assert.ok(speed(2, 0)[1] > 3)
})

test('changing on the line pays and boosts; early or late does not', () => {
  const at = (late: number) => {
    const { out } = play(4, late, 0, 1, 13)
    return out.filter((e) => e.type === 'perfect').length
  }
  assert.ok(at(0) >= 3)
  assert.equal(at(0.45), 0)
  assert.equal(at(-0.45), 0)
})

test('the road joins up, changes every time, and has a gate every few', () => {
  const { g, out } = play(2, 0, 0.1, 1, 60)
  for (let i = 1; i < g.road.length; i++) {
    const [a, b] = [g.road[i - 1], g.road[i]]
    assert.ok(Math.abs(a.at + a.len - b.at) < 1e-6 && Math.abs(roadY(a, b.at) - roadY(b, b.at)) < 1)
    assert.notEqual(a.kind, b.kind)
  }
  const gates = out.filter((e) => e.type === 'gate')
  assert.ok(gates.length >= 3 && gates.every((e) => e.type === 'gate' && e.pass))
  assert.equal(g.level, gates.length + 1)
  assert.ok(PER_LEVEL > 3)
})

test('left alone it ends soon; a beginner lasts over a minute, a good player longer', (t) => {
  const idle = runs(0, 0, 0)
  const beginner = runs(0.45, 0.5, 0.85)
  const good = runs(0.05, 0.3, 0.98)
  const say = (all: Game[]) =>
    `${middle(all.map((g) => g.time)) | 0}s $${middle(all.map((g) => g.saved))}`
  t.diagnostic(`idle ${say(idle)}, beginner ${say(beginner)}, good ${say(good)}`)
  const time = (all: Game[]) => middle(all.map((g) => g.time))
  assert.ok(idle.every((g) => g.rival - g.x > LOST))
  assert.ok(time(idle) < 45 && time(beginner) > 60)
  assert.ok(time(good) > time(beginner) && time(good) < 390)
})
