import type en from '../../en/ui/improvements'
import type { Numbers } from 'lib/i18n/numbers'

/** Same shape as locales/en/ui/improvements.ts. */
const words: typeof en = {
  pullNext: '次の草を抜く',
  pullAll: 'すべて抜く',
  findMore: 'ムダをもっと探す',
  weeds: (n: Numbers) => [
    `${n.compact(8000)}トークンのプロンプト`,
    'キャッシュなし',
    'FAQにgpt-5',
    `再試行${n.int(3)}回`,
    '長すぎる会話履歴',
    '埋め込みの重複',
    '冗長な返信',
    'タグ付けに大型モデル',
  ],
  walking: (w: string) => `いちばん効果が大きいものへ：${w}。`,
  pulled: (v: string) => `抜きました。${v}、確認中…`,
  verified: (w: string, v: string) => `確認済み：${w}で月${v}の節約。`,
  found: (v: string) => `ムダをさらに${v}件見つけました。`,
  full: '花壇がいっぱいです。先に草を抜いてください。',
  clean: 'ムダはもうありません。もっと探す？',
  saved: '節約額',
  next: '次',
  none: 'なし',
  checking: '確認中',
  verifiedTag: '確認済み',
}

export default words
