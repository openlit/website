import assert from 'node:assert/strict'
import test from 'node:test'
import { seeded, STEP } from './game.ts'
import {
  BELT,
  CELL,
  cellsAt,
  COLS,
  CRATE,
  fits,
  fullWith,
  grab,
  newGame,
  placeFor,
  ROWS,
  step,
  type Game,
  type Piece,
} from './datasets-game.ts'

const piece = (broken = false): Piece => ({
  ...{ id: 99, cells: [[0, 0], [1, 0]], w: 2, h: 1, paint: 1, broken, x: 700 }, // prettier-ignore
})

/** Lets go of an example over a cell. */
function letGo(g: Game, p: Piece, col: number, row: number) {
  const x = CRATE.x + (col + p.w / 2) * CELL
  g.held = { piece: p, x, y: CRATE.y + (row + p.h / 2) * CELL }
  g.drop = true
  return step(g, STEP, seeded(3))
}

test('a full row is packed: it pays and leaves', () => {
  const g = newGame(seeded(1))
  for (let c = 0; c < COLS - 2; c++) g.crate[c] = 0
  const out = letGo(g, piece(), COLS - 2, 0)
  assert.ok(out.some((e) => e.type === 'lines' && e.n === 1 && e.amount === 20))
  assert.ok(g.crate.every((c) => c < 0))
  assert.equal(g.lines, 1)
})

test('it slips into the nearest gap, and goes back on the belt from anywhere else', () => {
  const g = newGame(seeded(1))
  g.crate[0] = 0
  letGo(g, piece(), 0, 0)
  assert.equal(g.crate.filter((c) => c === 1).length, 2)
  g.held = { piece: piece(), x: 520, y: 260 }
  g.drop = true
  assert.ok(step(g, STEP, seeded(3)).some((e) => e.type === 'back'))
  assert.ok(g.belt.some((p) => p.id === 99))
})

test('a broken one packed costs a life; left on the belt it pays', () => {
  const g = newGame(seeded(1))
  letGo(g, piece(true), 2, 2)
  assert.equal(g.lives, 2)
  assert.ok(g.crate.every((c) => c < 0))
  g.belt = [{ ...piece(true), x: BELT.x1 - 0.1 }]
  assert.ok(step(g, STEP, seeded(1)).some((e) => e.type === 'binned'))
  assert.equal(g.lives, 2)
  g.belt = [{ ...piece(), x: BELT.x1 - 0.1 }]
  step(g, STEP, seeded(1))
  assert.equal(g.lives, 1)
})

test('picks up the nearest on the belt, never from the crate', () => {
  const g = newGame(seeded(1))
  g.belt = [piece(), { ...piece(), id: 98, x: 760 }]
  assert.ok(!grab(g, 700, 200))
  assert.ok(grab(g, 750, 50))
  assert.equal(g.held?.piece.id, 98)
  assert.ok(placeFor(g) === null || g.held)
})

/** Someone playing: a move every so often; `skill` is how often the place is thought about. */
function play(seed: number, every: number, skill: number, fooled: number) {
  const random = seeded(seed)
  const g = newGame(random)
  let at = 2
  const seen = new Set<number>()
  const wanted = new Set<number>()
  while (!g.over && g.time < 600) {
    if (g.time > at) {
      at = g.time + every * (0.7 + random() * 0.6)
      for (const p of g.belt)
        if (!seen.has(p.id)) {
          seen.add(p.id)
          if (!p.broken || random() < fooled) wanted.add(p.id)
        }
      let best: { p: Piece; col: number; row: number; good: number } | null = null
      for (const p of g.belt) {
        if (!wanted.has(p.id)) continue
        for (let row = 0; row < ROWS; row++)
          for (let col = 0; col < COLS; col++) {
            if (!fits(g.crate, p, col, row)) continue
            const cells = cellsAt(p, col, row)
            let good = random() * 3 + (p.x - BELT.x0) / 60
            if (random() < skill) {
              good += fullWith(g.crate, cells).length * 14
              for (const i of cells)
                for (const [dc, dr] of [
                  [1, 0],
                  [-1, 0],
                  [0, 1],
                  [0, -1],
                ]) {
                  // prettier-ignore
                  const [c, r] = [(i % COLS) + dc, Math.floor(i / COLS) + dr]
                  if (c < 0 || r < 0 || c >= COLS || r >= ROWS || g.crate[r * COLS + c] >= 0) good++
                }
            }
            if (!best || good > best.good) best = { p, col, row, good }
          }
      }
      if (best) {
        const { p, col, row } = best
        g.belt = g.belt.filter((x) => x !== p)
        letGo(g, p, col, row)
        continue
      }
    }
    step(g, STEP, random)
  }
  return g
}

test('nobody lasts by watching, a beginner gets a good go, and skill pays', () => {
  const games = (every: number, skill: number, fooled: number) =>
    Array.from({ length: 12 }, (_, i) => play(i + 1, every, skill, fooled))
  const mid = (of: number[]) => of.sort((a, b) => a - b)[of.length >> 1]
  const idle = games(999, 0, 0)
  const beginner = games(2.6, 0.45, 0.12)
  const good = games(1.6, 0.95, 0.01)
  const line = [idle, beginner, good].map((of) => [
    ...[mid(of.map((g) => Math.round(g.time))), mid(of.map((g) => g.version))],
    mid(of.map((g) => g.saved)),
  ])
  assert.ok(line[0][0] < 40)
  assert.ok(line[1][0] > 60)
  assert.ok(line[2][2] > line[1][2] * 2)
})
