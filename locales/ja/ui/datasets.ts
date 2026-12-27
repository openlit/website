import type en from '../../en/ui/datasets'

/** Same shape as locales/en/ui/datasets.ts. */
const words: typeof en = {
  add: '本番から追加',
  save: 'バージョンを保存',
  pin: '実験用に固定',
  packing: '本番のやり取りを箱詰め中。',
  cracked: 'ひび割れ品。ごみ箱へ。',
  added: (v: number, n: string) => `v${v}の下書きは${n}件になりました。`,
  saved: (v: number, n: string) => `v${v}を保存（${n}件）。`,
  savedStatus: (v: number, n: string, next: number) =>
    `v${v}を${n}件で保存しました。次の変更はv${next}になります。`,
  pinned: (v: number, n: string) => `v${v} · ${n}件 · 固定中`,
  pinnedStatus: (v: number, n: string) =>
    `v${v}（${n}件）を固定しました。実験は必ずこのバージョンで実行されます。`,
  play: '▶ プレイ',
  playLabel: 'データセットのゲーム「箱づめ」で遊ぶ',
}

export default words
