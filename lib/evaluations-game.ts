import { clamp } from './game.ts'

/*
 * The rules of You Be the Judge, the Evaluations page's game. Answers come up
 * one at a time; pass the ones that meet every rule on the board and fail the
 * rest, before the answer's time runs out. Each level changes the rules, and
 * later ones ask for two or three things at once. What you get right keeps
 * the quality up and pays more in a streak; a wrong call or a slow one costs
 * quality, and the game ends when none is left.
 */

/** What an answer can be judged on, in the order they turn up. */
export type Rule = 'polite' | 'topic' | 'source' | 'cost'
/** One answer: what was asked and what it's about (the same number is on topic), and the rest. */
export type Answer = {
  id: number
  asked: number
  about: number
  polite: boolean
  source: boolean
  /** Coins it cost: 1 is fine, 3 is too many. */
  coins: number
}

const SUBJECTS = 4
/** Right calls before the rules change. */
export const PER_LEVEL = 7
const FULL = 100
/** Seconds between a call and the next answer. */
const TURN = 0.17
/** The first levels bring the rules in one by one, then together. */
const LEVELS: Rule[][] = [
  ['polite'],
  ['topic'],
  ['polite', 'topic'],
  ['source'],
  ['source', 'topic'],
  ['cost', 'polite'],
]
const ALL: Rule[] = ['polite', 'topic', 'source', 'cost']

export type Game = {
  time: number
  saved: number
  over: boolean
  level: number
  /** Right calls on this level. */
  done: number
  streak: number
  quality: number
  rules: Rule[]
  answer: Answer
  /** Seconds left to call it, and how many it began with. */
  left: number
  given: number
  /** Seconds until the answer is in place. */
  turn: number
  /** What the player calls: 1 passes it, -1 fails it. */
  call: number
}
export type Happened =
  | {
      type: 'called'
      answer: Answer
      /** 1 passed, -1 failed, 0 nobody said. */
      call: number
      right: boolean
      /** The rule it breaks, if any. */
      broke: Rule | undefined
      amount: number
    }
  /** The rules have changed; `fresh` is one never seen before. */
  | { type: 'level'; n: number; fresh: Rule | undefined }

/** How much each right call pays: more for every five in a row. */
export const timesAt = (streak: number) => Math.min(5, 1 + Math.floor(streak / 5))
/** Seconds to call an answer: fewer each level, more for each thing to check. */
export const timeAt = (level: number, rules: number) =>
  Math.max(0.6, 5 * 0.925 ** (level - 1)) + (rules - 1) * 0.35
/** What a wrong call costs. */
const lossAt = (level: number) => Math.min(40, 18 + level * 2)

const meets: Record<Rule, (a: Answer) => boolean> = {
  polite: (a) => a.polite,
  topic: (a) => a.asked === a.about,
  source: (a) => a.source,
  cost: (a) => a.coins < 3,
}
/** The first of the rules an answer breaks. */
export const brokenBy = (a: Answer, rules: Rule[]) => rules.find((r) => !meets[r](a))

/** Every rule brought in by this level. */
const knownAt = (level: number) => ALL.filter((r) => LEVELS.slice(0, level).flat().includes(r))

export function rulesAt(level: number, last: Rule[], random = Math.random): Rule[] {
  if (level <= LEVELS.length) return LEVELS[level - 1]
  // Drop one or two, never the same set as before.
  const n = level < 9 ? 2 : 3
  for (;;) {
    const pick = [...ALL].sort(() => random() - 0.5).slice(0, n)
    const rules = ALL.filter((r) => pick.includes(r))
    if (rules.join() !== last.join()) return rules
  }
}

/** An answer that half the time breaks just one rule; what isn't asked for is anyhow. */
function makeAnswer(id: number, level: number, rules: Rule[], random: () => number): Answer {
  const known = knownAt(level)
  const bad = random() < 0.5 ? rules[Math.floor(random() * rules.length)] : undefined
  const fine = (r: Rule) => (rules.includes(r) ? r !== bad : !known.includes(r) || random() < 0.5)
  const asked = Math.floor(random() * SUBJECTS)
  const other = (asked + 1 + Math.floor(random() * (SUBJECTS - 1))) % SUBJECTS
  return {
    ...{ id, asked, about: fine('topic') ? asked : other },
    ...{ polite: fine('polite'), source: fine('source'), coins: fine('cost') ? 1 : 3 },
  }
}

export function newGame(random = Math.random): Game {
  const rules = rulesAt(1, [])
  return {
    ...{ time: 0, saved: 0, over: false, level: 1, done: 0, streak: 0, quality: FULL, rules },
    // Longer for the first: time to read what to do.
    ...{ answer: makeAnswer(1, 1, rules, random), left: 12, given: 12, turn: 0, call: 0 },
  }
}

export function step(g: Game, dt: number, random = Math.random): Happened[] {
  const out: Happened[] = []
  if (g.over) return out
  g.time += dt
  if (g.turn > 0) {
    g.turn -= dt
    // A call made before the answer can be seen isn't one.
    g.call = 0
    return out
  }
  g.left -= dt
  if (!g.call && g.left > 0) return out

  const { answer, call } = g
  const broke = brokenBy(answer, g.rules)
  const right = call === (broke ? -1 : 1)
  g.call = 0
  let amount = 0
  if (right) {
    g.streak++
    g.done++
    amount = 2 * timesAt(g.streak)
    g.saved += amount
    g.quality = clamp(g.quality + 4, 0, FULL)
  } else {
    g.streak = 0
    g.quality = clamp(g.quality - lossAt(g.level), 0, FULL)
  }
  out.push({ type: 'called', answer, call, right, broke, amount })
  if (g.quality <= 0) {
    g.over = true
    return out
  }
  let more = 0
  if (g.done >= PER_LEVEL) {
    const before = knownAt(g.level)
    g.level++
    g.done = 0
    g.rules = rulesAt(g.level, g.rules, random)
    out.push({ type: 'level', n: g.level, fresh: g.rules.find((r) => !before.includes(r)) })
    // Time to read the new rules.
    more = 2
    g.turn = 0.55
  } else g.turn = TURN
  g.answer = makeAnswer(answer.id + 1, g.level, g.rules, random)
  g.given = g.left = timeAt(g.level, g.rules.length) + more
  return out
}
