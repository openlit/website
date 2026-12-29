import type en from '../../en/ui/alerts-game'

/** Same shape as locales/en/ui/alerts-game.ts. */
const words: typeof en = {
  name: 'OpenLIT 急増たたき。左右の矢印キーで移動、スペースでたたく、Escapeで終了。',
  lives: 'ライフ',
  hint: '棒が赤くなったらクリック。← → とスペースでも',
  hintTouch: '棒が赤くなったらタップ',
  goal: '赤は支出がアラートの線を超えた合図。てっぺんに届く前にたたこう。',
  over: '予算がなくなった！',
  brag: (score: string) => `経理に気づかれる前に、AIコストの急増を${score}分たたきました。`,
  missed: 'おそい！',
  false: '誤報！',
  close: '近づくだけの棒もある。赤くなるまで待とう',
  hats: 'ヘルメットは2回たたこう',
  rush: 'ボーナス！全部たたこう',
  alert: 'アラート',
}

export default words
