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
  tracks: (n: string) => `月${n}トークン`,
  play: '▶ プレイ',
  playLabel: '料金ページのゲーム「プランピンボール」で遊ぶ',
}

export default words
