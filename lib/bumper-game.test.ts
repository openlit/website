import assert from 'node:assert/strict'
import test from 'node:test'
import { seeded, STEP } from './game.ts'
import {
  BOOST_WAIT,
  FLOOR,
  landsAt,
  LIVES,
  newGame,
  step,
  type Car,
  type Game,
  type Happened,
} from './bumper-game.ts'

const bill = (of: Partial<Car>): Car => ({ ...newGame().otter, id: 99, kind: 'bill', ...of })

/** A game with only these bills. */
function quiet(...bills: Car[]) {
  const g = newGame()
  Object.assign(g, { bills, left: 1, wait: 999 })
  return g
}

function run(g: Game, seconds: number, each?: (g: Game) => void) {
  const out: Happened[] = []
  const random = seeded(7)
  for (let t = 0; t < seconds && !g.over; t += STEP) {
    each?.(g)
    out.push(...step(g, STEP, random))
  }
  return out
}

test('the car moves only when it is driven, and stops where the pointer is', () => {
  const g = quiet()
  const from = g.otter.x
  run(g, 2)
  assert.equal(g.otter.x, from)
  g.target = from + 150
  run(g, 2)
  assert.ok(Math.abs(g.otter.x - from - 150) < 6)
  g.steer = -1
  run(g, 0.2)
  assert.ok(g.otter.x < from + 120)
})

test('a boosted hit sends a bill off the edge and pays; the otter stays on', () => {
  const g = quiet(bill({ x: 980 }))
  g.otter.x = 850
  g.steer = 1
  g.push = true
  const out = run(g, 1.2, (g) => {
    if (g.bills[0]?.at !== 'floor') g.steer = 0
  })
  assert.ok(out.some((e) => e.type === 'out' && e.amount === 10))
  assert.equal(g.otter.at, 'floor')
  assert.equal(g.saved, 10)
})

test('two off in a row are worth more, and a boost has to charge again', () => {
  const g = quiet(bill({ x: FLOOR.x1 - 2, vx: 300, stun: 1 }), bill({ x: 520, vx: -300, stun: 1 }))
  run(g, 0.5)
  assert.equal(g.saved, 30)
  g.push = true
  assert.ok(step(g, STEP).some((e) => e.type === 'boost'))
  g.push = true
  assert.ok(!step(g, STEP).some((e) => e.type === 'boost'))
  run(g, BOOST_WAIT)
  g.push = true
  assert.ok(step(g, STEP).some((e) => e.type === 'boost'))
})

test('a boost asked for a moment early still happens, a long way early does not', () => {
  const g = quiet()
  g.charge = 0.1
  g.push = true
  assert.ok(run(g, 0.15).some((e) => e.type === 'boost'))
  g.charge = 0.5
  g.push = true
  assert.ok(!run(g, 0.7).some((e) => e.type === 'boost'))
})

test('a bill comes down where its mark says', () => {
  const g = newGame()
  let mark = 0
  for (let t = 0; t < 4 && g.bills[0]?.at !== 'floor'; t += STEP) {
    step(g, STEP, seeded(3))
    if (!mark && g.bills[0]) mark = landsAt(g.bills[0])
  }
  assert.ok(Math.abs(g.bills[0].x - mark) < 6)
})

test("a bill on the floor drains its agent's budget, and off the floor gives it back", () => {
  const g = quiet(bill({ x: 1000, agent: 2, stun: 9 }))
  run(g, 2)
  assert.ok(g.budget[2] < 1)
  assert.equal(g.budget[0], 1)
  g.budget[2] = 0.4
  Object.assign(g.bills[0], { x: FLOOR.x1 - 1, vx: 300 })
  run(g, 0.1)
  assert.ok(g.budget[2] > 0.6)
})

test('a budget that runs out costs a life, and the last one ends it', () => {
  const g = quiet(bill({ x: 1000, agent: 1, stun: 99 }))
  for (let n = 1; n <= LIVES; n++) {
    g.budget[1] = 0.0001
    assert.ok(step(g, STEP).some((e) => e.type === 'budget' && e.agent === 1))
    assert.equal(g.lives, LIVES - n)
    assert.ok(g.budget[1] > 0.5)
  }
  assert.ok(g.over)
})

test('a late fee charges, and goes off the edge if nothing is in its way', () => {
  const g = quiet(bill({ kind: 'late', x: 560 }))
  g.otter.x = 1000
  // Out of the way: in the air as it comes past.
  const out = run(g, 4, (g) => {
    if (g.bills[0]?.mood === 'rush') Object.assign(g.otter, { at: 'in', y: 0, vy: 0 })
  })
  assert.ok(out.some((e) => e.type === 'out' && e.amount === 20))
})

test('falling off costs a life, comes back safe, and three end it', () => {
  const g = quiet()
  for (let n = 1; n <= LIVES; n++) {
    g.steer = 1
    const out = run(g, 6, (g) => {
      if (g.lives <= LIVES - n) g.steer = 0
    })
    assert.equal(g.lives, LIVES - n)
    assert.ok(out.some((e) => e.type === 'fell'))
  }
  assert.ok(g.over)
  assert.deepEqual(step(g, STEP), [])
})

/** Someone driving: goes for the nearest bill, seen `late` seconds late, and brakes `care` from the edge. */
function play(seed: number, late: number, care: number, boosts: number) {
  const random = seeded(seed)
  const g = newGame()
  let look = 0
  while (!g.over && g.time < 400) {
    if (g.time > look) {
      look = g.time + late
      const near = g.bills
        .filter((b) => b.at === 'floor')
        .sort((a, b) => Math.abs(a.x - g.otter.x) - Math.abs(b.x - g.otter.x))[0]
      const to = near ? near.x + Math.sign(near.x - g.otter.x) * 60 : (FLOOR.x0 + FLOOR.x1) / 2
      if (late < 9) g.target = Math.max(FLOOR.x0 + care, Math.min(FLOOR.x1 - care, to))
      const room = near && Math.min(g.otter.x - FLOOR.x0, FLOOR.x1 - g.otter.x) > 130
      if (room && Math.abs(near.x - g.otter.x) < 190 && random() < boosts) g.push = true
    }
    step(g, STEP, random)
  }
  return { time: g.time, wave: g.wave, saved: g.saved }
}

test('a game is long enough to enjoy and always ends', () => {
  const kinds = {
    idle: [9, 0, 0],
    beginner: [0.6, 20, 0.15],
    ok: [0.3, 40, 0.5],
    good: [0.15, 60, 0.9],
  }
  const said = Object.fromEntries(
    Object.entries(kinds).map(([name, [late, care, boosts]]) => {
      const runs = Array.from({ length: 21 }, (_, i) => play(i + 1, late, care, boosts))
      const mid = (key: 'time' | 'wave' | 'saved') =>
        Math.round(runs.map((r) => r[key]).sort((a, b) => a - b)[runs.length >> 1])
      return [name, { time: mid('time'), wave: mid('wave'), saved: mid('saved') }]
    })
  )
  const say = JSON.stringify(said)
  assert.ok(said.idle.saved < said.beginner.saved, say)
  assert.ok(said.beginner.time > 50, say)
  assert.ok(said.good.saved > said.ok.saved && said.good.time < 390, say)
})
