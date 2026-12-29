import type en from '../../en/ui/improvements'
import type { Numbers } from 'lib/i18n/numbers'

/** Same shape as locales/en/ui/improvements.ts. */
const words: typeof en = {
  fix: (w: string) => `修正：${w}`,
  waste: (n: Numbers) => [
    `${n.compact(8000)}トークンのプロンプト`,
    'キャッシュなし',
    'FAQにgpt-5',
    `再試行${n.int(3)}回`,
    '長すぎる会話履歴',
    '埋め込みの重複',
  ],
  fixed: (w: string, v: string) => `修正済み：${w}。月${v}の節約。`,
  said: (w: string, v: string) => `${w}を修正：${v}節約`,
  saved: '節約額',
  play: '▶ プレイ',
  playLabel: '改善ページのゲーム「漏れパトロール」で遊ぶ',
}

export default words
