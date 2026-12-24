/** Words of components/features/scenes/dashboards.tsx. */
const words = {
  filters: ['All agents', 'support-agent', 'checkout'],
  change: 'Change chart',
  spend: (days: string) => `AI SPEND · ${days.toUpperCase()}`,
  byAgent: 'SPEND BY AGENT',
  tokens: (days: string) => `TOKENS · ${days.toUpperCase()}`,
  byModel: 'SPEND BY MODEL',
  peak: (v: string) => `PEAK ${v}`,
  delta: (v: string) => `${v} VS LAST WEEK`,
  says: [
    (p: string) => `Spend is down ${p} this week.`,
    (p: string) => `Support spend is down ${p}.`,
    (p: string) => `Checkout is up ${p}. Hmm.`,
  ],
  showing: (f: string, spend: string, up: boolean, p: string) =>
    `Every screen now shows ${f}: ${spend} this week, ${up ? 'up' : 'down'} ${p}.`,
  modes: ['bars', 'rows', 'a table'],
  newChart: 'Same numbers, new chart.',
  changed: (mode: string) => `Spend by agent is now drawn as ${mode}.`,
}

export default words
