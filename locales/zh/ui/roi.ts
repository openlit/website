import type en from '../../en/ui/roi'

/** Same shape as locales/en/ui/roi.ts. */
const words: typeof en = {
  agents: ['客服智能体', '退款智能体', '文案写手', '结账助手'],
  cost: '成本',
  value: '价值',
  roi: 'ROI',
  times: (r: string) => `${r}倍`,
  on: (a: string, c: string, v: string) => `${a} · 成本 ${c} · 价值 ${v}`,
  cheer: '值了！',
  poor: '花的比赚的多。',
  play: '▶ 开始',
  playLabel: '玩“平衡点”，ROI 页面的小游戏',
}

export default words
