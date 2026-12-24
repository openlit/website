/** Words of components/features/scenes/topics.tsx. */
const words = {
  drop: (v: string) => `Drop ${v} requests`,
  open: (t: string) => `Open ${t}`,
  topics: ['Refunds', 'Order status', 'Returns', 'Gift wrap'],
  dropped: (v: string) => `${v} requests dropped into the sorter.`,
  detail: (t: string, share: string, cost: string, fail: string) =>
    `${t} · ${share} · ${cost} each · ${fail} fail`,
  said: (line: string, hot: boolean) =>
    hot ? `${line}. Failures here run above average.` : `${line}.`,
  hotTag: 'HOT',
  sorter: 'SORTER',
  requests: 'REQUESTS',
  avgFail: 'AVG FAIL',
}

export default words
