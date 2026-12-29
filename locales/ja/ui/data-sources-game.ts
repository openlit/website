import type en from '../../en/ui/data-sources-game'

/** Same shape as locales/en/ui/data-sources-game.ts. */
const words: typeof en = {
  name: 'OpenLIT パイプつなぎ。矢印キーで選び、スペースで回し、Escape で終了します。',
  lives: 'ライフ',
  hint: 'パイプをクリックして回す。矢印キーとスペースでも',
  hintTouch: 'パイプをタップして回す',
  goal: '時間切れの前に、光るストアを OpenLIT につなごう。シグナルを通ると得点アップ。',
  over: 'こぼしすぎた！',
  brag: (score: string) =>
    `無免許のデータ配管工として${score}節約しました。足元の水たまりにご注意を。`,
  joined: 'つながった！',
  spilled: 'こぼれた！',
  two: '2つのストアが同時に待つことも',
}

export default words
