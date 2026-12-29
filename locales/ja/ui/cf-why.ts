import type en from '../../en/ui/cf-why'
import { numbers } from 'lib/i18n/numbers'

const n = numbers('ja')

/** Same shape as locales/en/ui/cf-why.ts. */
const words: typeof en = {
  lead: 'OpenLITひとつで、',
  phrases: [
    'AIのコストが見える',
    'AIの価値を証明できる',
    '見合わない支出を削れる',
    '全実行の金額がわかる',
  ],
  without: 'OpenLITがないと',
  withoutBody:
    'モデルごとのコストは、すでに見えています。答えられないのは、それが何を生んだのか。だから予算会議はいつも勘頼みになります。',
  withSide: 'OpenLITがあれば',
  withBody:
    '各エージェントのコストを、その成果と並べて示します。解決したチケット、浮いた時間、見つけたバグ。エージェントごとのROIを、財務が納得する数字で出せます。',
  channel: '#ai-budget · 今週',
  unread: (n: number) => `未読${n}件`,
  withoutList: 'OpenLITがないときの疑問',
  withList: 'OpenLITで見える価値',
  alerts: [
    {
      tag: '財務',
      title: `「先月の${n.usdCompact(48_000)}で何が得られた？」`,
      sub: '財務、#ai-budget',
    },
    {
      tag: 'P1',
      title: `support-bot：支出${n.usdCompact(14_000)}、価値は不明`,
      sub: 'ダッシュボードに出るのはトークンだけ。成果は出ない。',
    },
    { tag: 'CFO', title: '「AI予算は更新する？」', sub: '経営陣、#planning' },
    {
      tag: 'P2',
      title: '3つのエージェント、コストは同じ。元が取れているのは？',
      sub: '利用量は追えても、見返りは追えていない。',
    },
    { tag: '財務', title: '「AI支出を30%削減。どの30%を？」', sub: '財務、#ai-budget' },
    {
      tag: '運用',
      title: '「このエージェント、誰かの時間を減らしてる？」',
      sub: 'サポート責任者、#ai-budget',
    },
  ],
  saves: [
    {
      what: `チケット${n.int(3120)}件を解決`,
      where: `support-bot · 支出${n.usdCompact(4100)}`,
      amount: '4.8× ROI',
    },
    {
      what: 'アナリストの作業を410時間削減',
      where: `rag-search · 支出${n.usdCompact(3600)}`,
      amount: '3.1× ROI',
    },
    {
      what: 'リリース前にバグ96件を発見',
      where: `code-review · 支出${n.usdCompact(5100)}`,
      amount: '2.0× ROI',
    },
    {
      what: '安いモデルで、回答は同じ',
      where: 'triage · OpenLITが発見',
      amount: n.per(n.usdSigned(-680), 'mo'),
    },
  ],
  wins: [
    { lead: '今日生んだ価値', money: true, base: 9840, step: 31, tail: '' },
    { lead: '今日の金額算出', money: false, base: 48210, step: 23, tail: '件の実行' },
    { lead: '削減できる額', money: true, base: 4310, step: 3, tail: '/月' },
  ],
}

export default words
