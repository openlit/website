import type en from '../../en/ui/improvements-game'

/** Same shape as locales/en/ui/improvements-game.ts. */
const words: typeof en = {
  name: 'OpenLIT 漏れパトロール。矢印キーで移動、スペースでハンマー、Escで終了。',
  fixed: 'か所を修理',
  hint: 'マウスを動かし、長押しでハンマー。矢印キーとスペースでも',
  hintTouch: '漏れまでドラッグし、長押しでハンマー',
  goal: '漏れはすべてムダな支出。高いものから直すと倍率が上がります。タンクを空にしないで。',
  over: 'タンクが空になった！',
  brag: (score: string) =>
    `予算の漏れをハンマーでたたいて${score}節約しました。配管工さんには内緒です。`,
  tank: '残り予算',
  next: 'いちばん高い漏れ',
  undone: 'また漏れた！',
  costliest: 'オレンジの札がいちばん高い漏れ。それを直し続けると×5に',
  shaky: '効かない修理もあります。揺れる板はもう一度たたいて',
}

export default words
