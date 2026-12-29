import type en from '../../en/ui/roi-monitor'
import { numbers } from 'lib/i18n/numbers'

const n = numbers('ko')

/** Same shape as locales/en/ui/roi-monitor.ts. */
const words: typeof en = {
  channels: { Trace: '트레이스', Spend: '지출', ROI: 'ROI' },
  ch: 'CH',
  channelList: '모니터 채널',
  readsFrom: '데이터 출처',
  request: '요청',
  ask: '“환불은 언제 되나요?”',
  kinds: ['모델', '저장소', '도구', '에이전트'],
  metas: [
    '',
    `812 토큰 · ${n.usd(0.0031, 4)}`,
    `문서 6개 · ${n.ms(42)}`,
    n.ms(120),
    n.usd(0.0002, 4),
    `${n.compact(1100)} 토큰 · ${n.usd(0.004, 4)}`,
  ],
  byProvider: '제공업체별 지출 · 이번 달',
  whereToSave: '절감할 곳',
  perMonth: '/월',
  fixes: [
    ['예/아니요 판단은 gpt-4o → gpt-4o-mini', n.per(n.usdSigned(-2140), 'mo')],
    ['kb.refunds 조회 캐싱', n.per(n.usdSigned(-1320), 'mo')],
    [`${n.compact(8000)} 토큰 시스템 프롬프트 줄이기`, n.per(n.usdSigned(-850), 'mo')],
  ],
  stats: [
    { label: 'AI 도입 전 비용', note: '매달, 사람이 직접' },
    { label: 'AI 도입 후 비용', note: `${n.usd(12_840)} AI + 검토` },
    { label: 'ROI', note: '절감액 ÷ AI 지출' },
  ],
  weeks: 'AI 도입 전후 · 12주',
  before: '도입 전',
  withAi: '도입 후',
  byAgent: '에이전트별 ROI',
  saved: '이번 달 절감:',
  agents: '에이전트 3개',
}

export default words
