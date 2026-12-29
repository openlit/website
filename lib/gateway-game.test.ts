import assert from 'node:assert/strict'
import { test } from 'node:test'
import {
  BUDGET,
  fire,
  FLOOR,
  HUGE,
  KINDS,
  multiplier,
  newGame,
  steer,
  step,
  STEP,
  type Block,
  type Game,
  type Happened,
  type Power,
} from './gateway-game.ts'

const ARENA = { left: 300, right: 1300, top: -30 }
const never = () => 0.99

/** A repeatable random, so a failing run can be run again. */
function seeded(seed: number) {
  let s = seed
  return () => {
    s = (s * 16807) % 2147483647
    return s / 2147483647
  }
}

/** An empty sky: nothing comes by itself. */
function quiet(): Game {
  const g = newGame(800)
  g.started = true
  g.nextBlock = g.nextHuge = g.nextOutage = 1e9
  return g
}
const block = (kind: number, x = 800, y = 50): Block => ({
  x,
  y,
  kind,
  hits: KINDS[kind].hits,
  cheap: null,
  since: 1,
  provider: KINDS[kind].provider,
})
function run(g: Game, seconds: number, random = never) {
  const all: Happened[] = []
  for (let t = 0; t < seconds; t += STEP) all.push(...step(g, STEP, ARENA, random))
  return all
}
const give = (g: Game, power: Power) => g.drops.push({ x: g.x, y: 215, power })

test('nothing falls until the first move or shot', () => {
  const g = newGame(800)
  run(g, 5)
  assert.equal(g.blocks.length, 0)
  steer(g, 1)
  steer(g, 0)
  run(g, 1)
  assert.ok(g.blocks.length > 0)
})

test('a tap shorter than a frame still shoots, once', () => {
  const g = quiet()
  fire(g)
  g.firing = false
  // Long enough for a second, not for the first to leave the sky.
  run(g, 0.25)
  assert.equal(g.shots.length, 1)
})

test('a hit saves the difference, and the cheap call lands free of overspend', () => {
  const g = quiet()
  g.blocks.push(block(0))
  g.firing = true
  run(g, 5)
  assert.ok(Math.abs(g.saved - KINDS[0].cost * KINDS[0].cut) < 1e-9)
  assert.equal(g.overspent, 0)
  assert.equal(g.tokens, KINDS[0].tokens)
  assert.equal(g.blocks.length, 0)
})

test('a call that lands at full price is overspend and ends the streak', () => {
  const g = quiet()
  g.streak = 12
  assert.equal(multiplier(g), 3)
  g.blocks.push(block(0))
  run(g, 6)
  assert.equal(g.overspent, KINDS[0].cost)
  assert.equal(multiplier(g), 1)
  assert.equal(g.saved, 0)
})

test('the game ends once the budget is gone, and then nothing moves', () => {
  const g = quiet()
  g.overspent = BUDGET - 1
  g.blocks.push(block(0))
  run(g, 6)
  assert.equal(g.over, true)
  assert.deepEqual(step(g, STEP, ARENA), [])
})

test('the multiplier stops at four', () => {
  const g = quiet()
  g.streak = 500
  assert.equal(multiplier(g), 4)
})

test('cache frees every copy of the call asked most, and only those', () => {
  const g = quiet()
  g.blocks.push(block(1, 400), block(0, 600), block(0, 900))
  give(g, 'cache')
  run(g, STEP)
  assert.deepEqual(
    g.blocks.map((b) => b.cheap),
    [null, 'free', 'free']
  )
  assert.equal(g.saved, KINDS[0].cost * 2)
})

test('cache with an empty sky does nothing', () => {
  const g = quiet()
  give(g, 'cache')
  run(g, STEP)
  assert.equal(g.saved, 0)
})

test('an outage speeds up that provider, and fallback ends it', () => {
  const g = quiet()
  g.outage = { provider: KINDS[0].provider, left: 10 }
  g.blocks.push(block(0, 400), block(1, 1200))
  run(g, 0.5)
  assert.ok(g.blocks[0].y > g.blocks[1].y)
  give(g, 'fallback')
  const got = run(g, STEP)
  assert.equal(g.outage, null)
  assert.ok(got.some((e) => e.type === 'up'))
  assert.notEqual(g.blocks[0].provider, KINDS[0].provider)
})

test('the first hit in an outage drops its fallback', () => {
  const g = quiet()
  g.nextOutage = 0
  run(g, STEP)
  assert.ok(g.outage)
  g.blocks.push(block(0))
  g.firing = true
  run(g, 0.5)
  assert.equal(g.drops[0]?.power, 'fallback')
})

test('the budget cap stops the next misses', () => {
  const g = quiet()
  give(g, 'cap')
  run(g, STEP)
  g.blocks.push(block(0, 400, FLOOR - 45))
  const got = run(g, 1)
  assert.equal(g.overspent, 0)
  assert.equal(g.shields, 2)
  assert.ok(got.some((e) => e.type === 'blocked'))
})

test('smart routing fires three at once', () => {
  const g = quiet()
  give(g, 'routing')
  run(g, STEP)
  g.firing = true
  run(g, STEP)
  assert.equal(g.shots.length, 3)
})

test('a huge prompt takes many hits and pays the most', () => {
  const g = quiet()
  g.blocks.push(block(HUGE, 800, 20))
  g.firing = true
  run(g, 1)
  assert.equal(g.saved, 0)
  run(g, 5)
  assert.equal(g.saved, KINDS[HUGE].cost * KINDS[HUGE].cut)
})

test('the player stays in the arena', () => {
  const g = quiet()
  g.dir = -1
  run(g, 3)
  assert.equal(g.x, ARENA.left + 46)
  g.target = 5000
  run(g, 3)
  assert.equal(g.x, ARENA.right - 46)
})

/** Plays by aiming at the lowest call still at full price. */
function play(seed: number, arena: typeof ARENA, aim: boolean) {
  const g = newGame(800)
  const random = seeded(seed)
  g.started = true
  g.firing = aim
  while (!g.over && g.time < 600) {
    if (aim) {
      const low = g.blocks.filter((b) => !b.cheap).sort((a, b) => b.y - a.y)[0]
      g.target = low?.x ?? null
    }
    step(g, STEP, arena, random)
  }
  return g
}

test('playing well lasts over a minute, doing nothing does not, and every game ends', () => {
  for (const arena of [ARENA, { left: 440, right: 1160, top: -100 }]) {
    for (const seed of [1, 7, 42, 99]) {
      const good = play(seed, arena, true)
      const idle = play(seed, arena, false)
      assert.ok(good.time > 60, `lasted ${good.time}`)
      assert.ok(good.over, 'gets hard enough to end')
      assert.ok(idle.time < 45 && idle.saved === 0, `idle lasted ${idle.time}`)
    }
  }
})
