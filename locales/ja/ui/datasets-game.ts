import type en from '../../en/ui/datasets-game'

/** Same shape as locales/en/ui/datasets-game.ts. */
const words: typeof en = {
  name: 'OpenLIT 箱づめゲーム。矢印キーで選んで動かし、スペースで持ち上げて入れ、Escape で終了します。',
  lives: 'ライフ',
  hint: 'ベルトの例を箱までドラッグ',
  hintTouch: 'ベルトの例を箱までドラッグ',
  goal: '縦か横の一列を埋めると梱包完了。良い例をごみ箱に落とさないで。',
  over: 'ライフがなくなった！',
  brag: (score: string) =>
    `良いサンプルを箱に詰めて${score}節約しました。引っ越し業者さん、ご連絡ください。`,
  version: (v: string) => `${v} を保存`,
  broken: 'ひび割れた例は悪いデータ。ごみ箱に任せよう',
  sly: '悪い例も見た目は普通に。ひびに注意',
  spoiled: '悪いデータ！',
  lost: '良い例を落とした！',
}

export default words
