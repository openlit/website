import assert from 'node:assert/strict'
import { test } from 'node:test'
import { newGame, press, release, step, STEP, type Game, type Technique } from './river-game.ts'

const PLAYER = 300
const RIGHT = 1400

/** A repeatable random, so a failing run can be run again. */
function seeded(seed: number) {
  let s = seed
  return () => {
    s = (s * 16807) % 2147483647
    return s / 2147483647
  }
}

/** A quiet river: nothing to jump, one technique at the otter's feet. */
function withTechnique(sort: Technique['sort']): Game {
  const g = newGame()
  g.next = 1e9
  g.techniques.push({ x: PLAYER, y: 44, sort, kind: 0, taken: false })
  return g
}

test('tokens rise by themselves, and faster after a measuring technique', () => {
  const plain = newGame()
  plain.next = 1e9
  const measured = withTechnique('measure')
  for (let t = 0; t < 1; t += STEP) {
    step(plain, STEP, PLAYER, RIGHT)
    step(measured, STEP, PLAYER, RIGHT)
  }
  assert.ok(plain.tokens > 0)
  assert.equal(measured.collected, 1)
  assert.ok(measured.tokens > plain.tokens * 1.9)
})

test('an optimizing technique makes the next call harmless', () => {
  const g = withTechnique('optimize')
  g.calls.push({ x: PLAYER + 200, w: 104, h: 34, kind: 0, bot: false, cheap: false, cut: 0 })
  for (let t = 0; t < 2; t += STEP) step(g, STEP, PLAYER, RIGHT)
  assert.equal(g.over, false)
})

test('an expensive call that is not jumped ends the game', () => {
  const g = newGame()
  g.next = 1e9
  g.calls.push({ x: PLAYER + 200, w: 104, h: 34, kind: 0, bot: false, cheap: false, cut: 0 })
  for (let t = 0; t < 2; t += STEP) step(g, STEP, PLAYER, RIGHT)
  assert.equal(g.over, true)
})

test('a well-timed player can always get through, up to top speed', () => {
  for (let seed = 1; seed <= 20; seed++) {
    const g = newGame()
    const random = seeded(seed)
    for (let t = 0; t < 120; t += STEP) {
      const ahead = g.calls.find((c) => !c.cheap && c.x + c.w > PLAYER - 23)
      // Jump so the call's middle passes under the middle of the jump.
      if (ahead && g.up === 0 && (ahead.x + ahead.w / 2 - PLAYER) / g.speed <= 0.34) {
        press(g)
        release(g)
      }
      step(g, STEP, PLAYER, RIGHT, random)
      assert.equal(g.over, false, `seed ${seed} at ${t.toFixed(1)}s, speed ${g.speed.toFixed(0)}`)
    }
    assert.ok(g.collected > 0)
  }
})

test('a quick tap is the whole boost, and holding on glides down', () => {
  const run = (hold: boolean) => {
    const g = newGame()
    g.next = 1e9
    press(g)
    let top = 0
    let air = 0
    for (let t = 0; t < 3; t += STEP) {
      step(g, STEP, PLAYER, RIGHT)
      if (!hold) release(g)
      if (g.up > 0) air += STEP
      top = Math.max(top, g.up)
    }
    return { top, air }
  }
  assert.ok(run(false).top > 190)
  assert.ok(run(true).air > run(false).air * 1.5)
})

test('the first thing to come is a technique, collected without a press', () => {
  const g = newGame()
  for (let t = 0; t < 10 && !g.collected && !g.over; t += STEP) step(g, STEP, PLAYER, RIGHT)
  assert.equal(g.collected, 1)
  assert.equal(g.rate, 2)
})

test('an optimized call counts its clock only once in full view, and a coin over a call skips that call', () => {
  const g = newGame()
  g.next = 1e9
  const call = (x: number) => ({ x, w: 50, h: 65, kind: 0, bot: true, cheap: false, cut: 0 })
  const under = call(PLAYER + 25)
  const later = call(RIGHT - 20)
  g.calls.push(under, later)
  g.up = 180
  g.techniques.push({ x: PLAYER + 50, y: 215, sort: 'optimize', kind: 0, taken: false })
  step(g, STEP, PLAYER, RIGHT)
  assert.deepEqual([under.cheap, later.cheap, later.cut], [false, true, 0])
  g.calls.shift()
  for (let t = 0; t < 0.5; t += STEP) step(g, STEP, PLAYER, RIGHT)
  assert.ok(later.cut > 0.2)
})
