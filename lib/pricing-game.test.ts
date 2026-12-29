import assert from 'node:assert/strict'
import test from 'node:test'
import { seeded, STEP } from './game.ts'
import {
  BALL,
  FLIPPER,
  FLOORS,
  flipperAt,
  isOpen,
  MID,
  newGame,
  playOut,
  ROOM,
  step,
  type Game,
} from './pricing-game.ts'

const median = (list: number[]) => list.sort((a, b) => a - b)[list.length >> 1]
const seeds = Array.from({ length: 15 }, (_, i) => i + 3)

/** Flips when the ball is on a flipper, `miss` of the time not at all, and `late` seconds off. */
function player(random: () => number, miss: number, late: number) {
  const plan = [0, 0]
  const near = [false, false]
  return (g: Game) => {
    for (const i of [0, 1]) {
      const f = flipperAt(g, i)
      const over = (g.ball.x - f.x) * f.face
      const at = over > 26 && over < 82 && g.ball.y > FLIPPER.y - 22 && g.ball.vy > -40
      if (at && !near[i]) plan[i] = random() < miss ? 0 : g.time + random() * late
      near[i] = at
      g.held[i] = plan[i] > 0 && g.time >= plan[i] && g.time < plan[i] + 0.16
    }
  }
}
const runs = (miss: number, late: number) =>
  seeds.map((s) => playOut(seeded(s), player(seeded(s + 99), miss, late)))

test('a beginner lasts over a minute, and playing well pays', () => {
  const beginner = runs(0.2, 0.2)
  const good = runs(0.08, 0.12)
  assert.ok(median(beginner.map((g) => g.time)) > 60)
  assert.ok(median(good.map((g) => g.saved)) > 3 * median(beginner.map((g) => g.saved)))
})

test('the ball never leaves the floor through a wall, or stops for good', () => {
  for (const s of seeds) {
    const random = seeded(s)
    const g = newGame(seeded(s + 7))
    let still = 0
    while (!g.over && g.time < 60) {
      if (random() < 0.05) g.held = [random() < 0.4, random() < 0.4]
      step(g, STEP)
      const { x, y, vx, vy } = g.ball
      assert.ok(x > ROOM.x0 - 1 && x < ROOM.x1 + 1, `x ${x}`)
      assert.ok(y > ROOM.top - 20 && y < ROOM.foot + BALL + 10, `y ${y}`)
      const held = g.held[0] || g.held[1]
      still = Math.hypot(vx, vy) < 5 && !held && !g.travel ? still + STEP : 0
      assert.ok(still < 1.5)
    }
  }
})

test('a flipper throws a ball resting on it to the ceiling', () => {
  for (const over of [30, 40, 50, 60]) {
    const g = newGame(seeded(5))
    g.floor = 3
    g.ball = {
      x: MID - FLIPPER.out + over,
      y: FLIPPER.y - 4 + over * 0.45 - 16,
      vx: 40,
      vy: 20,
      spin: 0,
    }
    g.held[0] = true
    let up = 0
    for (let t = 0; t < 0.15; t += STEP) {
      step(g, STEP)
      up = Math.min(up, g.ball.vy)
    }
    assert.ok(up < -430, `${over}: ${up}`)
  }
})

test('filling a plan opens its gate, which leads up; falling leads down', () => {
  const g = newGame(seeded(2))
  const [free] = FLOORS
  g.hits[0] = free.fills - 1
  const b = free.bumpers[0]
  g.ball = { x: b.x, y: b.y - b.r - BALL + 2, vx: 0, vy: 100, spin: 0 }
  assert.ok(step(g, STEP).some((e) => e.type === 'open'))
  assert.ok(isOpen(g, 0))
  g.ball = { x: free.gate, y: ROOM.top + 14, vx: 0, vy: -600, spin: 0 }
  const until = (type: string) => {
    for (let t = 0; t < 1; t += STEP) if (step(g, STEP).some((e) => e.type === type)) return true
    return false
  }
  assert.ok(until('climb'))
  assert.equal(g.floor, 1)
  while (g.travel) step(g, STEP)
  g.ball = { x: MID, y: 290, vx: 0, vy: 200, spin: 0 }
  assert.ok(until('drop'))
  assert.equal(g.floor, 0)
  assert.equal(g.balls, 3)
})

test('filling the top plan is the jackpot, and shuts the gates again', () => {
  const g = newGame(seeded(2))
  g.floor = 3
  g.hits = [6, 9, 12, FLOORS[3].fills - 1]
  const b = FLOORS[3].bumpers[0]
  g.ball = { x: b.x, y: b.y - b.r - BALL + 2, vx: 0, vy: 100, spin: 0 }
  assert.ok(step(g, STEP).some((e) => e.type === 'jackpot'))
  assert.equal(g.lap, 2)
  assert.equal(g.balls, 4)
  assert.ok(!isOpen(g, 0))
})
