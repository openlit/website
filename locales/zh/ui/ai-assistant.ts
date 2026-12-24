import type en from '../../en/ui/ai-assistant'
import type { Numbers } from 'lib/i18n/numbers'

/** Same shape as locales/en/ui/ai-assistant.ts. */
const words: typeof en = {
  title: 'OPENLIT 助手',
  hello: '有问题尽管问，活儿也能替你干。',
  approve: '批准',
  approved: '已批准',
  asked: (q: string) => `你问：${q}`,
  waiting: '你批准之前，什么都不会改。',
  perAnswer: (c: string) => `本次回答 ${c}`,
  days: ['周一', '周二', '周三', '周四'],
  qs: (n: Numbers) => [
    {
      ask: '给 support 设个预算',
      answer: 'support-agent 占本周花费的一半。',
      propose: `给 support-agent 加每天 ${n.usd(50)} 的预算提醒？`,
      done: `提醒已开，到 ${n.usd(50)} 就响。`,
      made: `已批准。support-agent 有了每天 ${n.usd(50)} 的预算提醒。`,
    },
    {
      ask: '花费为什么突然涨了？',
      answer: '周二 gpt-4o 重试，token 翻了一倍。',
      propose: '在花费看板加一个按模型看重试的面板？',
      done: '面板已加到看板上。',
      made: '已批准。花费看板多了按模型看重试的面板。',
    },
    {
      ask: '试试更便宜的模型',
      answer: 'gpt-4o 的短回复可以换成 gpt-4o-mini。',
      propose: `把 ${n.int(200)} 条回复存成数据集并跑个实验？`,
      done: '数据集已存好，下一步测试。',
      made: `已批准。${n.int(200)} 条短回复已存为数据集。`,
    },
  ],
}

export default words
