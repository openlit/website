import type en from '../../en/ui/evaluations-game'

/** Same shape as locales/en/ui/evaluations-game.ts. */
const words: typeof en = {
  name: 'OpenLIT あなたが審査員。右キーで合格、左キーで不合格、Escapeで終了。',
  quality: '品質',
  hint: '左右をクリックか ← → で不合格・合格を判定',
  hintTouch: 'スワイプかタップ：左は不合格、右は合格',
  goal: 'ボードのルールをすべて満たす回答だけ合格。ほかは時間内に不合格に。',
  over: '品質がゼロに！',
  brag: (score: string) =>
    `時間に追われながらAIの回答を審査して${score}節約しました。ロボットたちは控訴中です。`,
  newRules: '新ルール',
  late: 'おそい！',
  wasFine: 'それは合格だった！',
  polite: 'ていねい',
  topic: '話題どおり',
  source: '出典あり',
  cost: '低コスト',
  not: { polite: '失礼！', topic: '話題ちがい！', source: '出典なし！', cost: '高すぎ！' },
  tips: {
    polite: '笑顔は合格、しかめ面は不合格',
    topic: '話題どおり：上と下の絵が同じ',
    source: '青いタグが出典',
    cost: '低コスト：コインは3枚でなく1枚',
  },
}

export default words
