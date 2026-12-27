import type en from '../../en/ui/topics'

/** Same shape as locales/en/ui/topics.ts. */
const words: typeof en = {
  open: (t: string) => `「${t}」を開く`,
  topics: ['返金', '注文状況', '返品', 'ギフト包装', 'ログイン', '支払い'],
  detail: (t: string, share: string, cost: string, fail: string) =>
    `${t} · ${share} · 1件${cost} · 失敗${fail}`,
  said: (line: string, hot: boolean) =>
    hot ? `${line}。ここの失敗率は平均を上回っています。` : `${line}。`,
  asks: [
    '返金はまだですか？',
    '注文は今どこですか？',
    '返品できますか？',
    'ギフト包装できますか？',
  ],
  table: 'トピック',
  play: '▶ プレイ',
  playLabel: 'トピックのゲーム「トピック・スラッシュ」で遊ぶ',
  hotTag: '注目',
}

export default words
