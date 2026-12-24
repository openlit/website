import type en from '../../en/ui/roi-monitor'
import { numbers } from 'lib/i18n/numbers'

const n = numbers('zh')

/** Same shape as locales/en/ui/roi-monitor.ts. */
const words: typeof en = {
  channels: { Trace: '链路', Spend: '花费', ROI: 'ROI' },
  ch: '频道',
  channelList: '监视器频道',
  readsFrom: '数据来源',
  request: '请求',
  ask: '“我的退款到哪了？”',
  kinds: ['模型', '存储', '工具', '智能体'],
  metas: [
    '',
    `812 token · ${n.usd(0.0031, 4)}`,
    `6 篇文档 · ${n.ms(42)}`,
    n.ms(120),
    n.usd(0.0002, 4),
    `${n.compact(1100)} token · ${n.usd(0.004, 4)}`,
  ],
  byProvider: '各供应商花费 · 本月',
  whereToSave: '可以省在哪',
  perMonth: '/月',
  fixes: [
    ['是/否判断从 gpt-4o 换成 gpt-4o-mini', n.per(n.usdSigned(-2140), 'mo')],
    ['缓存 kb.refunds 查询', n.per(n.usdSigned(-1320), 'mo')],
    [`精简 ${n.compact(8000)} token 的系统提示词`, n.per(n.usdSigned(-850), 'mo')],
  ],
  stats: [
    { label: '用 AI 之前的成本', note: '每月，全靠人工' },
    { label: '用 AI 之后的成本', note: `${n.usd(12_840)} AI + 人工复核` },
    { label: 'ROI', note: '节省 ÷ AI 花费' },
  ],
  weeks: '用 AI 前后对比 · 12 周',
  before: '之前',
  withAi: '用 AI',
  byAgent: '各智能体 ROI',
  saved: '本月节省：',
  agents: '3 个智能体',
}

export default words
