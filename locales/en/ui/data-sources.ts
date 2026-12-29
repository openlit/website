/** Words of components/features/scenes/data-sources.tsx. */
const words = {
  connect: (s: string) => `Connect ${s}`,
  signals: ['TRACES', 'METRICS', 'LOGS'],
  copies: 'COPIES MADE',
  reading: (s: string) => `Reading ${s} in place. Nothing copied.`,
  readingStatus: (s: string) => `${s} connected and read in place. Copies made: 0.`,
  play: '▶ PLAY',
  playLabel: 'Play Hook-Up, the Data sources game',
}

export default words
