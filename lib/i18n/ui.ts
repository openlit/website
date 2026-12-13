import { messages, type Locale } from './config'

/**
 * Fixed words the page templates use (section titles, links, buttons), in
 * every language. A page's own words live in data/<page>.ts and its .zh twin.
 */
const UI = messages({
  en: {
    docs: 'Docs',
    howItWorks: 'How it works',
    atAGlance: 'At a glance',
    whatsInside: 'What’s inside',
    questions: 'Questions',
    worksWellWith: 'Works well with',
    allFeatures: 'All features',
    waitlistBlock: 'Join the OpenLIT Cloud waitlist',
    showAnswer: 'Show answer',
    hideAnswer: 'Hide answer',
    answer: 'Answer',
    measures: 'What OpenLIT measures',
    playScene: 'Play with the scene',
    agentConfirm: (what: string) => `An AI agent wants to: ${what}. Allow it?`,
  },
  zh: {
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
  },
})

export function ui(locale: Locale) {
  return UI[locale]
}
