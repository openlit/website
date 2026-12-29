/** Words of components/features/scenes/evaluations.tsx. */
const words = {
  bars: ['Lenient', 'Fair', 'Strict'],
  next: 'Next answer',
  score: 'RELEVANCE',
  passRate: 'PASS RATE',
  bar: 'PASS AT',
  pass: 'PASS',
  fail: 'FAIL',
  play: '▶ PLAY',
  playLabel: 'Play You Be the Judge, the Evaluations game',
  stamped: (s: string, ok: boolean, bar: string) =>
    `Scored ${s}. ${ok ? 'Pass' : 'Fail'} at ${bar}.`,
  saved: (name: string, v: number, bar: string, p: number, n: number) =>
    `${name}: pass at ${bar}. Saved as relevance v${v}. ${p} of ${n} recent answers pass.`,
}

export default words
