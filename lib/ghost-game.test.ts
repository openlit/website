import assert from 'node:assert/strict'
import test from 'node:test'
import {
  BOUNTY,
  BURN,
  coinsLeft,
  EDGE,
  LAMP,
  lightOn,
  newGame,
  STEP,
  step,
  turnTo,
  type Game,
  type Ghost,
  type Happened,
} from './ghost-game.ts'

const HEAPS = [0, 1, 2, 2, 1, 0].map((col, i) => ({ x: 640 + col * 200, y: i < 3 ? 292 : 176 }))

/** The same numbers every time. */
function seeded(seed: number) {
  let s = seed
  return () => {
    s = (s * 16807) % 2147483647
    return s / 2147483647
  }
}

const ghost = (of: Partial<Ghost>): Ghost => ({
  id: 99,
  kind: 'plain',
  x: LAMP.x,
  y: 80,
  room: 0,
  state: 'in',
  coin: false,
  burnt: 0,
  lit: false,
  dodge: 1,
  turnIn: 9,
  dart: 0,
  dartBy: 1,
  tired: 0,
  age: 1,
  since: 0,
  ...of,
})

/** A game with only these ghosts. */
function quiet(...ghosts: Ghost[]) {
  const g = newGame(HEAPS)
  Object.assign(g, { ghosts, left: 1, wait: 99 })
  return g
}

function run(g: Game, seconds: number, each?: (g: Game) => void) {
  const out: Happened[] = []
  for (let t = 0; t < seconds; t += STEP) {
    each?.(g)
    out.push(...step(g, STEP, seeded(7)))
  }
  return out
}

const at = (b: { x: number; y: number }) => Math.atan2(b.y - LAMP.y, b.x - LAMP.x)
const hold = (g: Game) => {
  if (g.ghosts[0]) g.target = at(g.ghosts[0])
}

test('a ghost held in the light bursts and pays', () => {
  const g = quiet(ghost({}))
  const out = run(g, BURN * 2.5, hold)
  assert.equal(out[0]?.type, 'burst')
  assert.equal(g.saved, BOUNTY)
  assert.equal(g.ghosts.length, 0)
})

test('the light only counts where it points, and as far as it reaches', () => {
  const g = quiet()
  assert.ok(lightOn(g, LAMP.x, 80) > 0.9)
  assert.equal(lightOn(g, LAMP.x + 200, 80), 0)
  assert.equal(lightOn(g, LAMP.x, -400), 0)
})

test('left alone a ghost takes a coin and is gone with it', () => {
  const g = quiet(ghost({ x: HEAPS[0].x - 60, y: 270 }))
  g.target = 0
  const before = coinsLeft(g)
  const out = run(g, 8)
  assert.deepEqual(
    out.map((e) => e.type),
    ['took', 'lost']
  )
  assert.equal(coinsLeft(g), before - 1)
})

test('bursting a thief puts its coin back', () => {
  const g = quiet(ghost({ state: 'out', coin: true, room: 4 }))
  g.coins[4] = 0
  const [e] = run(g, BURN * 2.5, hold)
  assert.ok(e.type === 'burst' && e.room === 4)
  assert.equal(g.coins[4], 1)
})

test('two in one beam are a combo', () => {
  const g = quiet(ghost({}), ghost({ id: 98, y: 140 }))
  run(g, BURN * 2.5, hold)
  assert.equal(g.saved, BOUNTY * 3)
})

test('the last coin gone ends it, but not while it can still be won back', () => {
  const g = quiet(ghost({ state: 'out', coin: true, x: LAMP.x + EDGE - 60 }))
  g.coins = g.coins.map(() => 0)
  g.target = Math.PI
  step(g, STEP)
  assert.equal(g.over, false)
  run(g, 3)
  assert.equal(g.over, true)
  assert.deepEqual(step(g, STEP), [])
})

test('the lantern turns the short way round', () => {
  assert.ok(turnTo(3, -3) > 0)
  assert.ok(turnTo(-3, 3) < 0)
})

test('a quiet house brings a bigger wave and a coin back', () => {
  const g = quiet()
  Object.assign(g, { left: 0 })
  g.coins = [0, 1, 2, 2, 2, 2]
  const [e] = run(g, STEP)
  assert.ok(e.type === 'wave' && e.n === 2)
  assert.equal(coinsLeft(g), 10)
  assert.ok(g.left > newGame(HEAPS).left)
})

test('a big one bursts into two little ones, which burst for good', () => {
  const g = quiet(ghost({ kind: 'big' }))
  const until = (n: number) => {
    for (let t = 0; t < 6 && g.saved < n; t += STEP) {
      hold(g)
      step(g, STEP, seeded(7))
    }
  }
  until(1)
  assert.deepEqual(
    g.ghosts.map((b) => b.kind),
    ['small', 'small']
  )
  until(BOUNTY * 5)
  assert.equal(g.ghosts.length, 0)
})

test('a shy one darts from the light once, then is too tired to', () => {
  const g = quiet(ghost({ kind: 'shy' }))
  const from = at(g.ghosts[0])
  g.aim = g.target = from - 0.5
  run(g, 0.1)
  assert.equal(g.ghosts[0].tired, 0)
  g.target = from
  run(g, 0.4)
  assert.ok(g.ghosts[0].tired > 0)
  assert.equal(lightOn(g, g.ghosts[0].x, g.ghosts[0].y), 0)
  const [e] = run(g, 1.5, hold)
  assert.ok(e.type === 'burst' && e.kind === 'shy')
})

/** Someone playing: goes for the thief nearest the edge, else the nearest ghost to the light. */
function play(seed: number, late: number, wobble: number) {
  const rand = seeded(seed)
  const g = newGame(HEAPS)
  let look = 0
  let goal = -1
  while (!g.over && g.time < 400) {
    if (g.time > look) {
      look = g.time + late
      const held = g.ghosts.find((b) => b.id === goal && b.burnt > 0.2)
      const near = [...g.ghosts].sort(
        (a, b) =>
          Number(b.coin) - Number(a.coin) ||
          Math.abs(turnTo(g.aim, at(a))) - Math.abs(turnTo(g.aim, at(b)))
      )[0]
      goal = (held ?? near)?.id ?? -1
      const b = g.ghosts.find((x) => x.id === goal)
      if (b) g.target = at(b) + (rand() - 0.5) * wobble
    }
    step(g, STEP, rand)
  }
  return { time: g.time, wave: g.wave, saved: g.saved }
}

test('a game is long enough to enjoy and always ends', () => {
  const mid = (runs: ReturnType<typeof play>[], key: 'time' | 'wave' | 'saved') =>
    runs.map((r) => r[key]).sort((a, b) => a - b)[runs.length >> 1]
  const kinds = {
    idle: [999, 0],
    beginner: [0.7, 0.6],
    slow: [0.45, 0.35],
    ok: [0.25, 0.2],
    good: [0.12, 0.1],
  }
  const said = Object.fromEntries(
    Object.entries(kinds).map(([name, [late, wobble]]) => {
      const runs = Array.from({ length: 15 }, (_, i) => play(i + 1, late, wobble))
      return [name, { time: mid(runs, 'time'), wave: mid(runs, 'wave'), saved: mid(runs, 'saved') }]
    })
  )
  const say = JSON.stringify(said)
  assert.ok(said.idle.time < 120, say)
  // Someone new to it gets a couple of minutes, not a few waves.
  assert.ok(said.beginner.time > 120, say)
  assert.ok(said.slow.time > 45, say)
  assert.ok(said.good.time > said.slow.time, say)
  assert.ok(said.good.time < 300, say)
})
