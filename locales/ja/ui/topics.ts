import type en from '../../en/ui/topics'

/** Same shape as locales/en/ui/topics.ts. */
const words: typeof en = {
  drop: (v: string) => `リクエスト${v}件を投入`,
  open: (t: string) => `「${t}」を開く`,
  topics: ['返金', '注文状況', '返品', 'ギフト包装'],
  dropped: (v: string) => `リクエスト${v}件を仕分け機に入れました。`,
  detail: (t: string, share: string, cost: string, fail: string) =>
    `${t} · ${share} · 1件${cost} · 失敗${fail}`,
  said: (line: string, hot: boolean) =>
    hot ? `${line}。ここの失敗率は平均を上回っています。` : `${line}。`,
  hotTag: '注目',
  sorter: '仕分け機',
  requests: 'リクエスト',
  avgFail: '平均失敗率',
}

export default words
