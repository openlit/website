import type en from '../../en/ui/dashboards'

/** Same shape as locales/en/ui/dashboards.ts. */
const words: typeof en = {
  filters: ['전체 에이전트', 'support-agent', 'checkout'],
  change: '차트 바꾸기',
  spend: (days: string) => `AI 지출 · ${days}`,
  byAgent: '에이전트별 지출',
  tokens: (days: string) => `토큰 · ${days}`,
  byModel: '모델별 지출',
  peak: (v: string) => `최고 ${v}`,
  delta: (v: string) => `지난주 대비 ${v}`,
  says: [
    (p: string) => `이번 주 지출이 ${p} 줄었어요.`,
    (p: string) => `support 지출이 ${p} 줄었어요.`,
    (p: string) => `checkout이 ${p} 늘었네요. 흠.`,
  ],
  showing: (f: string, spend: string, up: boolean, p: string) =>
    `모든 화면을 ${f} 기준으로 바꿨습니다: 이번 주 ${spend}, ${p} ${up ? '증가' : '감소'}.`,
  modes: ['막대', '가로 막대', '표'],
  newChart: '숫자는 그대로, 차트만 새로.',
  changed: (mode: string) => `에이전트별 지출 차트 형식: ${mode}.`,
}

export default words
