import type en from '../../en/ui/data-sources-game'

/** Same shape as locales/en/ui/data-sources-game.ts. */
const words: typeof en = {
  name: 'OpenLIT 接管道。方向键选择管道，空格旋转，Escape 退出。',
  lives: '生命',
  hint: '点击管道旋转，或用方向键和空格',
  hintTouch: '点一下管道就会旋转',
  goal: '在时间条耗尽前，把亮起的存储接到 OpenLIT。途经信号可加分。',
  over: '漏得太多了！',
  brag: (score: string) => `我无证上岗当数据水管工，省下了 ${score}。小心地滑。`,
  joined: '接通了！',
  spilled: '漏了！',
  two: '现在可能有两个存储同时等着',
}

export default words
