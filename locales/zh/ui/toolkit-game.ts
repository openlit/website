import type en from '../../en/ui/toolkit-game'

/** Same shape as locales/en/ui/toolkit-game.ts. */
const words: typeof en = {
  name: 'OpenLIT 抛工具。上下键选货架，空格抛出，左键换工具，右键发布，Escape 退出。',
  lives: '生命',
  hint: '点击货架抛出工具，或用 ↑ ↓ 和空格',
  hintTouch: '点一下货架，抛出工具',
  goal: '在智能体走到工作台前，给它要的工具。点工具可以交换。',
  over: '智能体走到工作台了！',
  brag: (score: string) => `我朝 AI 智能体扔工具，省下了 ${score}。它们还说了谢谢。`,
  hand: '手中',
  swap: '⇅ 交换',
  publish: '发布',
  published: (v: string) => `${v} 已发给所有智能体！`,
  ready: '可以发布了：所有智能体同时拿到工具',
  four: '第四种工具：MCP 服务器',
  two: '大个子需要两件工具',
  fast: '有些智能体很着急',
  reached: '太晚了！',
}

export default words
