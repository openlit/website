import type en from '../../en/ui/roi'

/** Same shape as locales/en/ui/roi.ts. */
const words: typeof en = {
  agents: ['サポート担当', '返金担当', 'ライター', '決済担当'],
  cost: 'コスト',
  value: '価値',
  roi: 'ROI',
  times: (r: string) => `${r}倍`,
  on: (a: string, c: string, v: string) => `${a} · コスト${c} · 価値${v}`,
  off: (a: string) => `${a}をはかりから下ろしました。`,
  empty: 'エージェントをはかりに載せよう。',
  cheer: '元が取れてる！',
  poor: '価値よりコストが上です。',
}

export default words
