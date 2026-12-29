/** Words of components/features/scenes/dashboards.tsx. */
const words = {
  play: '▶ PLAY',
  playLabel: 'Play Bumper Cars, the Dashboards game',
  filters: ['All agents', 'support-agent', 'checkout'],
  spend: (days: string) => `AI SPEND · ${days.toUpperCase()}`,
  tokens: (days: string) => `TOKENS · ${days.toUpperCase()}`,
  byModel: 'SPEND BY MODEL',
  says: [
    (p: string) => `Spend is down ${p} this week.`,
    (p: string) => `Support spend is down ${p}.`,
    (p: string) => `Checkout is up ${p}. Hmm.`,
  ],
  showing: (f: string, spend: string, up: boolean, p: string) =>
    `Every chart now shows ${f}: ${spend} this week, ${up ? 'up' : 'down'} ${p}.`,
}

export default words
