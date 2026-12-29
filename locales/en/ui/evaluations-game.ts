/** Words of components/features/scenes/evaluations-game.tsx. */
const words = {
  name: 'OpenLIT You Be the Judge. Right arrow passes an answer, left arrow fails it, Escape leaves.',
  quality: 'quality',
  hint: 'Click a side or use ← → to fail or pass',
  hintTouch: 'Swipe or tap: left fails, right passes',
  goal: 'Pass the answers that meet every rule on the board. Fail the rest, before time runs out.',
  over: 'Quality hit zero!',
  brag: (score: string) =>
    `I judged AI answers against the clock and saved ${score}. The robots are appealing.`,
  newRules: 'NEW RULES',
  late: 'Too slow!',
  wasFine: 'That one was fine!',
  polite: 'Polite',
  topic: 'On topic',
  source: 'Has a source',
  cost: 'Low cost',
  not: { polite: 'Rude!', topic: 'Off topic!', source: 'No source!', cost: 'Too costly!' },
  tips: {
    polite: 'Smiles pass, scowls fail',
    topic: 'On topic: both pictures are the same',
    source: 'A source is the blue tag',
    cost: 'Low cost: one coin, not three',
  },
}

export default words
