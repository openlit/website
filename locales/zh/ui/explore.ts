import type en from '../../en/ui/explore'

/** Same shape as locales/en/ui/explore.ts. */
const words: typeof en = {
  replay: '重放运行',
  next: '下一步',
  prev: '上一步',
  title: '追踪 · SUPPORT-AGENT 运行',
  total: '运行花费',
  tok: (n: string) => `${n} token`,
  replaying: (n: number, cost: string) => `正在重放：共 ${n} 步，花费 ${cost}。`,
  step: (i: number, n: number, name: string, detail: string) =>
    `第 ${i}/${n} 步：${name}，${detail}。`,
}

export default words
