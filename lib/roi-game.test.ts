import assert from 'node:assert/strict'
import test from 'node:test'
import { clamp, seeded, STEP } from './game.ts'
import {
  ARM,
  newGame,
  OTTER,
  SLIPS,
  step,
  WAITS,
  type Agent,
  type Game,
  type Happened,
} from './roi-game.ts'

const agent = (id: number, x: number, more: Partial<Agent> = {}): Agent => ({
  ...{ id, x, v: 0, weight: 1, poor: false, roi: 4, drop: 0, next: 99, given: 0 },
  ...more,
})
/** A beam with only these on it, and nobody coming. */
function quiet(...agents: Agent[]) {
  return Object.assign(newGame(), { agents, next: 999, x: 0 })
}
function run(g: Game, seconds: number) {
  const out: Happened[] = []
  const random = seeded(5)
  for (let t = 0; t < seconds; t += STEP) out.push(...step(g, STEP, random))
  return out
}

test('weight on one side leans the beam, and the otter can level it', () => {
  const g = quiet(agent(1, 150))
  run(g, 0.5)
  assert.ok(g.lean > 0.03)
  g.target = -75
  run(g, 1.5)
  assert.ok(Math.abs(g.lean) < 0.03)
})

test('left leaning, a good agent slides off and is lost', () => {
  const g = quiet(agent(1, 200), agent(2, 130))
  g.target = ARM
  assert.ok(run(g, 5).some((e) => e.type === 'lost'))
})

test('a kick sends a poor agent off for a saving', () => {
  const g = quiet(agent(1, 80, { poor: true, weight: 1.9 }))
  g.target = 40
  run(g, 0.3)
  g.kick = WAITS
  assert.ok(run(g, 2).some((e) => e.type === 'dropped' && e.amount > 0))
})

test('a good agent gives gems the otter can pick up, then is paid back', () => {
  const g = quiet(agent(1, 90, { next: 0.1 }))
  const out: Happened[] = []
  for (let i = 0; i < 120 && g.agents.length; i++) {
    g.target = g.gems[0]?.x ?? -40
    out.push(...run(g, 0.1))
  }
  assert.ok(out.filter((e) => e.type === 'gem').length >= 3)
  assert.ok(out.some((e) => e.type === 'paid'))
})

/** Someone playing: looks every `every` seconds, minds the balance `care`, misses by `sloppy`. */
function play(seed: number, every: number, care: number, sloppy: number) {
  const random = seeded(seed)
  const g = newGame()
  let at = 0
  while (!g.over && g.time < 600) {
    if (g.time > at && every < 9) {
      at = g.time + every
      const on = g.agents.filter((a) => a.drop < 0.3)
      const level = -on.reduce((sum, a) => sum + a.weight * a.x, 0) / OTTER
      const poor = on.find((a) => a.poor)
      // Goes for a gem only if the beam can take it standing there.
      const holds = (x: number) => {
        const load = OTTER * x + on.reduce((sum, a) => sum + a.weight * a.x, 0)
        return Math.abs((load / ARM) * 0.095) < SLIPS * care
      }
      const gem = g.gems
        .filter((e) => holds(e.x))
        .sort((a, b) => Math.abs(a.x - g.x) - Math.abs(b.x - g.x))[0]
      let to = level
      if (poor && holds(poor.x)) {
        to = poor.x
        if (Math.abs(poor.x - g.x) < 50) g.kick = WAITS
      } else if (gem) to = gem.x
      g.target = clamp(to + (random() - 0.5) * sloppy, -ARM, ARM)
    }
    step(g, STEP, random)
  }
  return { time: g.time, wave: g.wave, saved: g.saved }
}
test('a game is long enough to enjoy and always ends', () => {
  const kinds = {
    idle: [99, 0, 0],
    beginner: [0.45, 1.4, 120],
    ok: [0.25, 1.5, 50],
    good: [0.1, 1.6, 10],
  }
  const said = Object.fromEntries(
    Object.entries(kinds).map(([name, [every, care, sloppy]]) => {
      const runs = Array.from({ length: 9 }, (_, i) => play(i + 1, every, care, sloppy))
      const mid = (key: 'time' | 'wave' | 'saved') =>
        Math.round(runs.map((r) => r[key]).sort((a, b) => a - b)[runs.length >> 1])
      return [name, { time: mid('time'), wave: mid('wave'), saved: mid('saved') }]
    })
  )
  const say = JSON.stringify(said)
  if (process.env.SAY) console.log(say)
  assert.ok(said.beginner.time > 60, say)
  assert.ok(said.good.saved > said.beginner.saved * 1.5 && said.good.time < 590, say)
})
