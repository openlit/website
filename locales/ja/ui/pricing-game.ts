import type en from '../../en/ui/pricing-game'

/** Same shape as locales/en/ui/pricing-game.ts. */
const words: typeof en = {
  name: 'OpenLIT プランピンボール。左右の矢印キーでフリッパー、スペースで両方、Escで終了。',
  balls: '残りの玉',
  hint: '← と → か、左右のクリックではじく',
  hintTouch: '左右をタップしてはじく',
  goal: '当たるたびにトークンを記録。プランを満タンにして、ゲートから次の階へ打ち上げよう。',
  over: '玉がなくなった！',
  brag: (score: string) => `ピンボールで${score}節約し、これを予算計画と呼んでいます。`,
  open: 'ゲートが開いた！',
  shoot: 'ゲートに打ち込むと次のプランへ',
  top: '最上階！満タンでジャックポット',
  jackpot: 'ジャックポット！',
  again: '玉が戻った！',
}

export default words
