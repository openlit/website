import type en from '../../en/ui/dashboards'

/** Same shape as locales/en/ui/dashboards.ts. */
const words: typeof en = {
  play: '▶ 플레이',
  playLabel: '대시보드 페이지 게임, 범퍼카 플레이',
  filters: ['전체 에이전트', 'support-agent', 'checkout'],
  spend: (days: string) => `AI 지출 · ${days}`,
  tokens: (days: string) => `토큰 · ${days}`,
  byModel: '모델별 지출',
  says: [
    (p: string) => `이번 주 지출이 ${p} 줄었어요.`,
    (p: string) => `support 지출이 ${p} 줄었어요.`,
    (p: string) => `checkout이 ${p} 늘었네요. 흠.`,
  ],
  showing: (f: string, spend: string, up: boolean, p: string) =>
    `모든 차트를 ${f} 기준으로 바꿨습니다: 이번 주 ${spend}, ${p} ${up ? '증가' : '감소'}.`,
}

export default words
