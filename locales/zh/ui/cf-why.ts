import type en from '../../en/ui/cf-why'
import { numbers } from 'lib/i18n/numbers'

const n = numbers('zh')

/** Same shape as locales/en/ui/cf-why.ts. */
const words: typeof en = {
  lead: '一个平台，',
  phrases: ['看清 AI 花了多少', '证明它值多少', '砍掉不值的', '为每次智能体运行定价'],
  without: '没有 OpenLIT',
  withoutBody:
    '每个模型花了多少，你早就看得到。没人说得清的是，这些钱到底换来了什么，于是每次预算评审都只能凭感觉。',
  withSide: '有了 OpenLIT',
  withBody:
    '每个智能体的成本，对照它交付的成果：关掉的工单、省下的工时、拦住的 bug。每个智能体的 ROI，都是财务认可的数字。',
  channel: '#ai-budget · 本周',
  unread: (n: number) => `${n} 条未读`,
  withoutList: '没有 OpenLIT 时的问题',
  withList: '有了 OpenLIT 后的价值',
  alerts: [
    {
      tag: '财务',
      title: `“上个月花的 ${n.usdCompact(48_000)}，换来了什么？”`,
      sub: '财务，在 #ai-budget',
    },
    {
      tag: 'P1',
      title: `support-bot：花费 ${n.usdCompact(14_000)}，价值未知`,
      sub: '仪表盘只显示 token，看不到成果。',
    },
    { tag: 'CFO', title: '“AI 预算还续不续？”', sub: '管理层，在 #planning' },
    {
      tag: 'P2',
      title: '3 个智能体，成本一样，不知道哪个划算',
      sub: '用量有记录，回报没有。',
    },
    { tag: '财务', title: '“AI 开销砍掉 30%。砍哪 30%？”', sub: '财务，在 #ai-budget' },
    { tag: '运营', title: '“这个智能体到底省没省人力？”', sub: '客服负责人，在 #ai-budget' },
  ],
  saves: [
    {
      what: `解决了 ${n.int(3120)} 张工单`,
      where: `support-bot · 花费 ${n.usdCompact(4100)}`,
      amount: '4.8× ROI',
    },
    {
      what: '节省 410 个分析师工时',
      where: `rag-search · 花费 ${n.usdCompact(3600)}`,
      amount: '3.1× ROI',
    },
    {
      what: '发布前拦住 96 个 bug',
      where: `code-review · 花费 ${n.usdCompact(5100)}`,
      amount: '2.0× ROI',
    },
    {
      what: '换更便宜的模型，答案不变',
      where: 'triage · 由 OpenLIT 发现',
      amount: n.per(n.usdSigned(-680), 'mo'),
    },
  ],
  wins: [
    { lead: '今日创造价值', money: true, base: 9840, step: 31, tail: '' },
    { lead: '今日已定价', money: false, base: 48210, step: 23, tail: '次智能体运行' },
    { lead: '每月可省', money: true, base: 4310, step: 3, tail: '' },
  ],
}

export default words
