import type en from '../../en/ui/ghost-game'

/** Same shape as locales/en/ui/ghost-game.ts. */
const words: typeof en = {
  name: 'OpenLIT 捉鬼。左右方向键转动提灯，Esc 退出。',
  big: '大幽灵会一分为二！',
  shy: '绿色的会躲光。等它们犯困时再照',
  coins: '枚金币',
  hint: '移动鼠标或按 ← → 瞄准灯光',
  hintTouch: '拖动来瞄准灯光',
  goal: '用灯光照住幽灵，直到它爆开。别让它们把金币搬走。',
  over: '金币被偷光了！',
  brag: (score: string) => `我抓住了 AI 预算里闹事的鬼，省下了 ${score}。现在什么账单都吓不倒我。`,
}

export default words
