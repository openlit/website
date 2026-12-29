import type en from '../../en/ui/bumper-game'

/** Same shape as locales/en/ui/bumper-game.ts. */
const words: typeof en = {
  name: 'OpenLIT バンパーカー。左右キーで運転、スペースで加速、Escapeで終了。',
  lives: 'ライフ',
  hint: 'マウスか ← → で運転、クリックかスペースで加速',
  hintTouch: 'ドラッグで運転、タップで加速',
  goal: '請求書はそのエージェントの予算を減らす。突き落とせば予算が戻る。',
  over: 'ゲームオーバー！',
  brag: (score: string) =>
    `バンパーカーでAIの請求書を${score}分はじき飛ばしました。保険の請求はまだ来ていません。`,
  budget: '残り予算',
  overBudget: '予算オーバー！',
  big: '大きい請求書は重い。加速してぶつかろう！',
  late: '赤い車は突進してくる。加速して正面からぶつかろう！',
}

export default words
