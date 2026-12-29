import type en from '../../en/ui/experiments-game'

/** Same shape as locales/en/ui/experiments-game.ts. */
const words: typeof en = {
  name: 'OpenLIT モデルレース。左右キーで小さいモデル・大きいモデルに交代、Escapeで終了。',
  hint: '3つのモデルにマウスを合わせるか ← → で交代',
  hintTouch: 'モデルをタップして交代',
  goal: '道に合うモデルを選ぼう。楽な道は小、急な坂は大。境目ぴったりの交代で加速。ベースラインより前へ。',
  over: 'ベースラインに逃げられた！',
  brag: (score: string) =>
    `レース中にAIモデルを乗り換えて${score}節約しました。ピットクルーが昇給を求めています。`,
  lead: 'リード',
  sizes: ['小', '中', '大'],
  baseline: 'ベースライン',
  perfect: 'ぴったり！',
  tooSmall: '小さすぎ！',
  tooBig: '大きすぎて高い！',
  pass: 'CI合格！',
  fail: 'CI不合格！',
  grey: '灰色の道は坂の角度で見分けよう',
}

export default words
