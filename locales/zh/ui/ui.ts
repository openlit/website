import type en from '../../en/ui/ui'

/** Same shape as locales/en/ui/ui.ts. */
const words: typeof en = {
  docs: '文档',
  howItWorks: '如何运作',
  atAGlance: '一览',
  whatsInside: '包含什么',
  questions: '常见问题',
  worksWellWith: '搭配使用',
  allFeatures: '全部功能',
  waitlistBlock: '加入 OpenLIT Cloud 候补名单',
  showAnswer: '查看答案',
  hideAnswer: '收起答案',
  answer: '答案',
  measures: 'OpenLIT 衡量什么',
  playScene: '和场景互动',
  agentConfirm: (what: string) => `一个 AI 智能体想要：${what}。允许吗？`,
}

export default words
