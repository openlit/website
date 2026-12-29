import type { Numbers } from 'lib/i18n/numbers'

/** Words of components/features/scenes/ai-assistant.tsx, and the panels' names in its game. */
const words = {
  play: '▶ PLAY',
  playLabel: 'Play Wrecking Bot, the AI Assistant game',
  approve: 'Approve',
  approved: 'APPROVED',
  waiting: 'Nothing changes until you approve.',
  panels: {
    dashboard: 'DASHBOARD',
    budget: 'BUDGET',
    evaluation: 'EVALUATION',
    alert: 'ALERT',
    dataset: 'DATASET',
    experiment: 'EXPERIMENT',
  },
  asks: (n: Numbers) => [
    {
      ask: 'Why did spend jump?',
      answer: 'Retries on Tuesday. Chart it?',
      done: 'Now I can see it.',
      made: 'Approved. The dashboard is in place.',
    },
    {
      ask: 'Keep support on budget',
      answer: `Cap it at ${n.per(n.usd(50), 'day')}?`,
      done: 'No more surprises.',
      made: `Approved. A budget of ${n.usd(50)} a day is in place.`,
    },
    {
      ask: 'Which agent fails most?',
      answer: 'Checkout. Add an alert?',
      done: 'It will tell me first.',
      made: 'Approved. The alert is in place.',
    },
    {
      ask: 'Test a cheaper model',
      answer: 'Run an experiment first?',
      done: 'Let the numbers decide.',
      made: 'Approved. The experiment is in place.',
    },
  ],
}

export default words
