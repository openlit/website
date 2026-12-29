/** Words of components/features/scenes/experiments.tsx. */
const words = {
  race: 'Race',
  dataset: (v: number) => `Dataset v${v}`,
  pinned: (v: number) => `DATASET V${v} · PINNED`,
  play: '▶ PLAY',
  playLabel: 'Play Model Race, the Experiments game',
  ci: 'CI',
  pass: 'PASS',
  fail: 'FAIL',
  pin: (v: number) => `Pinned dataset v${v}. Press Race to run it.`,
  wins: (name: string, q: string, c: string) => `${name} wins: ${q} for ${c}`,
  gate: (ok: boolean, b: string): string =>
    ok
      ? `CI passes: the winner clears the ${b} baseline.`
      : `CI fails: the winner is below the ${b} baseline.`,
}

export default words
