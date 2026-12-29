import type { Channel } from '@/components/home/roi-monitor'
import { numbers } from 'lib/i18n/numbers'

const n = numbers('en')

/** Words of components/home/roi-monitor.tsx. */
const words = {
  channels: { Trace: 'Trace', Spend: 'Spend', ROI: 'ROI' } as Record<Channel, string>,
  ch: 'CH',
  channelList: 'Monitor channel',
  readsFrom: 'Reads from',
  request: 'request',
  ask: '“where’s my refund?”',
  kinds: ['model', 'store', 'tool', 'agent'],
  metas: [
    '',
    `812 tok · ${n.usd(0.0031, 4)}`,
    `6 docs · ${n.ms(42)}`,
    n.ms(120),
    n.usd(0.0002, 4),
    `${n.compact(1100)} tok · ${n.usd(0.004, 4)}`,
  ],
  byProvider: 'SPEND BY PROVIDER · THIS MONTH',
  whereToSave: 'WHERE TO SAVE',
  perMonth: '/MO',
  fixes: [
    ['gpt-4o → gpt-4o-mini on yes/no checks', n.per(n.usdSigned(-2140), 'mo')],
    ['cache kb.refunds lookups', n.per(n.usdSigned(-1320), 'mo')],
    [`trim ${n.compact(8000)}-token system prompt`, n.per(n.usdSigned(-850), 'mo')],
  ],
  stats: [
    { label: 'COST BEFORE AI', note: 'per month, by hand' },
    { label: 'COST WITH AI', note: `${n.usd(12_840)} AI + review` },
    { label: 'ROI', note: 'saved ÷ AI spend' },
  ],
  weeks: 'BEFORE AI VS WITH AI · 12 WK',
  before: 'BEFORE',
  withAi: 'WITH AI',
  byAgent: 'ROI BY AGENT',
  saved: 'SAVED THIS MONTH:',
  agents: '3 agents',
}

export default words
