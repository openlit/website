import type en from '../../en/ui/explore'

/** Same shape as locales/en/ui/explore.ts. */
const words: typeof en = {
  play: '▶ 开始',
  playLabel: '玩“捉鬼”，探索页的小游戏',
  next: '下一个房间',
  nextRun: '下一次运行',
  kinds: { model: '模型调用', tool: '工具调用', retrieval: '检索' },
  run: (agent: string) => `${agent} 运行`,
  finds: [
    (share: string) => `整段历史又发了一遍：占 ${share}`,
    (share: string) => `一个问题带了 40 份文档：占 ${share}`,
    (share: string) => `同一个搜索跑了 9 次：占 ${share}`,
  ],
  step: (i: number, n: number, kind: string, cost: string) => `第 ${i}/${n} 步：${kind}，${cost}。`,
}

export default words
