import type en from '../../en/ui/topics'

/** Same shape as locales/en/ui/topics.ts. */
const words: typeof en = {
  drop: (v: string) => `投入 ${v} 个请求`,
  open: (t: string) => `打开「${t}」`,
  topics: ['退款', '订单状态', '退货', '礼品包装'],
  dropped: (v: string) => `${v} 个请求已投入分拣机。`,
  detail: (t: string, share: string, cost: string, fail: string) =>
    `${t} · ${share} · 每次 ${cost} · 失败 ${fail}`,
  said: (line: string, hot: boolean) => (hot ? `${line}。这里的失败率高于平均。` : `${line}。`),
  hotTag: '热点',
  sorter: '分拣机',
  requests: '请求数',
  avgFail: '平均失败',
}

export default words
