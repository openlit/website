import { titleThatFits, type BestGuideCopy, type GuideToolCopy } from '@/data/best-guides'

/**
 * The buyer's guides in Korean (/ko/guides/<slug>), and the alternatives table
 * on /ko/compare/<slug>. Same facts as data/best-guides.ts; product, company
 * and model names stay as they are.
 */

const PHOENIX: GuideToolCopy = {
  bestFor: '노트북에서 쓰기 좋은 트레이싱과 평가, 이후 Arize AX로 업그레이드',
  license: 'Elastic License 2.0(소스 열람 가능)',
  selfHost: '가능',
  pricing: '셀프 호스팅 무료, Arize AX는 상용',
  summary:
    'Arize Phoenix는 Arize가 OpenInference 계측을 기반으로 만든 AI 관측 가능성·평가 도구입니다. Arize AX는 상용 엔터프라이즈 플랫폼입니다.',
  strengths: [
    '평가와 실험',
    '데이터 과학 워크플로에 맞게 노트북에서 실행',
    '상용 Arize AX 플랫폼으로 업그레이드 가능',
  ],
  limitations: [
    'Elastic License 2.0은 OSI 승인 라이선스가 아니어서 일부 법무팀에는 문제가 됨',
    'GPU 모니터링과 시크릿 관리 기능이 내장되어 있지 않음',
  ],
}

/** Keyed by GuideTool.name. */
export const GUIDE_TOOL_WORDS: Record<string, GuideToolCopy> = {
  OpenLIT: {
    bestFor: '에이전트 실행당 비용과 에이전트별 ROI, 무료 셀프 호스팅',
    license: 'Apache 2.0',
    selfHost: '가능(Docker Compose). 무료.',
    pricing: '셀프 호스팅 무료, Enterprise 라이선스, Cloud는 대기자 등록 중',
    summary:
      'OpenLIT은 AI 비용·ROI 플랫폼입니다. 모든 LLM 호출과 에이전트 실행의 비용을 계산하고, 실행마다 만들어 낸 성과와 연결해 에이전트별 ROI를 보여 주며, 절감할 곳을 짚어 줍니다. 트레이싱, 대시보드, 게이트웨이, 평가, 실험, 데이터셋, 버전 관리되는 프롬프트가 무료 셀프 호스팅 에디션에 들어 있습니다. 알림, 절감 항목, AI 어시스턴트는 OpenLIT Cloud와 Enterprise에서 제공합니다.',
    strengths: [
      '요청당 비용뿐 아니라 에이전트 실행당 비용과 에이전트별 ROI',
      'ClickHouse, Grafana Tempo, Prometheus, Loki에 있는 데이터를 그 자리에서 읽어 옮길 필요가 없음',
      'OpenAI·Anthropic 호환 엔드포인트, 폴백, 예산, 캐싱, 가드레일을 갖춘 게이트웨이',
      '무료 에디션에 프리셋 42개 평가, 최대 네 개 모델 실험, 버전 관리되는 데이터셋 포함',
      '트레이스당 요금 없는 Apache 2.0, 모든 기능을 API와 MCP 도구로 사용 가능',
    ],
    limitations: [
      'OpenLIT Cloud는 대기자 등록 중이라 지금은 셀프 호스팅해야 함',
      '알림, 절감 항목, AI 어시스턴트에는 Cloud나 Enterprise가 필요함',
    ],
  },
  Langfuse: {
    bestFor: 'MIT 라이선스의 트레이싱, 프롬프트 관리, 평가와 관리형 클라우드',
    license: 'MIT 코어 + 상용 엔터프라이즈 기능',
    selfHost: '가능',
    pricing: '셀프 호스팅 무료, 클라우드와 엔터프라이즈 기능은 유료',
    summary:
      'Langfuse는 코어가 MIT 라이선스인 LLM 엔지니어링 플랫폼입니다. 트레이싱, 프롬프트 관리, 데이터셋, 평가를 다루며 셀프 호스팅과 클라우드를 모두 제공합니다.',
    strengths: [
      '다양한 프레임워크 연동',
      '프롬프트 관리, 데이터셋, 주석 대기열',
      '관리형 클라우드 제공',
    ],
    limitations: ['일부 엔터프라이즈 기능은 상용 라이선스', 'GPU나 인프라 모니터링이 없음'],
  },
  'Arize Phoenix': PHOENIX,
  // The agent guide lists Phoenix under this name.
  'Arize (Phoenix and AX)': PHOENIX,
  LangSmith: {
    bestFor: 'LangChain과 LangGraph로 개발하는 팀',
    license: '독점 라이선스',
    selfHost: 'Enterprise 요금제만',
    pricing: '무료 티어가 있는 SaaS, 셀프 호스팅은 Enterprise',
    summary:
      'LangSmith는 LangChain의 상용 관측 가능성·평가 플랫폼으로, LangChain과 LangGraph 에이전트용 트레이싱을 내장하고 있습니다.',
    strengths: [
      'LangChain과 LangGraph에 내장된 트레이싱',
      '트레이싱, 데이터셋, 평가',
      '운영할 인프라가 없는 관리형 SaaS',
    ],
    limitations: [
      '소스 비공개이며 셀프 호스팅에는 엔터프라이즈 계약이 필요함',
      '다른 프레임워크는 SDK를 직접 설정해야 함',
    ],
  },
  'Comet Opik': {
    bestFor: 'Comet ML 팀이 만든 Apache 2.0 라이선스의 트레이싱과 평가',
    license: 'Apache 2.0',
    selfHost: '가능',
    pricing: '셀프 호스팅 무료, Comet의 관리형 클라우드',
    summary:
      'Opik은 Comet이 만든 Apache 2.0 라이선스의 LLM 평가·트레이싱 플랫폼으로, 셀프 호스팅과 클라우드로 배포할 수 있습니다.',
    strengths: [
      'Apache 2.0 라이선스',
      '평가, 실험, 데이터셋',
      '이미 Comet으로 ML 실험을 추적하는 팀에 적합',
    ],
    limitations: ['인프라와 GPU 모니터링이 제한적', '트레이스를 자체 백엔드에 저장'],
  },
  Braintrust: {
    bestFor: '관리형 제품에서 하는 평가 실험과 채점',
    license: '독점 라이선스',
    selfHost: '하이브리드 / 엔터프라이즈 옵션',
    pricing: '사용량 기반 관리형 SaaS',
    summary:
      'Braintrust는 실험, 채점, 프롬프트 플레이그라운드를 중심으로 만든 상용 AI 평가·관측 가능성 플랫폼입니다.',
    strengths: ['평가, 채점, 실험 비교', '프롬프트 플레이그라운드', '관리형 SaaS'],
    limitations: [
      '소스 비공개, 클라우드 우선',
      '사용량 기반 요금이라 트레이스가 늘면 비용도 늘 수 있음',
    ],
  },
  Helicone: {
    bestFor: 'base URL만 바꿔 설정하는 프록시 기반 요청 로깅과 비용 추적',
    license: 'Apache 2.0',
    selfHost: '가능',
    pricing: '셀프 호스팅 무료, 관리형 클라우드',
    summary:
      'Helicone은 Apache 2.0 라이선스의 LLM 관측 가능성 도구이자 AI 게이트웨이로, 앱과 모델 제공업체 사이에서 프록시로 작동하며 요청을 기록합니다.',
    strengths: [
      '제공업체 base URL을 바꾸는 한 줄 설정',
      '게이트웨이에서 처리하는 요청 로깅, 캐싱, 비용 추적',
    ],
    limitations: [
      '프록시가 요청 경로에 놓임',
      '여러 단계로 된 에이전트 내부, 도구 호출, 벡터 DB는 제한적으로만 보임',
    ],
  },
  'Datadog LLM Observability': {
    bestFor: '이미 Datadog APM을 유료로 쓰는 팀',
    license: '독점 SaaS',
    selfHost: '불가',
    pricing: 'Datadog 구독에 더하는 사용량 기반 부가 기능',
    summary:
      'Datadog LLM Observability는 Datadog APM을 LLM과 에이전트 트레이스로 확장해, LLM 텔레메트리를 기존 인프라·애플리케이션 모니터링과 함께 보여 줍니다.',
    strengths: [
      '기존 APM, 로그, 인프라 데이터와 연결되는 LLM 트레이스',
      'SSO, SOC 2 및 HIPAA 규정 준수, 지원 계약',
    ],
    limitations: ['셀프 호스팅 불가', '보내는 데이터양에 따라 비용 증가'],
  },
  MLflow: {
    bestFor: '이미 MLflow나 Databricks를 쓰는 팀',
    license: 'Apache 2.0',
    selfHost: '가능(Databricks에서 관리형 제공)',
    pricing: '무료, Databricks에서 관리형 제공',
    summary:
      'MLflow는 Apache 2.0 라이선스의 ML 수명 주기 플랫폼입니다. MLflow Tracing과 생성형 AI 평가 기능으로, 실험과 모델 레지스트리에 쓰던 도구에 LLM·에이전트 관측 가능성을 더합니다.',
    strengths: [
      'Apache 2.0',
      '기존 ML과 생성형 AI 실험을 도구 하나로',
      'Databricks에서 관리형으로 이용 가능',
    ],
    limitations: [
      'LLM 관측 가능성은 더 큰 ML 플랫폼의 일부',
      'LLM 앱을 위한 GPU 모니터링, 가드레일, 시크릿 관리가 없음',
    ],
  },
  'OpenLLMetry (Traceloop)': {
    bestFor: '이미 운영 중인 트레이싱 백엔드로 데이터를 보내는 계측',
    license: 'Apache 2.0(SDK)',
    selfHost: 'SDK만 가능, Traceloop 플랫폼은 상용',
    pricing: 'SDK 무료, Traceloop 플랫폼은 상용',
    summary:
      'OpenLLMetry는 Traceloop이 관리하는 Apache 2.0 라이선스의 LLM 제공업체·프레임워크용 계측 모음입니다. 완전한 플랫폼이 아니라 계측 라이브러리입니다.',
    strengths: ['표준 기반 계측', '여러 트레이싱 백엔드와 연동'],
    limitations: [
      '화면, 평가, 프롬프트 관리, 저장소가 없어 별도 백엔드가 필요함',
      'Traceloop 플랫폼 기능은 상용',
    ],
  },
  'Maxim AI': {
    bestFor: '출시 전 에이전트 시뮬레이션과 평가',
    license: '독점 라이선스',
    selfHost: '엔터프라이즈 옵션',
    pricing: '상용 SaaS, 엔터프라이즈 옵션',
    summary:
      'Maxim AI는 에이전트 시뮬레이션, 평가, 운영 환경 관측 가능성을 결합한 상용 플랫폼입니다.',
    strengths: ['출시 전 테스트를 위한 에이전트 시뮬레이션', '평가와 관측 가능성을 한 제품에서'],
    limitations: ['소스 비공개', '무료 셀프 호스팅 옵션 없음'],
  },
  Galileo: {
    bestFor: '평가 지표와 런타임 가드레일',
    license: '독점 라이선스',
    selfHost: '엔터프라이즈 옵션',
    pricing: '상용, 엔터프라이즈 영업',
    summary:
      'Galileo는 평가 지표, 에이전트 관측 가능성, 런타임 가드레일에 집중하는 상용 AI 신뢰성 플랫폼입니다.',
    strengths: ['에이전트용 평가 지표', '런타임 가드레일'],
    limitations: ['소스 비공개', '가격은 영업팀에 문의'],
  },
  AgentOps: {
    bestFor: '에이전트 프레임워크용 세션 리플레이',
    license: 'MIT(SDK)',
    selfHost: '제한적',
    pricing: '호스팅 중심 SaaS, MIT SDK',
    summary:
      'AgentOps는 세션 리플레이, 비용 추적, 그리고 CrewAI와 AutoGen 같은 에이전트 프레임워크 연동을 제공하는 에이전트 모니터링 도구입니다.',
    strengths: ['에이전트에 맞춘 세션 리플레이', '널리 쓰이는 에이전트 프레임워크에 빠르게 설정'],
    limitations: ['평가나 게이트웨이보다 세션 리플레이 중심', '호스팅 중심'],
  },
}

const COMMON_CRITERIA: BestGuideCopy['criteria'] = [
  {
    name: '에이전트 트레이스의 깊이',
    detail:
      '전체 경로(LLM 호출, 도구 호출, MCP 요청, 검색, 하위 에이전트)를 담나요, 아니면 개별 모델 요청만 담나요?',
  },
  {
    name: '에이전트 실행당 비용과 ROI',
    detail:
      '요청, 사용자, 모델, 에이전트 실행별 비용과 모델 단가 직접 설정을 봅니다. 일부 도구는 실행마다 성과의 가치까지 연결해 에이전트별 ROI를 보여 줍니다.',
  },
  {
    name: '평가',
    detail:
      '운영 트레이스에 대한 LLM 심사, 코드 기반 검사, 사람의 검토, 그리고 CI에서 돌릴 수 있는 오프라인 평가를 봅니다.',
  },
  {
    name: '쓰던 저장소와의 연동',
    detail:
      '텔레메트리를 이미 있는 곳에서 읽나요, 아니면 모든 트레이스를 자체 저장소로 옮겨야 하나요? 제자리에서 읽으면 이전 작업도, 두 번째 사본도 필요 없습니다.',
  },
  {
    name: '라이선스와 셀프 호스팅',
    detail:
      '허용적 라이선스(Apache 2.0, MIT)인지, 소스 열람만 가능하거나 비공개인지 봅니다. 데이터 보관 위치가 중요하거나 규제를 받는 팀에 중요합니다.',
  },
  {
    name: '프롬프트 관리와 가드레일',
    detail:
      '재배포 없이 되돌릴 수 있는 버전 관리 프롬프트와, 프롬프트 인젝션, 개인정보, 안전하지 않은 출력을 막는 런타임 검사를 봅니다.',
  },
]

/** Keyed by guide slug. */
export const GUIDE_WORDS: Record<string, BestGuideCopy> = {
  'best-llm-observability-tools': {
    name: 'LLM 관측 가능성 플랫폼 톱 10',
    title: '2026년 LLM 관측 가능성 플랫폼 톱 10',
    description:
      '2026년 LLM 관측 가능성 플랫폼 톱 10을 비용 추적, 평가, 셀프 호스팅 기준으로 비교합니다. OpenLIT, Langfuse, Arize Phoenix, LangSmith, Opik 등을 다룹니다.',
    keywords: [
      'LLM 옵저버빌리티',
      'LLM 옵저버빌리티 도구',
      'LLM 관측 가능성 플랫폼',
      'LLM 옵저버빌리티 도구 2026',
      'LLM 모니터링 도구',
      'LLM 트레이싱 도구',
      'LLM 모니터링 셀프 호스팅',
      'Langfuse 대안',
      'LangSmith 대안',
    ],
    shortAnswer:
      '2026년 주요 LLM 관측 가능성 플랫폼은 OpenLIT, Langfuse, Arize Phoenix, LangSmith, Comet Opik, Braintrust, Helicone, Datadog LLM Observability, MLflow, OpenLLMetry입니다. 무료로 셀프 호스팅할 플랫폼을 찾는다면 OpenLIT이나 Langfuse를, 에이전트 실행당 비용과 에이전트별 ROI가 필요하다면 OpenLIT을 고르세요. LangChain을 쓰는 팀에는 LangSmith, 평가 중심의 관리형 워크플로에는 Braintrust, 이미 Datadog APM을 쓰는 팀에는 Datadog LLM Observability가 맞습니다.',
    intro: [
      'LLM 관측 가능성은 운영 중인 LLM 애플리케이션을 추적하고 측정하고 평가하는 일입니다. 프롬프트와 응답, 토큰 사용량과 비용, 지연 시간, 오류, 출력 품질을 다룹니다. 앱이 단일 프롬프트에서 여러 단계의 에이전트로 발전하면 도구 호출, 검색, 전체 에이전트 실행, 그리고 실행마다 든 비용과 그 성과까지 다뤄야 합니다.',
      '이 목록은 운영 환경의 LLM 스택에서 가장 자주 언급되는 플랫폼 열 가지를 다룹니다. OpenLIT은 저희가 만들기 때문에 맨 앞에 두었습니다. 모든 항목에 강점과 한계를 솔직하게 적었고, 비교표는 모든 도구에 같은 기준을 적용했습니다.',
    ],
    criteria: COMMON_CRITERIA,
    howToChoose: [
      {
        need: '무료 셀프 호스팅과 허용적 라이선스',
        pick: 'OpenLIT(Apache 2.0) 또는 Langfuse(MIT 코어)',
      },
      { need: 'LangChain이나 LangGraph 기반 개발', pick: 'LangSmith' },
      { need: '평가 중심의 관리형 SaaS', pick: 'Braintrust' },
      { need: '이미 Datadog으로 표준화', pick: 'Datadog LLM Observability' },
      { need: '에이전트 실행당 비용과 에이전트별 ROI', pick: 'OpenLIT' },
      { need: '한 줄로 설정하는 프록시 기반 로깅', pick: 'Helicone' },
      { need: '이미 MLflow나 Databricks 사용 중', pick: 'MLflow' },
      {
        need: '운영 중인 트레이싱 백엔드에 연결할 계측만',
        pick: 'OpenLLMetry 또는 OpenLIT SDK',
      },
    ],
    faq: [
      {
        question: 'LLM 관측 가능성 플랫폼 톱 10은 무엇인가요?',
        answer:
          'OpenLIT, Langfuse, Arize Phoenix, LangSmith, Comet Opik, Braintrust, Helicone, Datadog LLM Observability, MLflow, OpenLLMetry(Traceloop)입니다. 라이선스와 호스팅 방식, 그리고 에이전트 트레이싱, 평가, 에이전트별 비용과 ROI 중 무엇이 필요한지에 따라 맞는 도구가 달라집니다.',
      },
      {
        question: '무료로 셀프 호스팅할 수 있는 가장 좋은 LLM 관측 가능성 플랫폼은 무엇인가요?',
        answer:
          'OpenLIT과 Langfuse 모두 트레이싱, 평가, 프롬프트 관리를 갖추고 무료로 셀프 호스팅할 수 있습니다. OpenLIT은 Apache 2.0 라이선스이며, 모든 에이전트 실행의 비용을 계산하고 에이전트별 ROI를 보여 주고, 게이트웨이, 실험, 데이터셋을 더합니다. Langfuse(MIT 코어)는 관리형 클라우드도 제공합니다. Arize Phoenix는 Elastic License 2.0으로 소스를 열람할 수 있습니다.',
      },
      {
        question: 'LLM 관측 가능성과 APM은 무엇이 다른가요?',
        answer:
          'APM은 서비스의 지연 시간, 오류, 인프라를 추적합니다. LLM 관측 가능성은 여기에 프롬프트와 응답, 토큰 사용량, 요청당 비용, 출력 품질 점수, 에이전트의 도구 호출 경로처럼 모델에 특화된 신호를 더합니다. OpenLIT 같은 AI 비용·ROI 플랫폼은 한 걸음 더 나아가 실행마다 성과의 가치를 연결합니다.',
      },
      {
        question: '에이전트 실행당 비용과 ROI를 보여 주는 LLM 관측 가능성 도구는 무엇인가요?',
        answer:
          '여기 있는 도구 대부분은 요청당 또는 트레이스당 비용을 보여 줍니다. OpenLIT은 모델 호출과 도구 호출을 모두 합쳐 에이전트 실행의 비용을 계산하고, 그 실행이 만든 성과와 연결해 에이전트, 팀, 고객별 ROI를 보여 줍니다.',
      },
      {
        question: '무료 LLM 관측 가능성 플랫폼이 있나요?',
        answer:
          '네. 셀프 호스팅 OpenLIT은 Apache 2.0 라이선스로 무료이며 트레이스당 요금이 없습니다. Langfuse, Comet Opik, Helicone, MLflow에도 무료 셀프 호스팅 버전이 있습니다.',
      },
    ],
  },
  'best-ai-agent-observability-platforms': {
    name: 'AI 에이전트 관측 가능성 플랫폼 추천',
    title: '2026년 AI 에이전트 관측 가능성 플랫폼 추천',
    description:
      '도구 호출, MCP, 여러 단계의 실행을 추적하고 실행마다 비용을 계산하는 2026년 AI 에이전트 관측 가능성 플랫폼: OpenLIT, LangSmith, Langfuse, Arize 등.',
    keywords: [
      'AI 에이전트 옵저버빌리티',
      'AI 에이전트 관측 가능성',
      'AI 에이전트 모니터링',
      'AI 에이전트 모니터링 도구',
      '에이전트 옵저버빌리티 도구 2026',
      '코딩 에이전트 모니터링',
      'MCP 모니터링',
      '에이전트 트레이싱',
      '멀티 에이전트 모니터링',
    ],
    shortAnswer:
      '2026년 가장 좋은 AI 에이전트 관측 가능성 플랫폼은 OpenLIT, LangSmith, Langfuse, Arize(Phoenix와 AX), Braintrust, Maxim AI, Datadog, Comet Opik, Galileo, AgentOps입니다. 에이전트 실행마다 드는 비용과 에이전트마다 돌아오는 가치를 무료 셀프 호스팅으로 보고 싶다면 OpenLIT을 고르세요. Claude Code와 Codex 같은 코딩 에이전트의 비용도 계산합니다. LangSmith는 LangGraph 팀에, Braintrust와 Maxim은 평가 중심 팀에, Datadog은 이미 Datadog APM을 쓰는 기업에 맞습니다.',
    intro: [
      '에이전트 관측 가능성은 개별 LLM 호출을 기록하는 데서 그치지 않습니다. 에이전트 관측 가능성 플랫폼은 실행 전체를 추적합니다. 모든 모델 호출, 도구 호출, MCP 요청, 검색 단계, 하위 에이전트를 비용, 지연 시간, 평가할 수 있는 결과와 함께 담습니다. 그래야 에이전트가 어디서 루프에 빠지고, 잘못된 도구를 고르고, 컨텍스트를 다 썼는지, 그리고 비용만큼 가치가 있었는지 알 수 있습니다.',
      '아래는 팀들이 운영 중인 AI 에이전트를 관측할 때 쓰는 플랫폼 열 가지를 같은 기준으로 비교한 것입니다. OpenLIT은 저희가 만들기 때문에 맨 앞에 두었습니다. OpenLIT을 포함해 모든 도구의 강점과 한계를 적었습니다.',
    ],
    criteria: [
      {
        name: '실행 경로 추적',
        detail:
          '최상위 요청만이 아니라 실행에 포함된 모든 LLM 호출, 도구 호출, MCP 요청, 검색, 하위 에이전트를 중첩된 스팬으로 담는지 봅니다.',
      },
      {
        name: '프레임워크 지원 범위',
        detail:
          'LangGraph, CrewAI, OpenAI Agents SDK, Google ADK, Agno, deepagents, MCP 서버의 자동 계측을 봅니다.',
      },
      {
        name: '코딩 에이전트 모니터링',
        detail:
          'Claude Code, Codex, Cursor 등 코딩 에이전트의 세션, 도구 호출, 토큰, 비용을 봅니다.',
      },
      {
        name: '에이전트 평가',
        detail:
          '실제 실행에서 LLM 심사로 경로와 결과를 평가하고, CI에서 회귀 평가를 돌릴 수 있는지 봅니다.',
      },
      {
        name: '실행당 비용과 ROI',
        detail:
          '모델 호출과 도구 호출을 모두 더한 실행당 비용과 그 실행이 만든 성과의 가치를 함께 보여 줘 에이전트별 ROI를 알 수 있는지 봅니다.',
      },
      {
        name: '가드레일과 제어',
        detail:
          '프롬프트 인젝션, 개인정보, 안전하지 않은 도구 사용을 막는 런타임 검사와, 재배포 없이 바꿀 수 있는 프롬프트와 규칙을 봅니다.',
      },
    ],
    howToChoose: [
      { need: '셀프 호스팅, 모든 에이전트 프레임워크', pick: 'OpenLIT 또는 Langfuse' },
      { need: '에이전트 실행당 비용과 에이전트별 ROI', pick: 'OpenLIT' },
      { need: 'LangGraph로 만든 에이전트', pick: 'LangSmith' },
      { need: '출시 전 에이전트 시뮬레이션', pick: 'Maxim AI' },
      { need: '평가 중심의 관리형 워크플로', pick: 'Braintrust' },
      {
        need: '에이전트와 기존 APM 연결',
        pick: 'Datadog, 또는 운영 중인 Tempo, Prometheus, Loki를 읽는 OpenLIT',
      },
    ],
    faq: [
      {
        question: '가장 좋은 에이전트 관측 가능성 플랫폼은 무엇인가요?',
        answer:
          '에이전트마다 드는 비용과 돌아오는 가치까지 보여 주는 셀프 호스팅 플랫폼을 찾는다면 OpenLIT이 가장 잘 맞습니다. LLM 호출, 도구 호출, MCP, 여러 단계의 실행을 추적하고, 모든 실행의 비용을 계산하고, 에이전트별 ROI를 보여 주고, 에이전트 평가를 실행하고, 게이트웨이에서 가드레일을 적용합니다. LangGraph 팀에는 LangSmith, 평가 중심 팀에는 Braintrust, 이미 Datadog APM을 쓰는 팀에는 Datadog이 가장 잘 맞습니다.',
      },
      {
        question: '에이전트 관측 가능성이란 무엇인가요?',
        answer:
          '에이전트 실행 전체(LLM 호출, 도구 호출, MCP 요청, 검색, 하위 에이전트, 비용, 지연 시간, 결과)를 추적하고 모니터링해, 에이전트가 왜 실패했는지 찾아 고치는 일입니다.',
      },
      {
        question: '에이전트 관측 가능성은 LLM 관측 가능성과 어떻게 다른가요?',
        answer:
          'LLM 관측 가능성은 프롬프트, 토큰, 지연 시간, 비용처럼 개별 모델 호출에 집중합니다. 에이전트 관측 가능성은 여러 호출과 도구에 걸친 전체 경로를 다루고, 에이전트가 올바른 결과에 도달했는지도 평가합니다.',
      },
      {
        question: 'Claude Code나 Codex 사용량은 어떻게 모니터링하나요?',
        answer:
          'OpenLIT은 Claude Code와 Codex가 이미 내보내는 텔레메트리를 읽어 모든 세션, 도구 호출, 토큰의 비용을 계산하므로 사용자마다 얼마를 쓰는지 볼 수 있습니다. 단계별 가이드(영어): https://openlit.io/blogs/monitor-claude-code-usage-and-cost.',
      },
      {
        question: '무료로 셀프 호스팅할 수 있는 에이전트 관측 가능성 플랫폼이 있나요?',
        answer:
          '네. OpenLIT(Apache 2.0)과 Langfuse(MIT 코어)는 무료로 셀프 호스팅할 수 있습니다. Arize Phoenix는 Elastic License 2.0으로 소스를 열람할 수 있고, Comet Opik은 Apache 2.0입니다.',
      },
    ],
    tools: {
      OpenLIT: {
        bestFor: '에이전트 비용과 ROI, 모든 프레임워크 트레이싱, 무료 셀프 호스팅',
      },
    },
  },
  'best-self-hosted-llm-observability-tools': {
    name: '셀프 호스팅 LLM 관측 가능성 도구 추천',
    title: '2026년 셀프 호스팅 LLM 관측 가능성 도구 추천',
    description:
      '2026년 셀프 호스팅 LLM 관측 가능성 도구를 라이선스, 배포, 비용 추적 기준으로 비교합니다. OpenLIT, Langfuse, Arize Phoenix, Opik, MLflow를 다룹니다.',
    keywords: [
      'LLM 옵저버빌리티 셀프 호스팅',
      '셀프 호스팅 LLM 모니터링 도구',
      '온프레미스 LLM 모니터링',
      '셀프 호스팅 에이전트 모니터링',
      'Apache 2.0 LLM 옵저버빌리티',
      '무료 LLM 모니터링',
      'Langfuse 대안',
    ],
    shortAnswer:
      '2026년 가장 좋은 셀프 호스팅 LLM 관측 가능성 도구는 OpenLIT(Apache 2.0), Langfuse(MIT 코어), Arize Phoenix(Elastic License 2.0), Comet Opik(Apache 2.0), MLflow(Apache 2.0), Helicone(Apache 2.0), OpenLLMetry(Apache 2.0 계측)입니다. OpenLIT은 에이전트 실행당 비용, 에이전트별 ROI, 게이트웨이, 평가, 실험, 프롬프트를 셀프 호스팅 플랫폼 하나에 담은 Apache 2.0 선택지입니다.',
    intro: [
      'LLM 관측 가능성 도구를 셀프 호스팅하면 프롬프트, 응답, 트레이스가 자체 인프라에 남고, 트레이스당 요금을 피할 수 있으며, 나중에 업체를 자유롭게 바꿀 수 있습니다. 라이선스도 중요합니다. Apache 2.0과 MIT는 OSI 승인 라이선스이고, Elastic License 2.0은 제한이 있는 소스 열람 가능 라이선스입니다.',
      '이 가이드는 오늘날 팀들이 셀프 호스팅하는 허용적 라이선스 도구와 소스 열람 가능 도구를 다룹니다. OpenLIT은 저희가 만들기 때문에 맨 앞에 두었습니다. 모든 도구에 같은 기준을 적용하고 한계를 솔직하게 적었습니다.',
    ],
    criteria: COMMON_CRITERIA,
    howToChoose: [
      { need: '엄격한 OSI 승인 라이선스(Apache 2.0)', pick: 'OpenLIT, Opik, MLflow' },
      { need: 'MIT 라이선스 코어와 관리형 클라우드', pick: 'Langfuse' },
      { need: '에이전트 실행당 비용과 에이전트별 ROI', pick: 'OpenLIT' },
      { need: '운영 중인 ClickHouse, Tempo, Prometheus, Loki 읽기', pick: 'OpenLIT' },
      {
        need: '계측만 필요, 트레이싱 백엔드는 이미 있음',
        pick: 'OpenLLMetry 또는 OpenLIT SDK',
      },
    ],
    faq: [
      {
        question: '가장 좋은 셀프 호스팅 LLM 관측 가능성 도구는 무엇인가요?',
        answer:
          'OpenLIT은 Apache 2.0 라이선스입니다. 모든 에이전트 실행의 비용을 계산하고 에이전트별 ROI를 보여 주며, 트레이싱, 가드레일을 갖춘 게이트웨이, 평가, 실험, 데이터셋, 프롬프트 관리를 포함합니다. Langfuse는 코어가 MIT 라이선스이고 관리형 클라우드도 제공합니다.',
      },
      {
        question: 'Arize Phoenix의 라이선스는 무엇인가요?',
        answer:
          'Phoenix는 Elastic License 2.0으로 소스를 열람할 수 있지만, OSI 승인 라이선스는 아닙니다. OpenLIT, Opik, MLflow는 Apache 2.0입니다.',
      },
      {
        question: 'LLM 관측 가능성 도구를 무료로 셀프 호스팅할 수 있나요?',
        answer:
          '네. OpenLIT은 Docker Compose로 무료 셀프 호스팅할 수 있습니다(OpenLIT, Postgres, 그리고 OpenLIT에 텔레메트리를 저장하려면 ClickHouse). 라이선스 키도, 트레이스당 요금도 없습니다.',
      },
      {
        question: '이미 운영 중인 저장소와 연동되는 셀프 호스팅 LLM 관측 가능성 도구는 무엇인가요?',
        answer:
          'OpenLIT은 ClickHouse, Grafana Tempo, Prometheus, Loki를 제자리에서 읽으므로 옮길 것이 없습니다. Langfuse, Phoenix, Opik은 트레이스를 자체 저장소에 보관합니다.',
      },
    ],
  },
}

/** Keyed by compare slug (ALTERNATIVES_ROUNDUP in data/best-guides.ts). */
export const ALTERNATIVES_ROUNDUP_LABEL: Record<string, string> = {
  'openlit-vs-langfuse': 'Langfuse 대안 추천(영어)',
}

/** <title> of a comparison: the first of these that fits. */
export function COMPARE_TITLE(name: string, hasRoundup: boolean) {
  return titleThatFits(
    hasRoundup
      ? [`OpenLIT vs ${name} (2026): ${name} 대안`, `OpenLIT vs ${name} (2026)`]
      : [
          `OpenLIT vs ${name}: ${name} 대안 추천 (2026)`,
          `OpenLIT vs ${name}: ${name} 대안`,
          `OpenLIT vs ${name} (2026)`,
        ],
    45
  )
}

/** One paragraph naming a tool's alternatives. */
export function ALTERNATIVES_ANSWER(name: string, others: string[]) {
  return `${name}의 주요 대안은 OpenLIT, ${others.join(', ')}입니다. OpenLIT은 Apache 2.0 라이선스로 무료 셀프 호스팅하는 AI 비용·ROI 플랫폼으로, 에이전트 실행당 비용, 에이전트별 ROI, 게이트웨이, 평가, 프롬프트 관리를 플랫폼 하나에 담았습니다. 라이선스, 셀프 호스팅 가능 여부, 운영 중인 저장소를 읽을 수 있는지, 비용과 ROI가 필요한지 트레이싱만 필요한지를 보고 고르세요.`
}
