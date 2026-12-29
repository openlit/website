/** Words of components/home/river-game.tsx. */
const words = {
  name: 'OpenLIT river game. Press Space to boost, Escape to leave.',
  score: 'tokens measured',
  best: (n: string) => `Your best ${n}`,
  rate: (n: number) => `Counting ×${n}`,
  cheaper: 'Next call cheaper',
  hint: 'Space or tap to boost',
  goal: 'Grab the coins to measure more and spend less. Fly over the red calls.',
  collected: (n: string) => `techniques: ${n}`,
  over: 'Over budget!',
  brag: (score: string) =>
    `An otter on rocket boosters and I measured ${score} AI tokens. The otter did most of the work.`,
  paused: 'Paused',
  again: 'Play again',
  resume: 'Keep going',
  exit: 'Leave the game',
  calls: ['gpt-4o', 'claude', 'gpt-4o', 'gemini-pro', 'big prompt'],
  measure: ['Traces', 'Evals', 'Token counts', 'Cost per call'],
  optimize: ['Cache hit', 'Cheaper model', 'Shorter prompt', 'Smart routing'],
}

export default words
