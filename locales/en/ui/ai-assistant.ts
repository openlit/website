import type { Numbers } from 'lib/i18n/numbers'

/** Words of components/features/scenes/ai-assistant.tsx. */
const words = {
  title: 'OPENLIT ASSISTANT',
  hello: 'Ask me anything. I can do it too.',
  approve: 'Approve',
  approved: 'APPROVED',
  asked: (q: string) => `You asked: ${q}`,
  waiting: 'Nothing changes until you approve.',
  perAnswer: (c: string) => `${c} / ANSWER`,
  days: ['Mon', 'Tue', 'Wed', 'Thu'],
  qs: (n: Numbers) => [
    {
      ask: 'Set a budget for support',
      answer: 'support-agent is half of this week’s spend.',
      propose: `Add a ${n.per(n.usd(50), 'day')} budget alert to support-agent?`,
      done: `Alert on. I ring at ${n.usd(50)}.`,
      made: `Approved. A ${n.usd(50)} a day budget alert now watches support-agent.`,
    },
    {
      ask: 'Why did spend jump?',
      answer: 'Tuesday: gpt-4o retries doubled its tokens.',
      propose: 'Add a retries-by-model panel to Spend?',
      done: 'Panel added to your board.',
      made: 'Approved. A retries by model panel is on the Spend dashboard.',
    },
    {
      ask: 'Test a cheaper model',
      answer: 'Short gpt-4o replies could run on gpt-4o-mini.',
      propose: `Save ${n.int(200)} replies as a dataset and run an experiment?`,
      done: 'Dataset saved. Test it next.',
      made: `Approved. ${n.int(200)} short replies are saved as a dataset.`,
    },
  ],
}

export default words
