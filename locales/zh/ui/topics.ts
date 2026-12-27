import type en from '../../en/ui/topics'

/** Same shape as locales/en/ui/topics.ts. */
const words: typeof en = {
  open: (t: string) => `打开「${t}」`,
  topics: ['退款', '订单状态', '退货', '礼品包装', '登录', '账单'],
  detail: (t: string, share: string, cost: string, fail: string) =>
    `${t} · ${share} · 每次 ${cost} · 失败 ${fail}`,
  said: (line: string, hot: boolean) => (hot ? `${line}。这里的失败率高于平均。` : `${line}。`),
  asks: ['我的退款呢？', '我的订单到哪了？', '这个能退吗？', '可以包成礼物吗？'],
  table: '话题',
  play: '▶ 开始',
  playLabel: '玩“话题快斩”，话题页的小游戏',
  hotTag: '热点',
}

export default words
