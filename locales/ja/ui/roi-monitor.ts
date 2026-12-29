import type en from '../../en/ui/roi-monitor'
import { numbers } from 'lib/i18n/numbers'

const n = numbers('ja')

/** Same shape as locales/en/ui/roi-monitor.ts. */
const words: typeof en = {
  channels: { Trace: 'トレース', Spend: '支出', ROI: 'ROI' },
  ch: 'CH',
  channelList: 'モニターのチャンネル',
  readsFrom: '読み取り元',
  request: 'リクエスト',
  ask: '「返金はまだですか？」',
  kinds: ['モデル', 'ストア', 'ツール', 'エージェント'],
  metas: [
    '',
    `812トークン · ${n.usd(0.0031, 4)}`,
    `文書6件 · ${n.ms(42)}`,
    n.ms(120),
    n.usd(0.0002, 4),
    `${n.compact(1100)}トークン · ${n.usd(0.004, 4)}`,
  ],
  byProvider: 'プロバイダー別の支出 · 今月',
  whereToSave: '削減できるところ',
  perMonth: '/月',
  fixes: [
    ['はい/いいえの判定をgpt-4o → gpt-4o-miniに', n.per(n.usdSigned(-2140), 'mo')],
    ['kb.refundsの検索をキャッシュ', n.per(n.usdSigned(-1320), 'mo')],
    [`${n.compact(8000)}トークンのシステムプロンプトを短縮`, n.per(n.usdSigned(-850), 'mo')],
  ],
  stats: [
    { label: 'AI導入前のコスト', note: '月額、すべて手作業' },
    { label: 'AI導入後のコスト', note: `AI ${n.usd(12_840)}＋人の確認` },
    { label: 'ROI', note: '節約額 ÷ AI支出' },
  ],
  weeks: 'AI導入前と導入後 · 12週間',
  before: '導入前',
  withAi: '導入後',
  byAgent: 'エージェント別ROI',
  saved: '今月の節約額：',
  agents: '3エージェント',
}

export default words
