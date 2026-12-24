import type en from '../../en/ui/dashboards'

/** Same shape as locales/en/ui/dashboards.ts. */
const words: typeof en = {
  filters: ['全部智能体', 'support-agent', 'checkout'],
  change: '换个图表',
  spend: (days: string) => `AI 花费 · ${days}`,
  byAgent: '按智能体看花费',
  tokens: (days: string) => `TOKEN · ${days}`,
  byModel: '按模型看花费',
  peak: (v: string) => `峰值 ${v}`,
  delta: (v: string) => `比上周 ${v}`,
  says: [
    (p: string) => `本周花费降了 ${p}。`,
    (p: string) => `客服花费降了 ${p}。`,
    (p: string) => `checkout 涨了 ${p}，留意。`,
  ],
  showing: (f: string, spend: string, up: boolean, p: string) =>
    `所有屏幕已切到 ${f}：本周 ${spend}，${up ? '涨了' : '降了'} ${p}。`,
  modes: ['柱状图', '条形图', '表格'],
  newChart: '数据没变，换了个图。',
  changed: (mode: string) => `按智能体看花费，现在是${mode}。`,
}

export default words
