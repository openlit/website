import type en from '../../en/ui/wreck-game'

/** Same shape as locales/en/ui/wreck-game.ts. */
const words: typeof en = {
  name: 'OpenLIT レッキングボット。左右の矢印キーでクレーンを動かし、Escキーで終了します。',
  armour: 'ヘルメット虫！もっと速く、または2回当てよう',
  flyers: '飛ぶ虫！もっと高く振ろう',
  hint: 'マウスか ← → で鉄球を振る',
  hintTouch: 'ドラッグで鉄球を振る',
  goal: '鉄球を振って、スタックを食べられる前にコスト虫を吹き飛ばそう。',
  over: 'スタックを食べられた！',
  brag: (score: string) => `コストの虫に鉄球をぶつけて${score}節約しました。自業自得です。`,
}

export default words
