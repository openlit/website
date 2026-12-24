import type en from '../../en/ui/cf-team'

/** Same shape as locales/en/ui/cf-team.ts. */
const words: typeof en = {
  cells: [
    { title: '每次运行的成本', body: '每次调用精确到分，可按模型、智能体、团队和客户拆分。' },
    {
      title: '每个结果的价值',
      body: '把每次运行和它的成果挂钩：关掉一张工单、省下一小时、推进一笔交易。',
    },
    { title: '每个智能体的 ROI', body: '每个智能体的花费对照价值，哪些值回票价，一目了然。' },
    { title: '用 AI 之前与之后', body: '同一项任务，人工做花多少，AI 做花多少，放在一起比。' },
    {
      title: '哪里能省',
      body: '答案相同的更便宜模型、缓存、失控的循环：一一找出，算好价格。',
    },
    { title: '预算与告警', body: '为每个智能体或团队设定预算，超支之前就提醒你。' },
    { title: '财务信得过的报告', body: '按团队和智能体出月度 ROI，直接用于预算评审。' },
    {
      title: '数据始终归你',
      body: '自行部署，或在数据现有的位置直接读取。数据不会离开你的基础设施。',
    },
  ],
  steps: ['1. 智能体运行', '2. 我们为调用定价', '3. 关联到成果', '4. 每个智能体的 ROI'],
  bring: '你只需提供',
  data: '你的数据。',
  dataBody: 'AI 调用记录在哪里，就从哪里读。不用迁移，不用改代码：',
  sdk: '或者接入一行 OpenLIT SDK',
}

export default words
