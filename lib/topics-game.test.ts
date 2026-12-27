import assert from 'node:assert/strict'
import test from 'node:test'
import { seeded, STEP } from './game.ts'
import {
  HOT_CUTS,
  MISSES,
  newGame,
  step,
  type Flyer,
  type Game,
  type Happened,
  type Kind,
} from './topics-game.ts'

const run = (g: Game, seconds: number) => {
  const seen: Happened[] = []
  for (let t = 0; t < seconds; t += STEP) seen.push(...step(g, STEP, seeded(1)))
  return seen
}
let id = 100
const still = (x: number, topic: number, kind: Kind = 'ask'): Flyer => ({
  ...{ id: id++, kind, topic, x, y: 100, vx: 0, vy: -1, g: 0, turn: 0, spin: 0 },
  ...{ wait: 0, cuts: 0, rest: 0 },
})
const quiet = (...air: Flyer[]) => Object.assign(newGame(), { next: 99, air })
const slash = (g: Game, x0: number, x1: number) => {
  g.blade = { x: x0, y: 100 }
  g.path.push({ x: x1, y: 100 })
  return step(g, STEP)
}

test('one slash through three of a topic finds it, and wins back a miss', () => {
  const g = quiet(still(600, 1), still(700, 1), still(800, 1))
  g.left = 5
  assert.equal(slash(g, 500, 900).length, 3)
  const found = run(g, 1).find((e) => e.type === 'found')
  assert.equal(found?.n, 3)
  assert.equal(g.saved, 5 + 10 + 15 + 30)
  assert.equal(g.left, 6)
})

test('another topic starts a new group, in the order the blade meets them', () => {
  const g = quiet(still(800, 2), still(600, 1), still(700, 1))
  const cuts = slash(g, 500, 900).filter((e) => e.type === 'cut')
  assert.deepEqual(
    cuts.map((e) => [e.it.topic, e.n]),
    [
      [1, 1],
      [1, 2],
      [2, 1],
    ]
  )
  assert.equal(run(g, 1).filter((e) => e.type === 'found').length, 0)
})

test('spam costs two misses, and a blade at rest cuts nothing', () => {
  const g = quiet(still(600, 0, 'spam'))
  g.blade = { x: 600, y: 100 }
  g.path.push({ x: 600, y: 100 })
  assert.equal(step(g, STEP).length, 0)
  slash(g, 500, 700)
  assert.equal(g.left, MISSES - 2)
})

test('a hot topic takes cut after cut, then bursts', () => {
  const g = quiet(still(700, 0, 'hot'))
  for (let i = 0; i < HOT_CUTS; i++) {
    slash(g, i % 2 ? 800 : 600, i % 2 ? 600 : 800)
    run(g, 0.08)
  }
  assert.equal(g.air.length, 0)
  assert.equal(g.saved, (HOT_CUTS - 1) * 10 + 100)
})

test('the arrow keys cut too', () => {
  const g = quiet(still(700, 0))
  g.blade = { x: 600, y: 100 }
  g.keys = { x: 1, y: 0 }
  assert.equal(run(g, 0.4).filter((e) => e.type === 'cut').length, 1)
})

/** Every `every` seconds, swipes on to the next question it notices; `sure` of the time it minds the spam. */
function play(seed: number, every: number, notice: number, sure: number) {
  const random = seeded(seed)
  const g = newGame()
  let wait = 0
  while (!g.over && g.time < 600) {
    wait -= STEP
    if (every && wait <= 0) {
      wait = every
      const at = g.blade ?? { x: 800, y: 160 }
      const spam = g.air.filter((o) => o.kind === 'spam')
      const safe = (o: Flyer) => spam.every((s) => Math.hypot(s.x - o.x, s.y - o.y) > 70)
      const minds = random() < sure
      const next = g.air
        .filter((o) => o.wait <= 0 && o.y < 250 && (minds ? o.kind !== 'spam' && safe(o) : true))
        .sort(
          (a, b) =>
            +(b.topic === g.group?.topic) - +(a.topic === g.group?.topic) ||
            Math.hypot(a.x - at.x, a.y - at.y) - Math.hypot(b.x - at.x, b.y - at.y)
        )[0]
      if (next && random() < notice) {
        g.blade = { x: next.x - 30, y: next.y }
        g.path.push({ x: next.x + 30, y: next.y })
      }
    }
    step(g, STEP, random)
  }
  return g
}

test('a beginner lasts over a minute, and skill pays', () => {
  const middle = (every: number, notice: number, sure: number) =>
    Array.from({ length: 15 }, (_, i) => play(i + 1, every, notice, sure)).sort(
      (a, b) => a.time - b.time
    )[7]
  const idle = middle(0, 0, 0)
  const beginner = middle(0.34, 0.75, 0.75)
  const good = middle(0.2, 0.95, 0.97)
  for (const [k, g] of Object.entries({ idle, beginner, good }))
    console.log(k, Math.round(g.time), '$' + g.saved, 'level', g.level)
  assert.ok(idle.time < 45)
  assert.ok(beginner.time > 60)
  assert.ok(good.saved > beginner.saved * 1.5)
})
