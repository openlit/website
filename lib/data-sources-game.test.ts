import assert from 'node:assert/strict'
import test from 'node:test'
import { seeded, STEP } from './game.ts'
import {
  COLS,
  newGame,
  step,
  through,
  trace,
  turnTile,
  type Game,
  type Happened,
} from './data-sources-game.ts'

/** Turns every pipe of a reading's plan the way it should be. */
function solve(g: Game) {
  for (const { i, from, to } of g.readings[0].plan)
    for (let k = 0; k < 4 && through(g.tiles[i], from) !== to; k++) g.tiles[i].turn++
}

function run(g: Game, seconds: number) {
  const out: Happened[] = []
  const random = seeded(4)
  for (let t = 0; t < seconds; t += STEP) out.push(...step(g, STEP, random))
  return out
}

test('pipes lead through by the sides they join', () => {
  const tile = { signal: -1, at: 0 }
  assert.equal(through({ ...tile, kind: 'straight', turn: 1 }, 3), 1)
  assert.equal(through({ ...tile, kind: 'straight', turn: 0 }, 3), -1)
  assert.equal(through({ ...tile, kind: 'bend', turn: 2 }, 3), 2)
  assert.equal(through({ ...tile, kind: 'bend', turn: 0 }, 3), -1)
  assert.equal(through({ ...tile, kind: 'cross', turn: 0 }, 0), 2)
})

test('there is always a way to the tower, and joining it up pays at once', () => {
  for (let seed = 1; seed < 40; seed++) {
    const g = newGame(seeded(seed))
    solve(g)
    assert.ok(trace(g, g.readings[0]).joined)
    const out = run(g, 1.4)
    assert.ok(out.some((e) => e.type === 'joined') && out.some((e) => e.type === 'read'))
    assert.ok(g.saved > 20 && g.lives === 3)
  }
})

test('left alone it sets off, and spills where the pipes break', () => {
  const g = newGame(seeded(2))
  g.tiles[g.readings[0].store * COLS] = { kind: 'straight', turn: 0, signal: -1, at: 0 }
  g.readings[0].wait = 0.1
  assert.ok(run(g, 0.4).some((e) => e.type === 'spilled'))
  assert.equal(g.lives, 2)
})

test('a pipe a reading has been through stays as it is', () => {
  const g = newGame(seeded(3))
  const [r] = g.readings
  const free = g.tiles.findIndex((t, i) => t.kind === 'bend' && !r.plan.some((l) => l.i === i))
  assert.ok(turnTile(g, free))
  solve(g)
  step(g, STEP, seeded(1))
  assert.ok(!turnTile(g, r.plan[2].i))
})

/** Someone playing: a turn every so often on the plan's first wrong pipe; `slips` turns another. */
function play(seed: number, every: number, slips: number) {
  const random = seeded(seed)
  const g = newGame(random)
  let at = 2
  while (!g.over && g.time < 600) {
    if (g.time > at) {
      at = g.time + every * (0.7 + random() * 0.6)
      const [r] = [...g.readings].filter((r) => !r.joined).sort((a, b) => a.wait - b.wait)
      const wrong = r?.plan.find((l) => through(g.tiles[l.i], l.from) !== l.to)
      if (wrong) turnTile(g, random() < slips ? Math.floor(random() * g.tiles.length) : wrong.i)
    }
    step(g, STEP, random)
  }
  return g
}

test('nobody lasts by watching, a beginner gets a good go, and skill pays', () => {
  const games = (every: number, slips: number) =>
    Array.from({ length: 12 }, (_, i) => play(i + 1, every, slips))
  const mid = (of: number[]) => of.sort((a, b) => a - b)[of.length >> 1]
  const [idle, beginner, good] = [games(9999, 0), games(1.15, 0.25), games(0.42, 0.04)].map(
    (of) => ({ time: mid(of.map((g) => g.time)), saved: mid(of.map((g) => g.saved)) })
  )
  assert.ok(idle.time < 75)
  assert.ok(beginner.time > 60)
  assert.ok(good.saved > beginner.saved * 2)
})
