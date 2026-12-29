import assert from 'node:assert/strict'
import test from 'node:test'
import {
  brokenBy,
  newGame,
  PER_LEVEL,
  rulesAt,
  step,
  timeAt,
  type Game,
  type Happened,
} from './evaluations-game.ts'
import { seeded, STEP } from './game.ts'

/** Plays: takes `slow` seconds (more for more rules) to call each one, right `sure` of the time. */
function play(seed: number, slow: number, sure: number, most = 400) {
  const random = seeded(seed)
  const g = newGame(random)
  let shown = 0
  let at = 0
  let wait = 0
  while (!g.over && g.time < most) {
    if (g.answer.id !== shown) {
      shown = g.answer.id
      at = g.time + g.turn
      wait = slow * (0.7 + random() * 0.6) * (1 + (g.rules.length - 1) * 0.3)
    }
    if (sure && g.time - at > wait) {
      const right = brokenBy(g.answer, g.rules) ? -1 : 1
      g.call = random() < sure ? right : -right
    }
    step(g, STEP, random)
  }
  return g
}
const middle = (runs: Game[]) => runs.map((g) => g.time).sort((a, b) => a - b)[runs.length >> 1]
const runs = (slow: number, sure: number) =>
  Array.from({ length: 15 }, (_, i) => play(i + 1, slow, sure))

const settle = (g: Game, call: number) => {
  const out: Happened[] = []
  while (g.turn > 0) out.push(...step(g, STEP, seeded(3)))
  g.call = call
  out.push(...step(g, STEP, seeded(3)))
  return out
}

test('right calls pay, more in a streak; wrong ones cost quality and the streak', () => {
  const g = newGame(seeded(1))
  const right = () => (brokenBy(g.answer, g.rules) ? -1 : 1)
  for (let i = 0; i < 5; i++) settle(g, right())
  assert.equal(g.saved, 2 * 4 + 4)
  const [e] = settle(g, -right())
  assert.ok(e.type === 'called' && !e.right && e.amount === 0)
  assert.equal(g.streak, 0)
  assert.ok(g.quality < 100 && g.quality > 60)
})

test('an answer nobody calls in time counts against you, and a call is for one answer', () => {
  const g = newGame(seeded(2))
  g.left = 0.001
  const [e] = step(g, STEP, seeded(2))
  assert.ok(e.type === 'called' && e.call === 0 && !e.right)
  g.call = 1
  step(g, STEP)
  assert.equal(g.call, 0)
  assert.equal(g.answer.id, 2)
})

test('the rules change each level, are never the same twice, and half the answers break one', () => {
  const g = newGame(seeded(4))
  const random = seeded(9)
  let broke = 0
  let last = g.rules
  for (let level = 2; level < 16; level++) {
    for (let i = 0; i < PER_LEVEL; i++) {
      const bad = brokenBy(g.answer, g.rules)
      if (bad) broke++
      while (g.turn > 0) step(g, STEP, random)
      g.call = bad ? -1 : 1
      step(g, STEP, random)
    }
    assert.equal(g.level, level)
    assert.notEqual(g.rules.join(), last.join())
    last = g.rules
  }
  assert.ok(broke > 35 && broke < 65, `${broke}`)
  assert.equal(rulesAt(12, []).length, 3)
  assert.ok(timeAt(1, 1) > timeAt(8, 1) && timeAt(30, 3) > 1)
})

test('left alone it ends soon; a beginner lasts over a minute, a good player longer', (t) => {
  const idle = middle(runs(99, 0))
  const beginner = runs(1.5, 0.86)
  const good = runs(0.75, 0.96)
  const saved = (all: Game[]) => all.map((g) => g.saved).sort((a, b) => a - b)[7]
  t.diagnostic(`idle ${idle | 0}, beginner ${middle(beginner) | 0} $${saved(beginner)}`)
  t.diagnostic(`good ${middle(good) | 0} $${saved(good)} level ${good[7].level}`)
  assert.ok(idle < 45)
  assert.ok(middle(beginner) > 60)
  assert.ok(middle(good) > middle(beginner))
  assert.ok(middle(good) < 390)
})
