/** Words of components/features/scenes/explore.tsx. */
const words = {
  play: '▶ PLAY',
  playLabel: 'Play Ghost Hunt, the Explore game',
  next: 'Next room',
  nextRun: 'Next run',
  kinds: { model: 'MODEL CALL', tool: 'TOOL CALL', retrieval: 'RETRIEVAL' },
  run: (agent: string) => `${agent} RUN`,
  /** Where each run's money went, and its share of the run's cost. */
  finds: [
    (share: string) => `The whole history, sent again: ${share}`,
    (share: string) => `40 documents for one question: ${share}`,
    (share: string) => `The same search, 9 times: ${share}`,
  ],
  step: (i: number, n: number, kind: string, cost: string) =>
    `Step ${i} of ${n}: ${kind}, ${cost}.`,
}

export default words
