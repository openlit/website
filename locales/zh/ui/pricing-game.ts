import type en from '../../en/ui/pricing-game'

/** Same shape as locales/en/ui/pricing-game.ts. */
const words: typeof en = {
  name: 'OpenLIT 套餐弹珠台。左右方向键控制挡板，空格键同时控制两边，Esc 键退出。',
  balls: '剩余弹珠',
  hint: '按 ← 和 → 弹起挡板，或点击左右两侧',
  hintTouch: '点左边或右边弹起挡板',
  goal: '每次撞击都会记录 token。填满套餐，再从闸门打进下一层。',
  over: '弹珠用完了！',
  brag: (score: string) => `我打弹珠省下了 ${score}，并管这叫预算规划。`,
  open: '闸门已开！',
  shoot: '把弹珠打进闸门，升到下一个套餐',
  top: '到顶层了！填满它就中大奖',
  jackpot: '大奖！',
  again: '弹珠救回来了！',
}

export default words
