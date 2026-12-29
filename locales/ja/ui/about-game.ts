import type en from '../../en/ui/about-game'

/** Same shape as locales/en/ui/about-game.ts. */
const words: typeof en = {
  name: 'OpenLIT 釣りに行こう。左右の矢印キーで針を動かし、スペースで巻き上げ、Escで終了。',
  lines: '残りの釣り糸',
  hint: 'マウスか ← → で操作。クリックかスペースで巻き上げ',
  hintTouch: 'ドラッグして針を動かす',
  goal: '魚はどれもAI呼び出し。下りる時はよけて、上がる時に釣ろう。光る魚はムダな支出。',
  over: '釣り糸がなくなった！',
  brag: (score: string) =>
    `ムダなAIコストを釣りに行って、${score}分を釣り上げました。想定外の請求書には逃げられました。`,
  deep: 'さあ、できるだけ釣ろう。突然の請求書は糸を切る！',
  whale: '下に大物がいる',
  snap: '糸が切れた！',
}

export default words
