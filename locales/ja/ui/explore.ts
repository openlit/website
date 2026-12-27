import type en from '../../en/ui/explore'

/** Same shape as locales/en/ui/explore.ts. */
const words: typeof en = {
  play: '▶ プレイ',
  playLabel: 'Exploreのゲーム「ゴーストハント」で遊ぶ',
  next: '次の部屋',
  nextRun: '次の実行',
  kinds: { model: 'モデル呼び出し', tool: 'ツール呼び出し', retrieval: '検索' },
  run: (agent: string) => `${agent}の実行`,
  finds: [
    (share: string) => `履歴をまるごと再送信：${share}`,
    (share: string) => `質問1つに文書40件：${share}`,
    (share: string) => `同じ検索を9回：${share}`,
  ],
  step: (i: number, n: number, kind: string, cost: string) =>
    `ステップ${i}/${n}：${kind}、${cost}。`,
}

export default words
