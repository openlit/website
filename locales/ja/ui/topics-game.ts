import type en from '../../en/ui/topics-game'

/** Same shape as locales/en/ui/topics-game.ts. */
const words: typeof en = {
  name: 'OpenLIT トピック・スラッシュ。矢印キーで刃を動かし、Escapeで終了。',
  left: '残りミス',
  hint: 'マウスで質問をなぞるか、矢印キーで',
  hintTouch: '質問をスワイプで切ろう',
  goal: '落ちる前に質問を切ろう。同じ色を3つ以上続けて切るとトピック発見。',
  over: '逃しすぎた！',
  brag: (score: string) =>
    `AIへの質問をフルーツみたいに斬って${score}節約しました。文句を言ったのはスパムだけです。`,
  spam: 'スパム',
  spamCut: 'スパム！−2',
  tipSpam: '赤いのはスパム。切らないで',
  tipHot: 'ホットなトピック！何度も切ろう',
}

export default words
