/** Words of components/features/scenes/experiments.tsx. */
const words = {
  race: 'Race',
  racing: 'Racing...',
  dataset: (v: number) => `Dataset v${v}`,
  pinned: (v: number) => `DATASET V${v} · PINNED`,
  baseline: 'BASELINE',
  ci: 'CI',
  pass: 'PASS',
  fail: 'FAIL',
  wait: '...',
  finish: 'FINISH',
  off: 'And they are off.',
  pin: (v: number) => `Pinned dataset v${v}. Press Race to run it.`,
  wins: (name: string, q: string, c: string) => `${name} wins: ${q} for ${c}`,
  gate: (ok: boolean, b: string): string =>
    ok
      ? `CI passes: the winner clears the ${b} baseline.`
      : `CI fails: the winner is below the ${b} baseline.`,
  first: (name: string) => `${name} crossed first, but speed is not the score.`,
}

export default words
