import type en from '../../en/ui/ui'

/** Same shape as locales/en/ui/ui.ts. */
const words: typeof en = {
  docs: '문서',
  howItWorks: '작동 방식',
  atAGlance: '한눈에 보기',
  whatsInside: '주요 구성',
  questions: '자주 묻는 질문',
  worksWellWith: '함께 쓰면 좋은 기능',
  allFeatures: '전체 기능',
  waitlistBlock: 'OpenLIT Cloud 대기자 등록',
  showAnswer: '답변 보기',
  hideAnswer: '답변 접기',
  answer: '답변',
  measures: 'OpenLIT이 측정하는 것',
  playScene: '장면 직접 움직여 보기',
  agentConfirm: (what: string) => `AI 에이전트가 다음 작업을 요청합니다: ${what}. 허용할까요?`,
}

export default words
