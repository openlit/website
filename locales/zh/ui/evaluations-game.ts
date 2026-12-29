import type en from '../../en/ui/evaluations-game'

/** Same shape as locales/en/ui/evaluations-game.ts. */
const words: typeof en = {
  name: 'OpenLIT 你来当评委。右方向键通过，左方向键不通过，Esc 退出。',
  quality: '质量',
  hint: '点击两侧或用 ← → 判不通过或通过',
  hintTouch: '滑动或点按：左边不通过，右边通过',
  goal: '符合牌子上每条规则的回答才通过，其余都不通过。时间有限。',
  over: '质量归零了！',
  brag: (score: string) => `我掐着表给 AI 的回答当评委，省下了 ${score}。机器人正在上诉。`,
  newRules: '新规则',
  late: '太慢了！',
  wasFine: '这个没问题！',
  polite: '礼貌',
  topic: '切题',
  source: '有来源',
  cost: '低成本',
  not: { polite: '不礼貌！', topic: '跑题！', source: '没有来源！', cost: '太贵了！' },
  tips: {
    polite: '微笑的通过，皱眉的不通过',
    topic: '切题：上下两张图要一样',
    source: '蓝色标签就是来源',
    cost: '低成本：一枚硬币，不是三枚',
  },
}

export default words
