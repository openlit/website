import type en from '../../en/ui/explore'

/** Same shape as locales/en/ui/explore.ts. */
const words: typeof en = {
  replay: '実行を再生',
  next: '次のステップ',
  prev: '前のステップ',
  title: 'トレース · SUPPORT-AGENTの実行',
  total: '実行コスト',
  tok: (n: string) => `${n}トークン`,
  replaying: (n: number, cost: string) => `実行を再生中：全${n}ステップ、合計${cost}。`,
  step: (i: number, n: number, name: string, detail: string) =>
    `ステップ${i}/${n}：${name}、${detail}。`,
}

export default words
