/** Words of components/features/scenes/evaluations.tsx. */
const words = {
  bars: ['Lenient', 'Fair', 'Strict'],
  next: 'Next answer',
  score: 'RELEVANCE',
  passRate: 'PASS RATE',
  bar: 'PASS AT',
  pass: 'PASS',
  fail: 'FAIL',
  answers: [
    'Refunds take 5 to 7 days.',
    'Reset it in Settings > Security.',
    'The store opens at 9am.',
    'I think it might be blue?',
    'Sure! Here is a poem about cats.',
    'Your order ships on Monday.',
    'Try turning it off and on.',
    'The plan includes 3 seats.',
    'Check the docs, probably.',
    'Yes, it works with Python 3.12.',
  ],
  stamped: (s: string, ok: boolean, bar: string) =>
    `Scored ${s}. ${ok ? 'Pass' : 'Fail'} at ${bar}.`,
  saved: (name: string, v: number, bar: string, p: number, n: number) =>
    `${name}: pass at ${bar}. Saved as relevance v${v}. ${p} of ${n} recent answers pass.`,
  barSay: (name: string, bar: string) => `${name}: pass at ${bar}`,
}

export default words
