import type en from '../../en/ui/ai-assistant'
import type { Numbers } from 'lib/i18n/numbers'

/** Same shape as locales/en/ui/ai-assistant.ts. */
const words: typeof en = {
  play: '▶ 开始',
  playLabel: '玩“拆迁机器人”，AI 助手小游戏',
  approve: '批准',
  approved: '已批准',
  waiting: '你批准之前，什么都不会改。',
  panels: {
    dashboard: '看板',
    budget: '预算',
    evaluation: '评估',
    alert: '告警',
    dataset: '数据集',
    experiment: '实验',
  },
  asks: (n: Numbers) => [
    {
      ask: '花费为什么突然涨了？',
      answer: '周二重试太多。做个图表？',
      done: '这下看清楚了。',
      made: '已批准。看板已就位。',
    },
    {
      ask: '别让客服超预算',
      answer: `每天上限 ${n.usd(50)}？`,
      done: '再也没有意外账单。',
      made: `已批准。每天 ${n.usd(50)} 的预算已就位。`,
    },
    {
      ask: '哪个智能体最常失败？',
      answer: '结账智能体。加个告警？',
      done: '出事我先知道。',
      made: '已批准。告警已就位。',
    },
    {
      ask: '试试更便宜的模型',
      answer: '先跑个实验？',
      done: '让数据说话。',
      made: '已批准。实验已就位。',
    },
  ],
}

export default words
