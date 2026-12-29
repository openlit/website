import assert from 'node:assert/strict'
import { test } from 'node:test'
import {
  ARMOUR_FROM,
  FLY_FROM,
  FLY_Y,
  ballAt,
  BUG_R,
  EAT_FOR,
  GROUND_Y,
  HIT,
  newGame,
  PANELS,
  RAIL,
  STEP,
  step,
  TOWER,
  type Bug,
  type Game,
  type Happened,
} from './wreck-game.ts'

/** A repeatable random, so a failing run can be run again. */
function seeded(seed: number) {
  let s = seed
  return () => {
    s = (s * 16807) % 2147483647
    return s / 2147483647
  }
}
const run = (g: Game, seconds: number, each?: () => void) => {
  const out: Happened[] = []
  for (let i = 0; i < seconds / STEP && !g.over; i++) {
    out.push(...step(g, STEP, 360, seeded(5)))
    each?.()
  }
  return out
}
/** A game with no bugs of its own on the way. */
function quiet(bugs: Bug[] = []) {
  const g = newGame()
  g.wait = 1e9
  g.bugs = bugs
  return g
}
const bug = (x: number): Bug => ({
  x,
  y: GROUND_Y - BUG_R,
  vx: 0,
  vy: 0,
  dir: x < TOWER.x ? 1 : -1,
  state: 'walk',
  armour: false,
  wings: false,
  dazed: 0,
  ate: 0,
  turn: 0,
  spin: 60,
})

test('the ball hangs back when the trolley sets off, then swings through', () => {
  const g = quiet()
  g.target = RAIL.to
  run(g, 0.12)
  assert.ok(g.angle < -0.1)
  let far = 0
  run(g, 1.5, () => (far = Math.max(far, g.angle)))
  assert.ok(far > 0.5)
})

test('left alone the swing dies down', () => {
  const g = quiet()
  g.angle = 1
  let late = 0
  run(g, 30)
  run(g, 2, () => (late = Math.max(late, Math.abs(g.angle))))
  assert.ok(late < 0.1)
})

test('a fast ball launches a bug and pays; a slow one only shoves it', () => {
  const fast = quiet([bug(700)])
  Object.assign(fast, { x: 660, target: 660, turn: 4 })
  const hits = run(fast, 0.3)
  assert.ok(hits[0]?.type === 'hit' && hits[0].amount === HIT)

  const slow = quiet([bug(600)])
  Object.assign(slow, { x: 560, target: 560, turn: 0.6 })
  assert.deepEqual(run(slow, 0.2), [])
  assert.equal(slow.bugs[0].state, 'walk')
})

test('a flying bug takes the next ones with it, and that is a combo', () => {
  const g = quiet([bug(600), bug(645), bug(685)])
  Object.assign(g, { x: 565, target: 565, turn: 4.5 })
  const hits = run(g, 0.8).filter((e) => e.type === 'hit')
  assert.deepEqual(
    hits.map((e) => e.combo),
    [1, 2, 3]
  )
  assert.equal(g.saved, HIT * 6)
})

test('armour takes a second hit, or one very fast one', () => {
  const g = quiet([{ ...bug(700), armour: true }])
  Object.assign(g, { x: 660, target: 660, turn: 2.6 })
  assert.deepEqual(
    run(g, 0.25).map((e) => e.type),
    ['clang']
  )
  assert.equal(g.bugs[0].armour, false)
  assert.equal(g.saved, 0)

  const fast = quiet([{ ...bug(700), armour: true }])
  Object.assign(fast, { x: 660, target: 660, turn: 5 })
  assert.equal(run(fast, 0.1)[0]?.type, 'hit')
})

test('a flying bug is over a hanging ball and in reach of a high one', () => {
  const at = { ...bug(640), y: FLY_Y, wings: true, spin: 0 }
  const low = quiet([{ ...at }])
  Object.assign(low, { x: 640, target: 640 })
  run(low, 0.5)
  assert.equal(low.bugs[0].state, 'walk')
  const high = quiet([{ ...at, x: 1000, dir: -1 }])
  Object.assign(high, { x: 850, target: 850, turn: 5.6 })
  assert.ok(run(high, 0.5).some((e) => e.type === 'hit'))
})

test('the new kinds come in with their own waves', () => {
  for (const [wave, of] of [
    [2, 'none'],
    [ARMOUR_FROM, 'armour'],
    [FLY_FROM, 'wings'],
  ] as const) {
    const g = newGame()
    Object.assign(g, { wave, left: 4, wait: 0, met: wave === FLY_FROM ? ARMOUR_FROM : 0 })
    step(g, STEP, 360, () => 0.5)
    assert.ok(g.bugs.length > 0)
    assert.equal(g.bugs[0].armour, of === 'armour')
    assert.equal(g.bugs[0].wings, of === 'wings')
  }
})

test('a bug left at the tower eats a panel, and with none left the game is over', () => {
  const g = quiet([bug(TOWER.x - TOWER.half - 20)])
  // The ball is parked out of the way.
  Object.assign(g, { x: RAIL.to, target: RAIL.to })
  assert.ok(run(g, EAT_FOR + 1).some((e) => e.type === 'eaten'))
  assert.equal(g.panels, PANELS - 1)
  g.panels = 1
  g.bugs = [bug(TOWER.x - TOWER.half - 20)]
  run(g, EAT_FOR + 1)
  assert.equal(g.over, true)
  assert.deepEqual(step(g, STEP), [])
})

test('clearing a wave puts a panel back and brings a bigger one', () => {
  const g = quiet()
  Object.assign(g, { left: 0, panels: 2 })
  const before = newGame().left
  const [e] = run(g, STEP)
  assert.ok(e.type === 'wave' && e.n === 2)
  assert.equal(g.panels, 3)
  assert.ok(g.left > before)
})

/** Someone playing: goes for the bug nearest the tower, winding up away from it first. */
function play(seed: number, late: number) {
  const rand = seeded(seed)
  const g = newGame()
  let next = 0
  while (!g.over && g.time < 400) {
    step(g, STEP, 360, rand)
    if (late === Infinity || g.time < next) continue
    next = g.time + late * (0.7 + rand() * 0.6)
    const near = [...g.bugs]
      .filter((b) => b.state !== 'fly')
      .sort((a, b) => Math.abs(a.x - TOWER.x) - Math.abs(b.x - TOWER.x))[0]
    const at = near?.x ?? TOWER.x
    // Pumps the swing: pulls against the ball's way, from further off for a high one.
    g.target = at - Math.sign(ballAt(g).vx || 1) * (near?.wings ? 140 : 95)
  }
  return g
}

test('standing still loses soon, playing lasts, and it ends for most', () => {
  const median = (late: number) => {
    const runs = Array.from({ length: 15 }, (_, i) => play(i * 97 + 13, late))
    const mid = (of: (g: Game) => number) => runs.map(of).sort((a, b) => a - b)[7]
    return { time: Math.round(mid((g) => g.time)), wave: mid((g) => g.wave) }
  }
  const [idle, slow, ok, good] = [Infinity, 0.6, 0.35, 0.18].map(median)
  const say = JSON.stringify({ idle, slow, ok, good })
  assert.ok(idle.time < 30, say)
  assert.ok(slow.time > 40, say)
  assert.ok(good.time > 60 && good.time < 390, say)
})
