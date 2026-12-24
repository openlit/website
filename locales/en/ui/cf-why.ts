import type { Alert } from '@/components/home/cf-why'
import type { Save } from '@/components/home/cf-why'
import type { Win } from '@/components/home/cf-why'
import { numbers } from 'lib/i18n/numbers'

const n = numbers('en')

/** Words of components/home/cf-why.tsx. */
const words = {
  lead: 'Everything needed to',
  phrases: [
    'see what your AI costs',
    'prove what it’s worth',
    'cut what isn’t',
    'price every agent run',
  ],
  without: 'Without OpenLIT',
  withoutBody:
    'You already see what every model costs. What nobody can say is what any of it earned, so every budget review runs on gut feel.',
  withSide: 'With OpenLIT',
  withBody:
    'Every agent’s cost set against what it delivers: tickets closed, hours saved, bugs caught. ROI per agent, in numbers finance accepts.',
  channel: '#ai-budget · this week',
  unread: (n: number) => `${n} unread`,
  withoutList: 'Questions without OpenLIT',
  withList: 'Value with OpenLIT',
  // Without: teams see the spend fine. What lands in the channel is the
  // question nobody can answer: what did it earn? New ones push in at the top.
  alerts: [
    {
      tag: 'FIN',
      title: `“What did we get for ${n.usdCompact(48_000)} last month?”`,
      sub: 'Finance, in #ai-budget',
    },
    {
      tag: 'P1',
      title: `support-bot: ${n.usdCompact(14_000)} spend, value unknown`,
      sub: 'Dashboards show tokens, not outcomes.',
    },
    { tag: 'CFO', title: '“Do we renew the AI budget?”', sub: 'Leadership, in #planning' },
    {
      tag: 'P2',
      title: '3 agents, same cost, no idea which pays off',
      sub: 'Usage is tracked. Return isn’t.',
    },
    { tag: 'FIN', title: '“Cut 30% of AI spend. Which 30%?”', sub: 'Finance, in #ai-budget' },
    {
      tag: 'OPS',
      title: '“Is the agent saving anyone time?”',
      sub: 'Support lead, in #ai-budget',
    },
  ] as Alert[],
  // With: what each agent costs, set against what it brings back.
  saves: [
    {
      what: `Resolved ${n.int(3120)} tickets`,
      where: `support-bot · ${n.usdCompact(4100)} spend`,
      amount: '4.8× ROI',
    },
    {
      what: 'Saved 410 analyst hours',
      where: `rag-search · ${n.usdCompact(3600)} spend`,
      amount: '3.1× ROI',
    },
    {
      what: 'Caught 96 bugs before release',
      where: `code-review · ${n.usdCompact(5100)} spend`,
      amount: '2.0× ROI',
    },
    {
      what: 'Cheaper model, same answers',
      where: 'triage · found by OpenLIT',
      amount: n.per(n.usdSigned(-680), 'mo'),
    },
  ] as Save[],
  wins: [
    { lead: 'Returned', money: true, base: 9840, step: 31, tail: 'in value today' },
    { lead: 'Priced', money: false, base: 48210, step: 23, tail: 'agent runs today' },
    { lead: 'Found', money: true, base: 4310, step: 3, tail: 'a month to cut' },
  ] as Win[],
}

export default words
