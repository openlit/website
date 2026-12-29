import type en from '../../en/ui/river-game'

/** Same shape as locales/en/ui/river-game.ts. */
const words: typeof en = {
  name: 'OpenLIT 河流小游戏。按空格键喷射，按 Esc 退出。',
  score: '已计量 token',
  best: (n: string) => `你的最高分 ${n}`,
  rate: (n: number) => `计量 ×${n}`,
  cheaper: '下一次调用更便宜',
  hint: '按空格或点击喷射',
  goal: '收集金币：计量更多，花费更少。飞越红色的调用。',
  collected: (n: string) => `技巧：${n}`,
  over: '超预算了！',
  brag: (score: string) =>
    `我和一只背着火箭的水獭一起计量了 ${score} 个 AI token。活儿主要是水獭干的。`,
  paused: '已暂停',
  again: '再玩一次',
  resume: '继续',
  exit: '退出游戏',
  calls: ['gpt-4o', 'claude', 'gpt-4o', 'gemini-pro', '超长提示词'],
  measure: ['链路追踪', '评估', 'token 计数', '单次成本'],
  optimize: ['缓存命中', '换便宜模型', '精简提示词', '智能路由'],
}

export default words
