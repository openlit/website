import type en from '../../en/ui/roi-game'

/** Same shape as locales/en/ui/roi-game.ts. */
const words: typeof en = {
  name: 'OpenLIT バランスポイント。左右の矢印キーで走り、スペースでキック、Escで終了。',
  budget: '% 予算の残り',
  hint: 'マウスか ← → で走る。クリックかスペースでキック',
  hintTouch: 'ドラッグで走り、タップでキック',
  goal: 'エージェントは予算を使い、稼いだ宝石が予算を戻します。重い側の反対へ走って水平に保たないと、すべり落ちます。',
  over: '予算が尽きた！',
  brag: (score: string) =>
    `高給取りのAIエージェントをシーソーから蹴り落として${score}節約しました。人事に呼ばれています。`,
  lost: 'エージェントを失った！',
  paid: '元が取れた！',
  poor: '赤いエージェントは稼ぎよりコストが上。けり落として',
  big: '大きいエージェントはコストも稼ぎも大きめ。傾きに注意',
}

export default words
