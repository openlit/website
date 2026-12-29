import type en from '../../en/ui/cf-why'
import { numbers } from 'lib/i18n/numbers'

const n = numbers('ko')

/** Same shape as locales/en/ui/cf-why.ts. */
const words: typeof en = {
  lead: 'OpenLIT 하나로',
  phrases: ['AI 비용을 한눈에', 'AI 가치를 숫자로', '낭비는 확실히 절감', '실행마다 비용 계산'],
  without: 'OpenLIT 없이는',
  withoutBody:
    '모델마다 얼마가 드는지는 이미 보입니다. 하지만 그 돈으로 무엇을 얻었는지는 아무도 답하지 못합니다. 그래서 예산 검토는 매번 감에 의존합니다.',
  withSide: 'OpenLIT을 쓰면',
  withBody:
    '에이전트마다 비용과 성과를 나란히 보여 줍니다. 처리한 티켓, 절약한 시간, 잡아낸 버그까지. 에이전트별 ROI를 재무팀이 인정하는 숫자로 확인하세요.',
  channel: '#ai-budget · 이번 주',
  unread: (n: number) => `읽지 않음 ${n}`,
  withoutList: 'OpenLIT이 없을 때 나오는 질문',
  withList: 'OpenLIT으로 확인하는 가치',
  alerts: [
    {
      tag: '재무',
      title: `“지난달 ${n.usdCompact(48_000)} 써서 얻은 게 뭐죠?”`,
      sub: '재무팀, #ai-budget',
    },
    {
      tag: 'P1',
      title: `support-bot: 지출 ${n.usdCompact(14_000)}, 가치는 알 수 없음`,
      sub: '대시보드에는 성과가 아니라 토큰만 보입니다.',
    },
    { tag: 'CFO', title: '“AI 예산, 연장할까요?”', sub: '경영진, #planning' },
    {
      tag: 'P2',
      title: '비용은 같은 에이전트 3개, 어느 쪽이 이득일까',
      sub: '사용량은 보이지만 수익은 안 보입니다.',
    },
    { tag: '재무', title: '“AI 지출 30% 줄이세요. 어디서요?”', sub: '재무팀, #ai-budget' },
    {
      tag: '운영',
      title: '“이 에이전트, 정말 시간을 아껴 주나요?”',
      sub: '고객지원 리드, #ai-budget',
    },
  ],
  saves: [
    {
      what: `티켓 ${n.int(3120)}건 해결`,
      where: `support-bot · 지출 ${n.usdCompact(4100)}`,
      amount: '4.8× ROI',
    },
    {
      what: '분석가 업무 410시간 절약',
      where: `rag-search · 지출 ${n.usdCompact(3600)}`,
      amount: '3.1× ROI',
    },
    {
      what: '출시 전 버그 96개 발견',
      where: `code-review · 지출 ${n.usdCompact(5100)}`,
      amount: '2.0× ROI',
    },
    {
      what: '더 저렴한 모델, 같은 답변',
      where: 'triage · OpenLIT이 발견',
      amount: n.per(n.usdSigned(-680), 'mo'),
    },
  ],
  wins: [
    { lead: '오늘 창출한 가치', money: true, base: 9840, step: 31, tail: '' },
    { lead: '오늘 계산한 실행', money: false, base: 48210, step: 23, tail: '건' },
    { lead: '매달 절감 가능', money: true, base: 4310, step: 3, tail: '' },
  ],
}

export default words
