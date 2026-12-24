import type en from '../../en/ui/datasets'

/** Same shape as locales/en/ui/datasets.ts. */
const words: typeof en = {
  add: '本番から追加',
  save: 'バージョンを保存',
  pin: '実験用に固定',
  draft: '下書き',
  pinnedLabel: '固定中',
  prod: '本番',
  shelf: '保存済みバージョン',
  packing: '本番のやり取りを箱詰め中。',
  adding: (v: number) => `本番のトレース4件をv${v}の下書きに追加しています。`,
  added: (v: number, n: string) => `v${v}の下書きは${n}件になりました。`,
  nothing: '保存する変更はまだありません。',
  saved: (v: number, n: string) => `v${v}を保存（${n}件）。`,
  savedStatus: (v: number, n: string, next: number) =>
    `v${v}を${n}件で保存しました。次の変更はv${next}になります。`,
  pinned: (v: number, n: string) => `v${v} · ${n}件 · 固定中`,
  pinnedStatus: (v: number, n: string) =>
    `v${v}（${n}件）を固定しました。実験は必ずこのバージョンで実行されます。`,
}

export default words
