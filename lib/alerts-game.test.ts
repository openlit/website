import assert from 'node:assert/strict'
import test from 'node:test'
import { seeded, STEP } from './game.ts'
import { HEIGHT, LIVES, newGame, step, type Column, type Game } from './alerts-game.ts'

const quiet = (column: Partial<Column>) => {
  const g = Object.assign(newGame(), { next: 99, at: 0, saved: 1 })
  Object.assign(g.columns[0], { to: HEIGHT.top, speed: 60 }, column)
  return g
}
const hit = (g: Game) => {
  g.hit = true
  return step(g)[0]
}
const run = (g: Game, seconds: number) => {
  const random = seeded(3)
  return Array.from({ length: seconds / STEP }, () => step(g, STEP, random)).flat()
}

test('a spike over the line is caught, and sooner saves more', () => {
  const soon = quiet({ state: 'spike', h: HEIGHT.line + 2 })
  const late = quiet({ state: 'spike', h: HEIGHT.top - 5 })
  assert.equal(hit(soon).type, 'hit')
  assert.equal(hit(late).type, 'hit')
  assert.ok(soon.saved > late.saved)
  assert.equal(soon.lives, LIVES)
})

test('a hit under the line is a false alarm, a hit on a resting one is nothing', () => {
  const g = quiet({ state: 'spike', h: 70 })
  assert.equal(hit(g).type, 'false')
  assert.equal(g.lives, LIVES - 1)
  const rest = quiet({})
  assert.equal(hit(rest).type, 'whiff')
  assert.equal(rest.lives, LIVES)
})

test('a spike left alone crosses the line, then costs a life at the top', () => {
  const g = quiet({ state: 'spike', h: 90 })
  assert.deepEqual(
    run(g, 2).map((e) => e.type),
    ['over', 'missed']
  )
  assert.equal(g.lives, LIVES - 1)
})

test('one that only comes close goes back by itself', () => {
  const g = quiet({ state: 'close', h: 60, to: 90 })
  assert.equal(run(g, 2).length, 0)
  assert.equal(g.columns[0].state, 'rest')
})

test('a hard hat takes two hits', () => {
  const g = quiet({ state: 'spike', h: 150, hat: true })
  assert.equal(hit(g).type, 'hat')
  assert.equal(hit(g).type, 'hit')
})

test('a rush pays and never hurts, and the next wave gives a life back', () => {
  const g = Object.assign(newGame(), { left: 0.01, lives: 2 })
  const seen = run(g, 4.6)
  assert.equal(seen[0].type, 'rush')
  assert.equal(seen.at(-1)?.type, 'wave')
  assert.equal(g.lives, 3)
})

/** Hits what's red `late` seconds after seeing it, one each `every`; `slips` of its looks jump the gun. */
function play(seed: number, late: number, every: number, slips: number) {
  const random = seeded(seed)
  const g = newGame()
  const seen = g.columns.map(() => 0)
  let wait = 0
  while (!g.over && g.time < 600) {
    wait -= STEP
    g.columns.forEach((c, i) => {
      const on = c.state === 'gold' || (c.state === 'spike' && c.h >= HEIGHT.line)
      seen[i] = on ? seen[i] + STEP : 0
    })
    if (every && wait <= 0) {
      const at = seen.indexOf(Math.max(...seen))
      const early = g.columns.findIndex((c) => c.h > HEIGHT.line - 25 && c.h < HEIGHT.line - 8)
      if (seen[at] > late) Object.assign(g, { at, hit: true })
      else if (early >= 0 && random() < slips) Object.assign(g, { at: early, hit: true })
      if (g.hit) wait = every
    }
    step(g, STEP, random)
  }
  return g
}

test('a game is long enough to enjoy, always ends, and skill pays', () => {
  const middle = (late: number, every: number, slips: number) =>
    Array.from({ length: 15 }, (_, i) => play(i + 1, late, every, slips)).sort(
      (a, b) => a.time - b.time
    )[7]
  const idle = middle(9, 0, 0)
  const beginner = middle(0.5, 0.5, 0.006)
  const good = middle(0.28, 0.3, 0.0005)
  const said = Object.entries({ idle, beginner, good })
    .map(([k, g]) => `${k} ${Math.round(g.time)}s $${g.saved} wave ${g.wave}`)
    .join(', ')
  if (process.env.SAY) console.log(said)
  assert.ok(idle.time < 45, said)
  assert.ok(beginner.time > 60, said)
  assert.ok(good.time < 590 && good.saved > beginner.saved * 1.5, said)
})
