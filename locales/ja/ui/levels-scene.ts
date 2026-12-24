import type en from '../../en/ui/levels-scene'

/** Same shape as locales/en/ui/levels-scene.ts. */
const words: typeof en = {
  levels: ['セルフホスト', 'Free', 'Pro', 'Max', 'Enterprise'],
  say: [
    'セルフホスト：自社サーバーなら無料。',
    (zero: string) => `Free：${zero}で始められる。`,
    'Pro：成長の余地をもっと。',
    'Max：いちばん余裕のあるプラン。',
    'Enterprise：会社まるごと！',
  ],
  start: 'タップでレベルアップ！',
  next: 'レベルアップ',
  home: '最初に戻る',
}

export default words
