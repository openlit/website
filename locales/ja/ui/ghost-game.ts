import type en from '../../en/ui/ghost-game'

/** Same shape as locales/en/ui/ghost-game.ts. */
const words: typeof en = {
  name: 'OpenLIT ゴーストハント。左右の矢印でランタンを回し、Escapeで終了。',
  big: '大きいのは2つに分かれる！',
  shy: '緑は光をよける。目がとろんとしたら狙おう',
  coins: '残りコイン',
  hint: 'マウスか ← → で光を向けよう',
  hintTouch: 'ドラッグして光を向けよう',
  goal: 'はじけるまでゴーストに光を当て続けよう。コインを持ち去られないように。',
  over: '全部盗まれた！',
  brag: (score: string) =>
    `AI予算に取りついたおばけを退治して${score}節約しました。もうどんな請求書も怖くありません。`,
}

export default words
