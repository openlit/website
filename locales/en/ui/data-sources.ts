/** Words of components/features/scenes/data-sources.tsx. */
const words = {
  connect: (s: string) => `Connect ${s}`,
  signals: ['TRACES', 'METRICS', 'LOGS'],
  copies: 'COPIES MADE',
  connected: 'CONNECTED',
  zero: '+0 copied',
  reading: (s: string) => `Reading ${s} in place. Nothing copied.`,
  readingStatus: (s: string, n: number) =>
    `${s} connected and read in place. ${n} of 4 stores connected. Copies made: 0.`,
  closed: (s: string, n: number) =>
    `${s} disconnected. ${n} of 4 stores connected. Copies made: 0.`,
  closedSay: (s: string) => `${s} valve closed.`,
}

export default words
