import assert from 'node:assert/strict'
import test from 'node:test'
import { seeded, STEP } from './game.ts'
import {
  LANE,
  LANES,
  newGame,
  step,
  TO_PUBLISH,
  type Agent,
  type Game,
  type Happened,
} from './toolkit-game.ts'

const agent = (lane: number, x: number, ...needs: number[]): Agent => ({
  ...{ id: lane * 1000 + x, lane, x, needs, fast: false },
})

/** A game with only these agents, and nobody else coming. */
function quiet(...agents: Agent[]) {
  return Object.assign(newGame(seeded(1)), { agents, nextIn: 999 })
}

function run(g: Game, seconds: number) {
  const out: Happened[] = []
  const random = seeded(4)
  for (let t = 0; t < seconds; t += STEP) out.push(...step(g, STEP, random))
  return out
}

test('the right tool serves the first agent on that shelf', () => {
  const g = quiet(agent(3, 700, 0), agent(3, 600, 1), agent(0, 800, 0))
  g.queue.push(3)
  const out = run(g, 1)
  assert.ok(out.some((e) => e.type === 'served' && e.done && e.amount === 5))
  assert.deepEqual(g.agents.map((a) => a.id).sort(), [3600, 800])
  assert.equal(g.streak, 1)
})

test('the wrong one breaks the streak and brings it closer; an empty shelf wastes it', () => {
  const g = quiet(agent(1, 600, 2))
  g.streak = 9
  g.queue.push(1)
  const out = run(g, 0.7)
  assert.ok(out.some((e) => e.type === 'wrong'))
  assert.ok(g.agents[0].x > 640 && g.streak === 0)
  g.queue.push(0)
  assert.ok(run(g, 1).some((e) => e.type === 'missed'))
})

test('publishing gives every agent its tools at once, once it is full', () => {
  const g = quiet(agent(0, 700, 0), agent(2, 800, 1, 2))
  g.publish = true
  run(g, 0.1)
  assert.equal(g.agents.length, 2)
  g.ready = TO_PUBLISH
  g.publish = true
  assert.ok(run(g, STEP).some((e) => e.type === 'publish' && e.agents.length === 2))
  assert.equal(g.ready, 0)
})

test('one at the bench costs a life, and the rest step back', () => {
  const g = quiet(agent(0, LANE.x1 - 1, 0), agent(2, 900, 1))
  run(g, 0.2)
  assert.equal(g.lives, 2)
  assert.ok(g.agents.length === 1 && g.agents[0].x < 800)
})

/** Someone playing: looks every so often, goes for the most urgent it has a tool for; `slips` picks a wrong shelf. */
function play(seed: number, every: number, slips: number, publishes: boolean) {
  const random = seeded(seed)
  const g = newGame(random)
  let at = 1
  while (!g.over && g.time < 600) {
    if (g.time > at) {
      at = g.time + every * (0.7 + random() * 0.6)
      const fronts = LANES.map(
        (_, lane) =>
          g.agents.filter((a) => a.lane === lane).sort((a, b) => b.x - a.x)[0] as Agent | undefined
      )
      const busy = (lane: number) => g.thrown.some((t) => t.lane === lane)
      const best = (tool: number) =>
        fronts
          .filter((a): a is Agent => !!a && a.needs[0] === tool && !busy(a.lane))
          .sort((a, b) => b.x - a.x)[0]
      const [now, other] = [best(g.hand), best(g.next)]
      if (publishes && g.ready >= TO_PUBLISH && g.agents.length > 4) g.publish = true
      else if (random() < slips) g.queue = [Math.floor(random() * 4)]
      else if (other && (!now || other.x > now.x + 60)) {
        g.swap = true
        at = g.time + every * 0.5
      } else if (now) g.queue = [now.lane]
    }
    step(g, STEP, random)
  }
  return g
}

test('nobody lasts by watching, a beginner gets a good go, and skill pays', () => {
  const games = (every: number, slips: number, publishes: boolean) =>
    Array.from({ length: 12 }, (_, i) => play(i + 1, every, slips, publishes))
  const mid = (of: number[]) => of.sort((a, b) => a - b)[of.length >> 1]
  const [idle, beginner, good] = [
    games(9999, 0, false),
    games(1.05, 0.14, false),
    games(0.55, 0.02, true),
  ].map((of) => ({ time: mid(of.map((g) => g.time)), saved: mid(of.map((g) => g.saved)) }))
  assert.ok(idle.time < 60)
  assert.ok(beginner.time > 60)
  assert.ok(good.saved > beginner.saved * 2)
})
