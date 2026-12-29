/** Words of components/features/scenes/topics.tsx. */
const words = {
  open: (t: string) => `Open ${t}`,
  topics: ['Refunds', 'Order status', 'Returns', 'Gift wrap', 'Login', 'Billing'],
  detail: (t: string, share: string, cost: string, fail: string) =>
    `${t} · ${share} · ${cost} each · ${fail} fail`,
  said: (line: string, hot: boolean) =>
    hot ? `${line}. Failures here run above average.` : `${line}.`,
  asks: [
    'Where’s my refund?',
    'Where’s my order?',
    'Can I send this back?',
    'Can you gift wrap it?',
  ],
  table: 'TOPICS',
  play: '▶ PLAY',
  playLabel: 'Play Topic Slash, the Topics game',
  hotTag: 'HOT',
}

export default words
