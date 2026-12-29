import assert from 'node:assert/strict'
import test from 'node:test'
import {
  deepest,
  KINDS,
  newGame,
  playOut,
  RIVER,
  step,
  timesFor,
  type Game,
  type Kind,
} from './about-game.ts'
import { seeded, STEP } from './game.ts'

const median = (list: number[]) => list.sort((a, b) => a - b)[list.length >> 1]
const seeds = Array.from({ length: 21 }, (_, i) => i + 3)

/** Looks `ahead` units along the line every `every` seconds, and steers for the best way through. */
function player(random: () => number, ahead: number, every: number, shaky: number) {
  let next = 0
  return (g: Game) => {
    if (g.time < next || g.going === 'rest') return
    next = g.time + every
    const up = g.going === 'up'
    let best = -Infinity
    for (let x = RIVER.x0 + 12; x < RIVER.x1; x += 16) {
      let good = -Math.abs(x - g.x) * 0.02
      for (const f of g.fish) {
        const gap = up ? g.d - f.d : f.d - g.d
        if (f.hooked || gap < -14 || gap > ahead) continue
        const near = Math.abs(f.x + f.vx * (gap / 130) - x) < KINDS[f.kind].r + 16
        if (!near) continue
        const weight = 1.2 - gap / ahead
        good += (f.kind === 'bill' ? -60 : up ? KINDS[f.kind].worth : -12) * weight
      }
      if (good > best) {
        best = good
        g.target = x + (random() - 0.5) * shaky
      }
    }
  }
}
const runs = (ahead: number, every: number, shaky: number) =>
  seeds.map((s) => playOut(seeded(s), player(seeded(s + 99), ahead, every, shaky)))

test('a beginner lasts over a minute, and playing well pays', () => {
  const beginner = runs(90, 0.45, 90)
  const good = runs(170, 0.15, 14)
  assert.ok(median(beginner.map((g) => g.time)) > 60)
  assert.ok(median(good.map((g) => g.saved)) > 3 * median(beginner.map((g) => g.saved)))
})

/** A game with one fish, just under the hook. */
function facing(kind: Kind) {
  const g = newGame(seeded(4))
  g.d = 200
  g.fish = [{ id: 1, kind, x: g.x, d: 215, vx: 0, hooked: 0 }]
  return g
}
const until = (g: Game, type: string) => {
  for (let t = 0; t < 30; t += STEP) {
    const e = step(g, STEP).find((e) => e.type === type)
    if (e) return e
  }
}

test('the first bite turns the reel, and only a landed catch pays', () => {
  const g = facing('waste')
  assert.ok(until(g, 'bite'))
  assert.equal(g.going, 'up')
  assert.equal(g.saved, 0)
  assert.ok(until(g, 'land'))
  assert.equal(g.saved, KINDS.waste.worth)
  assert.ok(until(g, 'cast'))
  assert.equal(g.cast, 2)
})

test('a surprise bill snaps the line and takes the catch', () => {
  const g = facing('bill')
  g.haul = 80
  assert.ok(until(g, 'snap'))
  assert.equal(g.lines, 2)
  assert.equal(g.saved, 0)
  assert.equal(g.haul, 0)
})

test('a longer catch pays more, and each cast goes deeper', () => {
  assert.deepEqual([1, 4, 8, 40].map(timesFor), [1, 2, 3, 5])
  assert.ok(deepest(2) > deepest(1))
  const g = newGame(seeded(4))
  g.fish = []
  assert.ok(until(g, 'turn'))
  assert.ok(g.d >= deepest(1))
})

test('reeling in turns it at once', () => {
  const g = newGame(seeded(4))
  g.fish = []
  g.d = 200
  g.reel = true
  assert.ok(step(g, STEP).some((e) => e.type === 'turn'))
})
