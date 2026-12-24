/** Words of components/features/scenes/roi.tsx. */
const words = {
  agents: ['Support agent', 'Refund agent', 'Copywriter', 'Checkout'],
  cost: 'COST',
  value: 'VALUE',
  roi: 'ROI',
  times: (r: string) => `${r}x`,
  on: (a: string, c: string, v: string) => `${a} · ${c} cost · ${v} value`,
  off: (a: string) => `${a} is off the scale.`,
  empty: 'Put an agent on the scale.',
  cheer: 'Worth it!',
  poor: 'Costs more than it earns.',
}

export default words
