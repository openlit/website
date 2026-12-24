import { sentence, type Competitor, type CompetitorCopy } from '@/data/comparisons'

/**
 * The /compare pages in Korean (/ko/compare/<slug>), keyed by slug. Same shape
 * and same facts as data/comparisons.ts: every category and feature row in the
 * same order. Product and company names stay as they are.
 */

/** Rows several comparisons share, in Korean. */
const ROWS = {
  license: '라이선스',
  selfHost: '셀프 호스팅 가능',
  cloud: '관리형 클라우드',
  tokens: '토큰 사용량 추적',
  cost: '요청당 비용',
  runCost: '에이전트 실행당 비용',
  roi: '에이전트별 ROI(비용 대비 성과 가치)',
  savings: '금액순으로 정리한 절감안',
  pricing: '모델 단가 직접 설정',
  latency: '지연 시간 / p95 메트릭',
  logging: '프롬프트·응답 로깅',
  sdk60: '60개 이상의 LLM, 프레임워크, 벡터 DB를 SDK로 자동 계측',
  broad: '폭넓은 LLM·프레임워크 자동 계측',
  stores: '쓰던 저장소와 연동(ClickHouse, Tempo, Prometheus, Loki)',
  gateway: '예산, 캐싱, 폴백을 갖춘 게이트웨이',
  prompts: '프롬프트 관리(버전 관리)',
  agentView: '에이전트 그래프와 대화 보기',
  evals: '평가',
  judge: '평가(LLM 심사)',
  experiments: '실험과 데이터셋',
  orgs: '조직 관리',
  grafana: 'Grafana 대시보드 가져오기',
}

const CATEGORY = {
  roi: '비용과 ROI',
  deploy: '배포',
  tracing: '트레이싱',
  gateway: '게이트웨이',
  quality: '품질',
  teams: '팀',
  pricing: '가격',
}

const PER_TRACE = '트레이스당'
const CLOUD_ENT = 'Cloud와 Enterprise'
const WAITLIST = '대기자 등록 중'
const PRESETS = '프리셋 42개'
const PROPRIETARY = '독점 라이선스'
const READ_STORES =
  'ClickHouse, Tempo, Prometheus, Loki에 이미 저장된 텔레메트리를 바로 읽고 싶을 때'

export const COMPETITOR_WORDS: Record<string, CompetitorCopy> = {
  'openlit-vs-langfuse': {
    name: 'Langfuse',
    tagline: 'OpenLIT vs Langfuse',
    description:
      'OpenLIT vs Langfuse: 둘 다 무료로 셀프 호스팅할 수 있습니다. OpenLIT은 에이전트별 비용과 ROI, 게이트웨이, 가드레일, 실험을 더합니다. 기능과 맞는 경우를 비교하세요.',
    heroHeadline: 'OpenLIT vs Langfuse: 에이전트별 ROI를 보여 주는 Langfuse 대안',
    heroSubheadline:
      '둘 다 LLM 앱을 추적하고, 평가를 실행하고, 무료로 셀프 호스팅할 수 있습니다. Langfuse는 트레이싱, 프롬프트, 주석 작업에 중심을 둡니다. OpenLIT은 모든 에이전트 실행의 비용을 계산하고 그 성과와 연결해 에이전트별 ROI를 보여 주며, 게이트웨이, 평가, 실험, 데이터셋을 기본으로 갖췄습니다. 아래에서 자세히 비교합니다.',
    features: [
      {
        category: CATEGORY.roi,
        features: [
          { name: ROWS.cost, openlit: true, competitor: true },
          { name: ROWS.runCost, openlit: true, competitor: PER_TRACE },
          { name: ROWS.roi, openlit: true, competitor: false },
          { name: ROWS.savings, openlit: CLOUD_ENT, competitor: false },
          { name: ROWS.pricing, openlit: true, competitor: false },
        ],
      },
      {
        category: CATEGORY.deploy,
        features: [
          { name: ROWS.license, openlit: 'Apache 2.0', competitor: 'MIT(코어) + EE(엔터프라이즈)' },
          { name: ROWS.selfHost, openlit: true, competitor: true },
          { name: ROWS.cloud, openlit: WAITLIST, competitor: true },
          { name: ROWS.stores, openlit: true, competitor: false },
        ],
      },
      {
        category: CATEGORY.tracing,
        features: [
          { name: ROWS.tokens, openlit: true, competitor: true },
          { name: ROWS.latency, openlit: true, competitor: true },
          { name: ROWS.logging, openlit: true, competitor: true },
          { name: '스트리밍 지원', openlit: true, competitor: true },
          { name: ROWS.sdk60, openlit: true, competitor: '서드파티 SDK나 수동 계측에 의존' },
        ],
      },
      {
        category: CATEGORY.gateway,
        features: [
          { name: ROWS.gateway, openlit: true, competitor: false },
          { name: '가드레일', openlit: '게이트웨이에서 제공', competitor: false },
        ],
      },
      {
        category: CATEGORY.quality,
        features: [
          { name: ROWS.prompts, openlit: true, competitor: true },
          { name: ROWS.evals, openlit: PRESETS, competitor: true },
          { name: ROWS.experiments, openlit: true, competitor: true },
        ],
      },
      {
        category: CATEGORY.teams,
        features: [
          { name: ROWS.orgs, openlit: true, competitor: true },
          { name: ROWS.grafana, openlit: true, competitor: false },
        ],
      },
    ],
    summary: {
      chooseOpenlit: [
        '트레이스당 비용뿐 아니라 에이전트 실행당 비용과 에이전트별 ROI가 필요할 때',
        '텔레메트리를 ClickHouse, Tempo, Prometheus, Loki 등 이미 있는 곳에서 읽고 싶을 때',
        '예산, 캐싱, 폴백, 가드레일을 갖춘 게이트웨이를 트레이스와 함께 쓰고 싶을 때',
        '무료 셀프 호스팅 에디션에서 평가, 실험, 데이터셋까지 쓰고 싶을 때',
      ],
      chooseCompetitor: [
        '오늘 바로 가입할 수 있는 관리형 클라우드가 필요할 때(OpenLIT Cloud는 대기자 등록 중)',
        '주된 업무가 사람의 주석, 라벨링, 피드백 루프를 중심으로 돌아갈 때',
      ],
    },
  },
  'openlit-vs-helicone': {
    name: 'Helicone',
    tagline: 'OpenLIT vs Helicone',
    description:
      'OpenLIT vs Helicone: 에이전트별 비용과 ROI, 평가, 실험을 갖춘 Helicone 대안입니다. SDK 기반이라 프록시가 필요 없고 무료로 셀프 호스팅합니다. 어떤 도구가 맞는지 확인하세요.',
    heroHeadline: 'OpenLIT vs Helicone: 모든 에이전트 실행의 비용을 계산하는 Helicone 대안',
    heroSubheadline:
      'Helicone은 지나가는 요청을 기록하는 게이트웨이입니다. OpenLIT은 SDK, 자체 게이트웨이, 이미 운영 중인 저장소를 통해 모든 호출과 에이전트 실행의 비용을 계산하고, 실행마다 성과를 연결해 에이전트별 ROI를 보여 줍니다. 아래에서 자세히 비교합니다.',
    features: [
      {
        category: CATEGORY.deploy,
        features: [
          { name: ROWS.license, openlit: 'Apache 2.0', competitor: 'Apache 2.0' },
          { name: ROWS.selfHost, openlit: true, competitor: true },
          { name: '프록시 없이 작동', openlit: true, competitor: false },
          { name: 'SDK 기반 계측', openlit: true, competitor: false },
          { name: ROWS.stores, openlit: true, competitor: false },
        ],
      },
      {
        category: CATEGORY.roi,
        features: [
          { name: ROWS.cost, openlit: true, competitor: true },
          { name: ROWS.runCost, openlit: true, competitor: '요청 또는 세션당' },
          { name: ROWS.roi, openlit: true, competitor: false },
          { name: ROWS.savings, openlit: CLOUD_ENT, competitor: false },
          { name: ROWS.pricing, openlit: true, competitor: false },
        ],
      },
      {
        category: CATEGORY.tracing,
        features: [
          { name: ROWS.tokens, openlit: true, competitor: true },
          { name: ROWS.latency, openlit: true, competitor: true },
          { name: ROWS.logging, openlit: true, competitor: true },
          { name: ROWS.sdk60, openlit: true, competitor: 'OpenAI 호환 엔드포인트만' },
        ],
      },
      {
        category: CATEGORY.gateway,
        features: [
          { name: 'OpenAI·Anthropic 호환 게이트웨이', openlit: true, competitor: true },
          { name: '요청 캐싱', openlit: true, competitor: true },
          { name: '속도 제한과 키 관리', openlit: true, competitor: true },
        ],
      },
      {
        category: CATEGORY.quality,
        features: [
          { name: ROWS.prompts, openlit: true, competitor: true },
          { name: ROWS.evals, openlit: PRESETS, competitor: '기본' },
        ],
      },
      {
        category: CATEGORY.teams,
        features: [
          { name: ROWS.orgs, openlit: true, competitor: true },
          { name: ROWS.grafana, openlit: true, competitor: false },
        ],
      },
    ],
    summary: {
      chooseOpenlit: [
        '요청당 비용뿐 아니라 에이전트 실행당 비용과 에이전트별 ROI가 필요할 때',
        '모든 호출을 프록시로 보내지 않고도 측정하고 싶을 때',
        'OpenAI와 호환되지 않는 API(Anthropic 네이티브 SDK, Bedrock, Vertex AI 등)를 쓸 때',
        '평가, 실험, 데이터셋을 비용 데이터와 함께 보고 싶을 때',
        READ_STORES,
      ],
      chooseCompetitor: [
        '제공업체 base URL만 바꿔 요청을 기록하는 게이트웨이면 충분할 때',
        '팀이 이미 트래픽을 Helicone으로 보내고 있을 때',
        '게이트웨이를 직접 운영하기보다 호스팅된 것을 쓰고 싶을 때',
      ],
    },
  },
  'openlit-vs-langsmith': {
    name: 'LangSmith',
    tagline: 'OpenLIT vs LangSmith',
    description:
      'OpenLIT vs LangSmith: Apache 2.0 라이선스로 셀프 호스팅하는 LangSmith 대안입니다. 트레이싱, 에이전트별 비용과 ROI, 평가, 프롬프트 관리, 가격, 종속성을 비교하세요.',
    heroHeadline: 'OpenLIT vs LangSmith: 에이전트별 ROI를 보여 주는 셀프 호스팅 LangSmith 대안',
    heroSubheadline:
      'LangSmith는 LangChain의 독점 트레이싱·평가 플랫폼입니다. OpenLIT은 어떤 프레임워크나 제공업체와도 작동하고, Apache 2.0 라이선스로 무료 셀프 호스팅되며, 에이전트 실행마다 드는 비용과 돌아오는 가치를 보여 줍니다. 아래에서 자세히 비교합니다.',
    features: [
      {
        category: CATEGORY.deploy,
        features: [
          { name: ROWS.license, openlit: 'Apache 2.0', competitor: PROPRIETARY },
          { name: ROWS.selfHost, openlit: true, competitor: 'Enterprise 요금제만' },
          {
            name: '프레임워크에 구애받지 않음',
            openlit: true,
            competitor: 'LangChain 네이티브, 나머지는 SDK로',
          },
          { name: ROWS.stores, openlit: true, competitor: false },
        ],
      },
      {
        category: CATEGORY.roi,
        features: [
          { name: ROWS.cost, openlit: true, competitor: true },
          { name: ROWS.runCost, openlit: true, competitor: PER_TRACE },
          { name: ROWS.roi, openlit: true, competitor: false },
          { name: ROWS.savings, openlit: CLOUD_ENT, competitor: false },
          { name: ROWS.pricing, openlit: true, competitor: false },
        ],
      },
      {
        category: CATEGORY.tracing,
        features: [
          { name: ROWS.tokens, openlit: true, competitor: true },
          { name: ROWS.latency, openlit: true, competitor: true },
          { name: ROWS.logging, openlit: true, competitor: true },
          { name: ROWS.sdk60, openlit: true, competitor: '주로 LangChain 래퍼를 통해' },
        ],
      },
      {
        category: CATEGORY.quality,
        features: [
          { name: ROWS.prompts, openlit: true, competitor: true },
          { name: ROWS.evals, openlit: PRESETS, competitor: true },
          {
            name: '프롬프트 플레이그라운드',
            openlit: '모델 최대 4개를 나란히',
            competitor: true,
          },
          { name: '평가용 데이터셋 관리', openlit: true, competitor: true },
          { name: ROWS.gateway, openlit: true, competitor: false },
        ],
      },
      {
        category: CATEGORY.pricing,
        features: [
          {
            name: '무료 티어',
            openlit: '트레이스 무제한(셀프 호스팅)',
            competitor: '월 트레이스 5,000개',
          },
          { name: '신용카드 없이 시작', openlit: true, competitor: false },
          { name: '무료 셀프 호스팅', openlit: true, competitor: false },
          {
            name: '데이터 소유권',
            openlit: '완전 소유(셀프 호스팅)',
            competitor: 'LangChain 클라우드',
          },
        ],
      },
    ],
    summary: {
      chooseOpenlit: [
        'LangChain을 쓰지 않고, 어떤 프레임워크나 제공업체와도 맞는 트레이싱이 필요할 때',
        'Enterprise 요금제 없이 데이터 보호, 규정 준수, 비용 관리를 위해 셀프 호스팅해야 할 때',
        '재무팀에 AI의 수익을 보여 줄 에이전트 실행당 비용과 에이전트별 ROI가 필요할 때',
        '자체 인프라에서 라이선스 비용 없이 트레이스를 무제한으로 쓰고 싶을 때',
        READ_STORES,
      ],
      chooseCompetitor: [
        '에이전트를 LangChain이나 LangGraph로 만들었고, 프레임워크가 알아서 트레이싱을 설정해 주길 원할 때',
        'LangChain 앱에 LangSmith의 프롬프트 플레이그라운드와 데이터셋을 쓰고 싶을 때',
        '플랫폼을 직접 운영하기보다 관리형 클라우드 서비스를 원할 때',
      ],
    },
  },
  'openlit-vs-datadog': {
    name: 'Datadog LLM Observability',
    tagline: 'OpenLIT vs Datadog LLM Observability',
    description:
      'OpenLIT vs Datadog LLM Observability: 모든 에이전트 실행의 비용을 계산하고 에이전트별 ROI, 평가, 가드레일까지 확인하세요. Apache 2.0 라이선스로 무료 셀프 호스팅됩니다.',
    heroHeadline: 'OpenLIT vs Datadog: 에이전트별 ROI를 보여 주는 Datadog LLM Observability 대안',
    heroSubheadline:
      'Datadog은 범용 관측 가능성 플랫폼이며, LLM 모니터링은 Datadog을 이미 쓰고 있어야 하는 유료 부가 기능입니다. OpenLIT은 AI 비용과 ROI를 위해 만들었습니다. 모든 에이전트 실행의 비용을 계산하고, 에이전트별 ROI를 보여 주며, 무료로 셀프 호스팅할 수 있습니다. 아래에서 자세히 비교합니다.',
    features: [
      {
        category: CATEGORY.deploy,
        features: [
          { name: ROWS.license, openlit: 'Apache 2.0', competitor: PROPRIETARY },
          { name: ROWS.selfHost, openlit: true, competitor: false },
          { name: 'AI 비용과 ROI 전용 설계', openlit: true, competitor: false },
          { name: '무료 셀프 호스팅', openlit: true, competitor: false },
          { name: ROWS.stores, openlit: true, competitor: false },
        ],
      },
      {
        category: CATEGORY.roi,
        features: [
          { name: ROWS.cost, openlit: true, competitor: true },
          { name: ROWS.runCost, openlit: true, competitor: PER_TRACE },
          { name: ROWS.roi, openlit: true, competitor: false },
          { name: ROWS.savings, openlit: CLOUD_ENT, competitor: false },
          { name: ROWS.pricing, openlit: true, competitor: false },
        ],
      },
      {
        category: CATEGORY.tracing,
        features: [
          { name: ROWS.tokens, openlit: true, competitor: true },
          { name: ROWS.latency, openlit: true, competitor: true },
          { name: ROWS.logging, openlit: true, competitor: true },
          { name: ROWS.sdk60, openlit: true, competitor: '기본 지원 LLM 제공업체가 제한적' },
        ],
      },
      {
        category: '품질과 제어',
        features: [
          { name: ROWS.prompts, openlit: true, competitor: false },
          { name: ROWS.evals, openlit: PRESETS, competitor: '기본(LLM 심사)' },
          { name: ROWS.gateway, openlit: true, competitor: false },
          {
            name: '바로 쓰는 AI 비용 대시보드',
            openlit: true,
            competitor: '설정 / 부가 기능 필요',
          },
          { name: '인프라 + APM + LLM 통합 관측', openlit: false, competitor: true },
        ],
      },
      {
        category: CATEGORY.pricing,
        features: [
          { name: '무료 셀프 호스팅', openlit: true, competitor: false },
          { name: '호스트당 에이전트 요금 없음', openlit: true, competitor: false },
          { name: '사용량 기반 과금 없음(셀프 호스팅)', openlit: true, competitor: false },
          {
            name: 'LLM 관측 가능성 비용',
            openlit: '$0(셀프 호스팅)',
            competitor: 'Datadog 구독에 더해 사용량만큼 내는 유료 부가 기능',
          },
        ],
      },
    ],
    summary: {
      chooseOpenlit: [
        '범용 APM 플랫폼 비용을 내지 않고 에이전트별 AI 비용과 ROI를 보고 싶을 때',
        '데이터 보호나 규정 준수를 위해, 또는 호스트당·사용량 요금을 피하려고 셀프 호스팅해야 할 때',
        '프롬프트, 평가, 실험, 게이트웨이를 비용 데이터와 같은 제품에서 쓰고 싶을 때',
        '업체 계약 없이 계속 직접 운영할 수 있는 Apache 2.0 플랫폼을 원할 때',
        READ_STORES,
      ],
      chooseCompetitor: [
        '이미 Datadog을 쓰고 있어 LLM 트레이스를 APM, 로그, 인프라와 같은 계정에서 보고 싶을 때',
        'SOC 2와 HIPAA를 충족하고 지원 계약을 맺을 수 있는 호스팅 업체가 필요할 때',
        '쓰던 플랫폼 하나에서 LLM, APM, 인프라, 로그 알림을 통합하고 싶을 때',
      ],
    },
  },
  'openlit-vs-arize-phoenix': {
    name: 'Arize Phoenix',
    tagline: 'OpenLIT vs Arize Phoenix',
    description:
      'OpenLIT vs Arize Phoenix: Apache 2.0 라이선스의 Phoenix 대안입니다. 셀프 호스팅 트레이스, 에이전트별 비용과 ROI, 평가, 프롬프트, 가드레일, 게이트웨이를 제공합니다.',
    heroHeadline: 'OpenLIT vs Arize Phoenix: 에이전트별 비용과 ROI를 보여 주는 Phoenix 대안',
    heroSubheadline:
      '둘 다 LLM 앱을 추적하고, 평가를 실행하고, 셀프 호스팅할 수 있습니다. OpenLIT은 Apache 2.0 라이선스이며, 모든 에이전트 실행의 비용을 계산하고, 에이전트별 ROI를 보여 주고, 게이트웨이, 실험, 데이터셋을 더합니다. Phoenix는 Elastic License 2.0으로 제공되며 OpenInference 트레이싱과 평가 워크플로에 중심을 둡니다. 아래에서 자세히 비교합니다.',
    features: [
      {
        category: CATEGORY.deploy,
        features: [
          { name: ROWS.license, openlit: 'Apache 2.0', competitor: 'Elastic License 2.0' },
          { name: ROWS.selfHost, openlit: true, competitor: true },
          { name: ROWS.cloud, openlit: WAITLIST, competitor: true },
          { name: ROWS.stores, openlit: true, competitor: false },
        ],
      },
      {
        category: CATEGORY.roi,
        features: [
          { name: ROWS.cost, openlit: true, competitor: true },
          { name: ROWS.runCost, openlit: true, competitor: PER_TRACE },
          { name: ROWS.roi, openlit: true, competitor: false },
          { name: ROWS.savings, openlit: CLOUD_ENT, competitor: false },
        ],
      },
      {
        category: CATEGORY.tracing,
        features: [
          { name: ROWS.tokens, openlit: true, competitor: true },
          { name: ROWS.latency, openlit: true, competitor: true },
          { name: ROWS.logging, openlit: true, competitor: true },
          { name: ROWS.broad, openlit: true, competitor: true },
          { name: ROWS.agentView, openlit: true, competitor: '트레이스로 확인' },
        ],
      },
      {
        category: CATEGORY.quality,
        features: [
          { name: ROWS.prompts, openlit: true, competitor: '평가 / 플레이그라운드 중심' },
          { name: ROWS.judge, openlit: true, competitor: true },
          { name: ROWS.experiments, openlit: true, competitor: true },
          { name: ROWS.gateway, openlit: true, competitor: false },
        ],
      },
    ],
    summary: {
      chooseOpenlit: [
        '규정 준수나 재배포를 위해 Elastic License 2.0이 아니라 Apache 2.0이 필요할 때',
        '트레이스와 평가 점수뿐 아니라 에이전트 실행당 비용과 에이전트별 ROI가 필요할 때',
        '예산, 캐싱, 가드레일을 갖춘 게이트웨이를 같은 제품에서 쓰고 싶을 때',
        READ_STORES,
      ],
      chooseCompetitor: [
        '법무팀이 Elastic License 2.0을 받아들일 수 있고 Phoenix의 트레이싱과 평가 도구를 원할 때',
        '워크플로가 OpenInference와 Phoenix 노트북 / 평가 실험을 중심으로 돌아갈 때',
        '이미 Arize로 ML 모델을 모니터링하고 있을 때',
      ],
    },
  },
  'openlit-vs-comet-opik': {
    name: 'Comet Opik',
    tagline: 'OpenLIT vs Comet Opik',
    description:
      'OpenLIT vs Comet Opik: Apache 2.0 라이선스의 에이전트 플랫폼 두 가지를 비교합니다. OpenLIT은 에이전트별 비용과 ROI, 게이트웨이의 예산, 캐싱, 가드레일을 더합니다.',
    heroHeadline: 'OpenLIT vs Comet Opik: 에이전트별 비용과 ROI를 보여 주는 Opik 대안',
    heroSubheadline:
      'Opik은 ML 실험 추적 회사 Comet이 만든 Apache 2.0 라이선스의 LLM 트레이싱·평가 프로젝트입니다. OpenLIT도 Apache 2.0 라이선스로 셀프 호스팅할 수 있으며, 에이전트 실행당 비용과 에이전트별 ROI에 중심을 두고, 예산, 캐싱, 가드레일을 적용하는 게이트웨이를 갖췄습니다. 아래에서 자세히 비교합니다.',
    features: [
      {
        category: CATEGORY.deploy,
        features: [
          { name: ROWS.license, openlit: 'Apache 2.0', competitor: 'Apache 2.0' },
          { name: ROWS.selfHost, openlit: true, competitor: true },
          { name: ROWS.cloud, openlit: WAITLIST, competitor: true },
          { name: ROWS.stores, openlit: true, competitor: false },
        ],
      },
      {
        category: CATEGORY.roi,
        features: [
          { name: ROWS.cost, openlit: true, competitor: true },
          { name: ROWS.runCost, openlit: true, competitor: PER_TRACE },
          { name: ROWS.roi, openlit: true, competitor: false },
          { name: ROWS.savings, openlit: CLOUD_ENT, competitor: false },
        ],
      },
      {
        category: CATEGORY.tracing,
        features: [
          { name: ROWS.tokens, openlit: true, competitor: true },
          { name: ROWS.latency, openlit: true, competitor: true },
          { name: ROWS.logging, openlit: true, competitor: true },
          { name: ROWS.broad, openlit: true, competitor: true },
          { name: ROWS.agentView, openlit: true, competitor: '트레이스 / 실험으로 확인' },
        ],
      },
      {
        category: CATEGORY.quality,
        features: [
          { name: ROWS.prompts, openlit: true, competitor: true },
          { name: ROWS.judge, openlit: true, competitor: true },
          { name: ROWS.experiments, openlit: true, competitor: true },
        ],
      },
      {
        category: CATEGORY.teams,
        features: [{ name: ROWS.grafana, openlit: true, competitor: false }],
      },
    ],
    summary: {
      chooseOpenlit: [
        '트레이스, 평가와 함께 에이전트 실행당 비용과 에이전트별 ROI가 필요할 때',
        '예산, 캐싱, 폴백, 가드레일을 갖춘 게이트웨이를 같은 제품에서 쓰고 싶을 때',
        READ_STORES,
        'Grafana 대시보드를 AI 비용 데이터와 나란히 보고 싶을 때',
      ],
      chooseCompetitor: [
        '이미 Comet ML로 실험을 추적하고 있어 같은 계정에서 Opik의 평가를 쓰고 싶을 때',
        '비용과 ROI 보고 없이 트레이싱과 평가가 주로 필요할 때',
      ],
    },
  },
  'openlit-vs-braintrust': {
    name: 'Braintrust',
    tagline: 'OpenLIT vs Braintrust',
    description:
      'OpenLIT vs Braintrust: 에이전트 평가, 실험, 비용 추적에 에이전트별 ROI까지 더한 Braintrust 대안입니다. Apache 2.0 라이선스로 무료 셀프 호스팅됩니다.',
    heroHeadline: 'OpenLIT vs Braintrust: 에이전트별 ROI를 보여 주는 셀프 호스팅 Braintrust 대안',
    heroSubheadline:
      'Braintrust는 프롬프트, 데이터셋, 평가 실험을 위한 관리형 제품입니다. OpenLIT은 무료로 셀프 호스팅하는 Apache 2.0 플랫폼으로, 평가, 실험, 데이터셋, 프롬프트를 모든 에이전트 실행의 비용, 에이전트별 ROI와 함께 제공합니다. 아래에서 자세히 비교합니다.',
    features: [
      {
        category: CATEGORY.deploy,
        features: [
          { name: ROWS.license, openlit: 'Apache 2.0', competitor: '상용 / 클라우드 우선' },
          { name: ROWS.selfHost, openlit: true, competitor: '제한적 / 상용' },
          { name: '무료 셀프 호스팅', openlit: true, competitor: false },
          { name: ROWS.stores, openlit: true, competitor: false },
        ],
      },
      {
        category: CATEGORY.roi,
        features: [
          { name: ROWS.cost, openlit: true, competitor: true },
          { name: ROWS.runCost, openlit: true, competitor: PER_TRACE },
          { name: ROWS.roi, openlit: true, competitor: false },
          { name: ROWS.savings, openlit: CLOUD_ENT, competitor: false },
        ],
      },
      {
        category: CATEGORY.tracing,
        features: [
          { name: ROWS.tokens, openlit: true, competitor: true },
          { name: ROWS.latency, openlit: true, competitor: true },
          { name: ROWS.logging, openlit: true, competitor: true },
          { name: ROWS.broad, openlit: true, competitor: 'SDK / 연동을 통해' },
        ],
      },
      {
        category: CATEGORY.quality,
        features: [
          { name: ROWS.prompts, openlit: true, competitor: true },
          { name: ROWS.judge, openlit: true, competitor: true },
          { name: '데이터셋과 실험', openlit: true, competitor: true },
        ],
      },
      {
        category: '가격과 데이터',
        features: [
          { name: '무료 셀프 호스팅', openlit: true, competitor: false },
          {
            name: '자체 인프라에 데이터 보관',
            openlit: '완전 지원(셀프 호스팅)',
            competitor: '기본은 클라우드',
          },
        ],
      },
    ],
    summary: {
      chooseOpenlit: [
        '규정 준수나 비용 관리를 위해 Apache 2.0 라이선스의 셀프 호스팅 스택이 필요할 때',
        '평가와 실험을 에이전트 실행당 비용, 에이전트별 ROI와 함께 보고 싶을 때',
        '예산, 캐싱, 가드레일을 갖춘 게이트웨이를 같은 제품에서 쓰고 싶을 때',
        '트레이스당 SaaS 요금 없이 셀프 호스팅으로 무제한 쓰고 싶을 때',
      ],
      chooseCompetitor: [
        '평가 실험과 데이터셋을 위한 관리형 클라우드 제품을 원할 때',
        '셀프 호스팅과 허용적 라이선스가 필수 조건이 아닐 때',
      ],
    },
  },
  'openlit-vs-openllmetry': {
    name: 'OpenLLMetry',
    tagline: 'OpenLIT vs OpenLLMetry',
    description:
      'OpenLIT vs OpenLLMetry: OpenLLMetry는 계측 라이브러리이고, OpenLIT은 에이전트별 비용과 ROI, 트레이싱, 평가, 가드레일을 갖춘 셀프 호스팅 플랫폼입니다.',
    heroHeadline: 'OpenLIT vs OpenLLMetry: 계측 라이브러리를 넘어선 완전한 플랫폼',
    heroSubheadline:
      'OpenLLMetry(Traceloop 제공)는 직접 운영하는 백엔드로 LLM 트레이스를 보내는 계측 라이브러리입니다. OpenLIT은 완전한 셀프 호스팅 플랫폼입니다. 모든 에이전트 실행의 비용을 계산하고, 에이전트별 ROI를 보여 주며, 화면, 평가, 실험, 프롬프트, 게이트웨이를 포함합니다. OpenLLMetry가 보내는 트레이스도 받습니다. 아래에서 자세히 비교합니다.',
    features: [
      {
        category: '제품 성격',
        features: [
          {
            name: '분류',
            openlit: 'AI 비용·ROI 플랫폼 + SDK',
            competitor: '계측 라이브러리',
          },
          { name: ROWS.license, openlit: 'Apache 2.0', competitor: 'Apache 2.0(SDK)' },
          { name: '셀프 호스팅 제품 화면', openlit: true, competitor: false },
          {
            name: '별도 백엔드 필요',
            openlit: '선택 사항(자체 저장소 포함)',
            competitor: true,
          },
        ],
      },
      {
        category: CATEGORY.tracing,
        features: [
          { name: 'LLM 호출 자동 계측', openlit: true, competitor: true },
          { name: '스팬의 토큰 / 비용 속성', openlit: true, competitor: true },
          { name: '트레이스 화면 기본 제공', openlit: true, competitor: false },
          { name: '대시보드 기본 제공', openlit: true, competitor: false },
        ],
      },
      {
        category: '플랫폼 기능',
        features: [
          { name: ROWS.runCost, openlit: true, competitor: false },
          { name: ROWS.roi, openlit: true, competitor: false },
          { name: ROWS.judge, openlit: true, competitor: false },
          { name: ROWS.prompts, openlit: true, competitor: false },
          { name: ROWS.gateway, openlit: true, competitor: false },
        ],
      },
      {
        category: '상호 운용성',
        features: [
          {
            name: 'OpenLIT으로 트레이스 전송',
            openlit: '해당 없음(플랫폼 자체)',
            competitor: true,
          },
          { name: ROWS.stores, openlit: true, competitor: '직접 운영하는 백엔드로 전송' },
        ],
      },
    ],
    summary: {
      chooseOpenlit: [
        'SDK만이 아니라 트레이스, 비용, 평가, 프롬프트를 보는 셀프 호스팅 화면이 필요할 때',
        '에이전트 실행당 비용과 에이전트별 ROI를 별도 작업 없이 바로 보고 싶을 때',
        '계측과 백엔드가 모두 담긴 Apache 2.0 플랫폼 하나를 선호할 때',
        'OpenLLMetry나 다른 계측 도구의 트레이스를 OpenLIT으로 가져오고 싶을 때',
      ],
      chooseCompetitor: [
        '계측 라이브러리만 필요하고 트레이싱 백엔드는 이미 있을 때',
        '여러 서비스의 계측을 Traceloop/OpenLLMetry로 표준화하고 있을 때',
        '프롬프트, 평가, 비용을 위한 제품 화면이 필요 없을 때',
      ],
    },
  },
}

/** The questions under a comparison. `license` is the comparison's license row. */
export function COMPARE_FAQ(
  c: Competitor,
  license?: Competitor['features'][number]['features'][number]
) {
  const name = c.name
  const text = (v: boolean | string) =>
    v === true ? '허용적 라이선스' : v === false ? PROPRIETARY : v
  const faq = [
    {
      question: `OpenLIT vs ${name}, 무엇이 다른가요?`,
      answer: c.heroSubheadline.replace(/\s*아래에서 자세히 비교합니다\.?$/, '').trim(),
    },
    {
      question: `언제 ${name} 대신 OpenLIT을 선택해야 하나요?`,
      answer: `다음과 같은 경우 OpenLIT이 맞습니다: ${c.summary.chooseOpenlit.map(sentence).join('; ')}.`,
    },
    {
      question: `언제 OpenLIT 대신 ${name} 쪽을 선택해야 하나요?`,
      answer: `다음과 같은 경우 ${name} 쪽이 맞습니다: ${c.summary.chooseCompetitor.map(sentence).join('; ')}.`,
    },
  ]
  if (license) {
    faq.push({
      question: `${name}의 라이선스는 무엇인가요?`,
      answer: `${name}: ${text(license.competitor)}.${c.openSourceUrl ? ` 소스: ${c.openSourceUrl}.` : ''} OpenLIT: ${text(license.openlit)}, 무료 셀프 호스팅. 소스: https://github.com/openlit/openlit.`,
    })
  }
  return faq
}
