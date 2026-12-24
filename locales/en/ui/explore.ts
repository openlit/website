/** Words of components/features/scenes/explore.tsx. */
const words = {
  replay: 'Replay run',
  next: 'Next step',
  prev: 'Previous step',
  title: 'TRACE · SUPPORT-AGENT RUN',
  total: 'RUN COST',
  tok: (n: string) => `${n} tok`,
  replaying: (n: number, cost: string) => `Replaying the run: ${n} steps, ${cost} in all.`,
  step: (i: number, n: number, name: string, detail: string) =>
    `Step ${i} of ${n}: ${name}, ${detail}.`,
}

export default words
