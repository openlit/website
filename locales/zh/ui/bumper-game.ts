import type en from '../../en/ui/bumper-game'

/** Same shape as locales/en/ui/bumper-game.ts. */
const words: typeof en = {
  name: 'OpenLIT 碰碰车。左右方向键驾驶，空格加速，Esc 退出。',
  lives: '生命',
  hint: '移动鼠标或用 ← → 驾驶，点击或按空格加速',
  hintTouch: '拖动驾驶，轻点加速',
  goal: '账单会耗掉所属智能体的预算。把它撞下去，预算就会回升。',
  over: '游戏结束！',
  brag: (score: string) => `我开碰碰车撞飞了 ${score} 的 AI 账单。暂时没人找我理赔。`,
  budget: '剩余预算',
  overBudget: '超预算了！',
  big: '大账单很重，加速撞它！',
  late: '红色的会冲过来，加速迎头撞！',
}

export default words
