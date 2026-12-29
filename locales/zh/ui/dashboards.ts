import type en from '../../en/ui/dashboards'

/** Same shape as locales/en/ui/dashboards.ts. */
const words: typeof en = {
  play: '▶ 开始',
  playLabel: '玩“碰碰车”，仪表盘页的小游戏',
  filters: ['全部智能体', 'support-agent', 'checkout'],
  spend: (days: string) => `AI 花费 · ${days}`,
  tokens: (days: string) => `TOKEN · ${days}`,
  byModel: '按模型看花费',
  says: [
    (p: string) => `本周花费降了 ${p}。`,
    (p: string) => `客服花费降了 ${p}。`,
    (p: string) => `checkout 涨了 ${p}，留意。`,
  ],
  showing: (f: string, spend: string, up: boolean, p: string) =>
    `所有图表已切到 ${f}：本周 ${spend}，${up ? '涨了' : '降了'} ${p}。`,
}

export default words
