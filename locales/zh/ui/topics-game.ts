import type en from '../../en/ui/topics-game'

/** Same shape as locales/en/ui/topics-game.ts. */
const words: typeof en = {
  name: 'OpenLIT 话题快斩。方向键移动刀刃，Esc 退出。',
  left: '次机会',
  hint: '用鼠标划过问题，或用方向键',
  hintTouch: '划过这些问题',
  goal: '在问题落地前切开它们。连切三个以上同色的，就找到一个话题。',
  over: '漏掉太多了！',
  brag: (score: string) => `我像切水果一样切 AI 问题，省下了 ${score}。只有垃圾信息有意见。`,
  spam: '垃圾',
  spamCut: '垃圾信息！−2',
  tipSpam: '红色的是垃圾信息，别切',
  tipHot: '热门话题！连续切它',
}

export default words
