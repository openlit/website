import type {
  HOME_CTA as EnCta,
  HOME_FAQ as EnFaq,
  HOME_HERO as EnHero,
  HOME_PILLARS as EnPillars,
  HOME_SCHEMA as EnSchema,
  HOME_SECTIONS as EnSections,
  HOME_STATS as EnStats,
} from '@/data/home'

/**
 * The home page's words in Korean (/ko). Same shape as data/home.ts; written
 * for Korean readers, not word for word.
 */

export const HOME_TITLE: string = '모든 AI 에이전트의 비용과 ROI'

export const HOME_DESCRIPTION: string =
  'OpenLIT은 AI 비용과 ROI를 측정합니다. 에이전트 실행당 비용, 성과당 가치, 에이전트별 ROI를 확인해 낭비되는 AI 지출을 줄이고 재무팀에 가치를 보여 주세요.'

export const HOME_DEFINITION: string =
  'OpenLIT은 AI 비용·ROI 플랫폼입니다. 모든 AI 에이전트 실행의 비용을 계산하고, 실행이 만든 성과와 연결해 에이전트별 ROI를 보여 줍니다. 팀은 낭비되는 AI 지출을 줄이고, 계속 쓰는 AI의 가치를 증명할 수 있습니다.'

export const HOME_KEYWORDS: string[] = [
  'AI 비용',
  'AI ROI',
  'AI 투자 대비 효과',
  'AI ROI 측정',
  'AI 비용 관리',
  'AI 비용 절감',
  'AI 비용 최적화',
  'AI 에이전트 비용',
  'AI 에이전트 ROI',
  'AI 예산 관리',
  'AI FinOps',
  'LLM 비용 추적',
  'LLM 비용 절감',
]

export const HOME_APP_CATEGORY: string = 'AI 에이전트를 위한 비용·ROI 플랫폼'

/** data/home.ts HOME_FEATURE_LIST, in the same order. */
export const HOME_FEATURE_LIST: string[] = [
  'AI 에이전트별 비용, 가치, ROI',
  '캐싱, 예산, 폴백을 갖춘 AI 게이트웨이',
  '실행을 디버깅하고 대시보드, 평가, 알림을 만들어 주는 AI 어시스턴트',
  '모든 모델·도구 호출의 비용을 보여 주는 에이전트 실행 탐색기',
  '에이전트, 모델, 팀, 고객별 AI 비용 대시보드',
  '토픽: 사용자가 AI에 묻는 내용과 토픽별 비용',
  '금액순으로 정리하고 배포 전에 테스트하는 비용 절감안',
  'Slack, Teams, PagerDuty, 이메일로 보내는 AI 비용 알림',
  '프리셋 42개를 갖춘 LLM 평가',
  '품질과 비용을 기준선과 비교하는 실험',
  '운영 트래픽으로 만드는 테스트 데이터셋',
  '모든 에이전트가 함께 쓰는 스킬, 프롬프트, MCP 서버',
  'ClickHouse, Grafana Tempo, Prometheus, Loki를 제자리에서 읽기',
]

/** data/home.ts HOME_SCHEMA: the site-wide JSON-LD on /ko pages. */
export const HOME_SCHEMA: typeof EnSchema = {
  knowsAbout: [
    'AI 비용과 ROI',
    'AI ROI 측정',
    'AI 비용 관리',
    'AI 지출 최적화',
    'AI FinOps',
    'AI 에이전트 비용 추적',
    'LLM 비용 추적',
    'AI 게이트웨이',
    'AI 에이전트 관측 가능성',
    'LLM 관측 가능성',
    'LLM 평가',
    '프롬프트 관리',
  ],
  alternateName: [
    'OpenLIT AI 비용·ROI 플랫폼',
    'OpenLIT AI 게이트웨이',
    'OpenLIT AI 에이전트 관측 가능성 플랫폼',
    'OpenLIT LLM 관측 가능성 플랫폼',
  ],
  docsName: 'OpenLIT 문서',
  founderTitle: '창업자',
}

export const HOME_HERO: typeof EnHero = {
  line: '같은 에이전트, 더 적은 비용.',
  pixel: '더 높은 ROI',
}

export const HOME_SECTIONS: typeof EnSections = {
  monitor: { title: '실행마다 비용과 가치' },
  stats: { title: '팀이 얻은 변화' },
  why: { title: '왜 OpenLIT인가' },
  team: {
    title: '모든 팀을 위해',
    sub: '두 명뿐인 스타트업부터 글로벌 대기업까지.',
  },
  faq: { title: '자주 묻는 질문' },
}

export const HOME_STATS: typeof EnStats = [
  {
    value: '47%',
    tag: 'ROI',
    meter: 47,
    label: '모든 실행을 성과와 연결한 뒤 높아진 AI 에이전트별 ROI',
  },
  {
    value: '24%',
    tag: '비용',
    meter: 24,
    label: '첫 번째 절감 작업 후 줄어든 에이전트 실행당 비용',
  },
  {
    value: '86%',
    tag: '낭비',
    meter: 86,
    label: '아무 성과 없는 실행에 낭비되던 AI 지출 감소',
  },
]

export const HOME_PILLARS: typeof EnPillars = [
  {
    title: '있는 데이터 그대로',
    body: 'AI 호출을 이미 기록하고 있나요? 쓰던 저장소를 연결하세요. 옮길 것도, 다시 짤 코드도 없습니다.',
  },
  {
    title: '또는 몇 분 만에 연동',
    body: 'SDK 한 줄을 추가하거나 호출을 게이트웨이로 보내세요. 첫날부터 모든 호출의 비용이 계산됩니다.',
  },
  {
    title: '가치는 OpenLIT이 측정',
    body: '에이전트마다 얼마를 쓰고 무엇을 돌려주는지, AI 지출을 어디서 줄일지 대신 계산해 드립니다.',
  },
]

export const HOME_FAQ: typeof EnFaq = [
  {
    q: 'AI ROI는 어떻게 측정하나요?',
    a: 'AI ROI는 에이전트별로 측정합니다. 실행마다 든 비용을 더한 다음, 처리한 티켓, 절약한 시간, 발굴한 유효 리드처럼 그 실행이 만든 성과를 연결합니다. OpenLIT은 실제로 지불하는 단가로 모든 실행의 비용을 계산하고, 성과마다 가치를 정할 수 있게 해 줍니다. 그리고 에이전트, 팀, 고객별로 가치를 비용으로 나눕니다. 그래서 ROI는 추정치가 아니라 직접 확인할 수 있는 숫자가 됩니다.',
  },
  {
    q: 'OpenLIT은 에이전트 실행 비용을 어떻게 계산하나요?',
    a: '실행에 포함된 모든 모델 호출, 도구 호출, 재시도의 비용을 토큰 수와 제공업체 단가로 계산합니다. 따로 적용받는 할인도 반영하며, 이를 모두 더하면 에이전트 실행 한 번의 비용이 됩니다. OpenLIT은 ClickHouse, Grafana, Prometheus에 이미 기록된 AI 호출을 읽거나, OpenLIT SDK 한 줄로 호출을 받아 옵니다.',
  },
  {
    q: '품질을 유지하면서 AI 지출을 줄이려면 어떻게 해야 하나요?',
    a: '더 저렴한 모델로도 같은 답변이 나오는 실행, 캐싱할 수 있는 호출, 폭주하는 루프를 찾으세요. OpenLIT은 이런 항목을 하나하나 표시하고 금액까지 계산하므로, 바꾸기 전에 매달 얼마를 아낄 수 있는지 알 수 있습니다. 바꾼 뒤에는 에이전트별 ROI로 품질이 유지됐는지 확인합니다.',
  },
  {
    q: 'AI 비용을 측정하려면 데이터를 옮겨야 하나요?',
    a: '아니요. OpenLIT은 AI 호출이 이미 쌓이는 곳에서 바로 읽기 때문에 데이터를 옮기거나 코드를 다시 짤 필요가 없습니다. 지금 쓰는 저장소를 연결하세요. 아직 호출을 기록하는 곳이 없다면 OpenLIT SDK 한 줄만 추가하면 됩니다. 저장소에 있던 과거 기록도 처음부터 비용과 ROI에 반영됩니다.',
  },
  {
    q: 'AI 에이전트가 예산을 넘지 않게 하려면 어떻게 하나요?',
    a: '에이전트, 팀, 고객마다 월간 AI 예산을 정하면 OpenLIT이 실행 단위로 지출을 추적합니다. 청구서가 온 뒤가 아니라 예산이 바닥나기 전에 알려 드립니다. 어떤 에이전트와 모델이 지출을 끌어올리는지도 보여 주므로, 한도를 걸거나 더 저렴한 모델로 돌리거나 원인이 된 루프를 고칠 수 있습니다.',
  },
  {
    q: 'OpenLIT 요금은 얼마인가요?',
    a: 'OpenLIT 셀프 호스팅은 무료이며 사용자 수나 사용량 제한이 없습니다. Enterprise Edition은 규모가 큰 조직을 위해 RBAC, 감사 로그 같은 관리 기능을 더합니다. 완전 호스팅 버전인 OpenLIT Cloud는 곧 출시됩니다. 대기자 명단에 등록하면 오픈 당일 소식과 요금을 받아 볼 수 있습니다.',
  },
]

export const HOME_CTA: typeof EnCta = {
  title: '우리 AI의 가치를 확인하세요',
  body: 'OpenLIT Cloud가 곧 출시됩니다. 대기자로 등록하면 오픈하는 날 알려 드립니다.',
  waitlist: '대기자 등록',
  strip: [
    '센트 단위까지 보는 에이전트 실행당 비용',
    '성과당 가치',
    '에이전트별 ROI',
    'AI 도입 전과 후',
    'AI 지출을 줄일 곳',
    '초과하기 전에 챙기는 AI 예산',
    '재무팀이 믿는 ROI 보고서',
  ],
}
