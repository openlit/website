import type {
  CompareGroup,
  Plan,
  PlanColumn,
  PricingFaqItem,
  PRICING as En_PRICING,
  PRICING_SCHEMA as En_PRICING_SCHEMA,
  PRICING_SEO as En_PRICING_SEO,
} from '@/data/pricing'

/** /ko/pricing. Same shapes, prices and links as data/pricing.ts. */

export const PRICING_SCHEMA: typeof En_PRICING_SCHEMA = {
  categories: {
    self: '셀프 호스팅 소프트웨어',
    selfEnterprise: '라이선스가 필요한 셀프 호스팅 소프트웨어',
    cloud: '호스팅 소프트웨어',
  },
  catalog: 'OpenLIT 요금제',
  freeOffer: 'AI 비용·ROI 플랫폼 OpenLIT을 내 서버에서 운영하는 무료 셀프 호스팅 에디션입니다.',
  selfService: {
    name: 'OpenLIT 셀프 호스팅',
    type: '셀프 호스팅 AI 비용·ROI 플랫폼',
    description: '내 서버에서 OpenLIT을 무료로 운영하거나, Enterprise 라이선스를 더하세요.',
  },
  cloudService: {
    name: 'OpenLIT Cloud',
    type: '호스팅형 AI 비용·ROI 플랫폼',
    description:
      'OpenLIT이 직접 호스팅하는 OpenLIT입니다. Free, 월 $49 Pro, 월 $199 Max, Enterprise로 곧 출시됩니다.',
  },
}

export const PRICING_SEO: typeof En_PRICING_SEO = {
  title: '요금제: 무료 셀프 호스팅, Cloud, Enterprise',
  description:
    '내 서버에서 OpenLIT을 무료로 운영하거나 OpenLIT Cloud 대기자로 등록하세요. Free $0, Pro 월 $49, Max 월 $199, Enterprise는 협의로 정합니다.',
  keywords: [
    'OpenLIT 요금',
    'OpenLIT 가격',
    'OpenLIT Cloud',
    'OpenLIT Enterprise',
    'AI 비용 관리 플랫폼 가격',
    'AI ROI 플랫폼',
    'AI 비용 모니터링 셀프 호스팅',
    '무료 LLM 모니터링',
    'AI 게이트웨이 가격',
    'LLM 비용 추적',
  ],
}

const T = true
const F = false

export const PRICING: typeof En_PRICING = {
  crumbs: { home: '홈', page: '요금제' },
  title: '요금제',
  hero: {
    line: '무료로 시작, 성과가 나면 확장.',
    pixel: '레벨 업',
    sub: '내 서버에서 OpenLIT을 무료로 운영하거나 OpenLIT Cloud 대기자로 등록하세요. Free, Pro, Max 요금제와 회사 전체를 위한 Enterprise가 있습니다.',
    play: '요금제 계단 오르기',
  },
  switch: {
    label: 'OpenLIT 운영 방식',
    cloud: { name: 'Cloud', note: '대신 호스팅' },
    self: { name: '셀프 호스팅', note: '내 서버' },
  },
  plansTitle: '요금제 선택',
  cloudNote:
    'OpenLIT Cloud는 아직 열리지 않았습니다. 대기자로 등록하면 오픈하는 날 알려 드립니다. 요금제는 언제든 바꾸거나 해지할 수 있습니다.',
  selfNote:
    '무료 셀프 호스팅 에디션은 오늘 바로 쓸 수 있습니다. Enterprise는 회사에 필요한 기능을 더합니다.',
  recommended: '추천',
  links: {},
  cloudPlans: [
    {
      id: 'free',
      name: 'Free',
      tag: 'LV 1',
      line: '호스팅은 맡기고, 엔지니어 한 명이 측정을 시작할 때.',
      price: 0,
      cta: { label: '대기자 등록', to: 'waitlist' },
      intro: 'OpenLIT 호스팅에 포함:',
      points: [
        '게이트웨이, 탐색, 대시보드, 평가, 실험, 데이터셋, 툴킷',
        'KPI 5개까지 ROI 측정',
        'AI 어시스턴트(월 100만 토큰)와 개선 항목',
        '월 최대 5,000만 토큰 추적',
        '데이터 7일 보관',
        '커뮤니티 지원',
      ],
    },
    {
      id: 'pro',
      name: 'Pro',
      tag: 'LV 2',
      line: '에이전트를 운영 중인 팀을 위해.',
      price: 49,
      per: '/월',
      cta: { label: '대기자 등록', to: 'waitlist' },
      intro: 'Free의 모든 기능에 추가로:',
      points: [
        '사용자 5명, 프로젝트 10개',
        '월 최대 2억 토큰 추적, 이후 100만 토큰당 $0.30',
        '데이터 14일 보관',
        '오토파일럿, 토픽, 무제한 ROI KPI',
        'SSO(OIDC, SAML)',
        'Slack, Microsoft Teams, 알림 채널, GitHub 앱',
        '이메일 지원',
      ],
      recommended: true,
    },
    {
      id: 'max',
      name: 'Max',
      tag: 'LV 3',
      line: '많은 에이전트를 운영하는 회사를 위해.',
      price: 199,
      per: '/월',
      cta: { label: '대기자 등록', to: 'waitlist' },
      intro: 'Pro의 모든 기능에 추가로:',
      points: [
        '사용자와 프로젝트 무제한',
        '월 최대 10억 토큰 추적, 이후 100만 토큰당 $0.20',
        '데이터 30일 보관',
        'SCIM, 맞춤 역할, 감사 로그',
        '조직 점수 라이브러리, 보호된 기준선, 릴리스 검토',
        '우선 지원',
      ],
    },
    {
      id: 'enterprise',
      name: 'Enterprise',
      tag: 'BOSS',
      line: '회사 전체를 위해, 호스팅 또는 내 서버에서.',
      price: '별도 문의',
      cta: { label: '영업팀 문의', to: 'contact' },
      intro: 'Max의 모든 기능에 추가로:',
      points: [
        '전용 배포, 또는 라이선스 키로 내 서버에 설치',
        '사용자 수, 데이터, 보관 기간 협의',
        '자체 암호화 키(KMS)와 HIPAA BAA',
        'SLA가 포함된 전담 지원',
      ],
    },
  ] satisfies Plan[] as Plan[],
  selfPlans: [
    {
      id: 'self',
      name: '셀프 호스팅',
      tag: 'HOME',
      line: '내 서버에서 운영하는 무료 셀프 호스팅 에디션.',
      price: 0,
      priceNote: '내 서버에서 무료, 사용량 제한 없음.',
      cta: { label: 'GitHub에서 배포', to: 'github' },
      intro: '한 팀에 필요한 모든 것:',
      points: [
        '게이트웨이, 탐색, 대시보드',
        '평가, 실험, 데이터셋, 툴킷',
        'SSO(OIDC, SAML), SCIM, 역할, 감사 로그',
        '텔레메트리는 내 저장소에 그대로',
        'GitHub 커뮤니티 지원',
      ],
    },
    {
      id: 'self-enterprise',
      name: 'Enterprise',
      tag: 'BOSS',
      line: 'Cloud의 기능을 내 서버에서.',
      price: '별도 문의',
      priceNote: '계약에 따른 라이선스.',
      cta: { label: '영업팀 문의', to: 'contact' },
      intro: '셀프 호스팅의 모든 기능에 추가로:',
      points: [
        'Salesforce, HubSpot, Zendesk, Snowflake 등의 근거로 확인하는 ROI',
        '자체 AI 제공업체로 실행하고 Slack과 Microsoft Teams에서도 쓰는 AI 어시스턴트',
        '토픽, 개선, 오토파일럿, 알림',
        '조직 전체 점수 라이브러리, 민감 정보 가리기, 릴리스 검토',
        'SLA가 포함된 전담 지원',
      ],
    },
  ] satisfies Plan[] as Plan[],
  compare: {
    title: '요금제 비교',
    feature: '기능',
    columns: {
      self: '셀프 호스팅',
      free: 'Free',
      pro: 'Pro',
      max: 'Max',
      enterprise: 'Enterprise',
    } satisfies Record<PlanColumn, string>,
    yes: '포함',
    no: '미포함',
    scroll: '옆으로 밀어 더 보기',
  },
  faqTitle: '자주 묻는 질문',
  questions: '궁금한 점이 있나요? 이메일:',
}

export const PRICING_COMPARE: CompareGroup[] = [
  {
    group: '비용과 가치',
    rows: [
      {
        name: '게이트웨이: 단일 엔드포인트, 폴백, 예산, 캐싱, 가드레일',
        feature: 'gateway',
        cells: [T, T, T, T, T],
      },
      { name: '시맨틱 캐시와 자동 라우팅', cells: [F, F, T, T, T] },
      {
        name: '에이전트별 ROI: 비용, 유효한 결과, 가치',
        feature: 'roi',
        cells: [F, 'KPI 5개', '무제한', '무제한', '무제한'],
      },
      { name: '모든 프로젝트를 아우르는 ROI', cells: [F, F, T, T, T] },
      {
        name: '비즈니스 시스템의 근거(Salesforce, HubSpot, Zendesk, 데이터 웨어하우스)',
        cells: [F, F, T, T, T],
      },
      {
        name: '개선: 순위를 매기고, 테스트하고, 검증한 절감안',
        feature: 'improvements',
        cells: [F, T, T, T, T],
      },
      { name: '월간 개선 조사 횟수', cells: [F, '5', '100', '무제한', '무제한'] },
      {
        name: '토픽: 사람들이 묻는 것과 각각의 비용',
        feature: 'topics',
        cells: [F, F, T, T, T],
      },
    ],
  },
  {
    group: '보기와 탐색',
    rows: [
      {
        name: '탐색: 세션, 트레이스, 로그, 메트릭',
        feature: 'explore',
        cells: [T, T, T, T, T],
      },
      {
        name: '대시보드',
        feature: 'dashboards',
        cells: ['무제한', '5', '무제한', '무제한', '무제한'],
      },
      {
        name: '비용, 오류, 품질 알림',
        feature: 'alerts',
        cells: [F, '이메일만', T, T, T],
      },
      {
        name: 'Slack, Microsoft Teams, PagerDuty, 웹훅 등으로 보내는 알림',
        cells: [F, F, T, T, T],
      },
      {
        name: '기본 저장소, ClickHouse, Prometheus, Loki, Tempo',
        feature: 'data-sources',
        cells: [T, T, T, T, T],
      },
      { name: 'SigNoz, GreptimeDB, PostHog를 저장소로 사용', cells: [F, F, T, T, T] },
    ],
  },
  {
    group: '품질',
    rows: [
      {
        name: '평가: 규칙 검사, LLM 심사, 사람의 점수',
        feature: 'evaluations',
        cells: [T, T, T, T, T],
      },
      { name: '운영 트래픽 실시간 점수', cells: ['무제한', '5', '20', '무제한', '무제한'] },
      { name: '월간 심사 결과 수', cells: ['무제한', '1만', '50만', '500만', '무제한'] },
      { name: '조직 점수 라이브러리, 정책, 보호된 점수', cells: [F, F, F, T, T] },
      { name: 'CI 게이트가 있는 실험', feature: 'experiments', cells: [T, T, T, T, T] },
      { name: '월간 실험 실행 횟수', cells: ['무제한', '15', '500', '무제한', '무제한'] },
      { name: '코딩 에이전트 실험용 샌드박스(E2B, Vercel)', cells: [F, F, T, T, T] },
      { name: '보호된 기준선', cells: [F, F, F, T, T] },
      {
        name: '데이터셋',
        feature: 'datasets',
        cells: ['무제한', '5', '100', '무제한', '무제한'],
      },
      { name: '개인정보 가리기, 보호된 데이터셋', cells: [F, F, T, T, T] },
      {
        name: '툴킷: 스킬, 프롬프트, 규칙, MCP 서버',
        feature: 'toolkit',
        cells: ['무제한', '25', '무제한', '무제한', '무제한'],
      },
      { name: '프롬프트 릴리스 검토', cells: [F, F, F, T, T] },
      { name: '데이터셋, 평가, 실험용 오토파일럿', cells: [F, F, T, T, T] },
    ],
  },
  {
    group: 'AI 어시스턴트',
    rows: [
      {
        name: 'AI 어시스턴트: 내 데이터로 답하고, 승인할 때만 변경',
        feature: 'ai-assistant',
        cells: [F, '월 100만 토큰', '월 2,000만 토큰', '무제한', '무제한'],
      },
      { name: '자체 AI 제공업체로 실행(OpenAI, Anthropic 등)', cells: [F, T, T, T, T] },
      { name: 'Slack과 Microsoft Teams에서 사용', cells: [F, F, T, T, T] },
      {
        name: 'GitHub: 스킬과 데이터셋 가져오기, 수정 풀 리퀘스트 열기',
        cells: [F, F, T, T, T],
      },
    ],
  },
  {
    group: '보안과 관리',
    rows: [
      { name: '역할과 팀', cells: [T, T, T, T, T] },
      { name: '맞춤 역할', cells: [T, F, F, T, T] },
      { name: 'SSO(OIDC, SAML)', cells: [T, F, T, T, T] },
      { name: 'SCIM', cells: [T, F, F, T, T] },
      { name: '2단계 인증과 패스키', cells: [T, T, T, T, T] },
      { name: '감사 로그', cells: [T, F, F, '30일', T] },
      { name: '조직 데이터 내보내기', cells: [T, T, T, T, T] },
      { name: '자체 암호화 키(KMS)', cells: [F, F, F, F, T] },
    ],
  },
  {
    group: '요금제',
    rows: [
      {
        name: '운영 위치',
        cells: [
          '내 서버',
          'OpenLIT Cloud(미국)',
          'OpenLIT Cloud(미국)',
          'OpenLIT Cloud(미국)',
          'Cloud 또는 내 서버',
        ],
      },
      { name: '사용자 수', cells: ['무제한', '1', '5', '무제한', '협의'] },
      { name: '프로젝트', cells: ['무제한', '2', '10', '무제한', '무제한'] },
      { name: '데이터 소스', cells: ['무제한', '2', '10', '무제한', '무제한'] },
      {
        name: '월간 추적 토큰',
        cells: [
          '무제한',
          '최대 5,000만',
          '최대 2억, 이후 100만당 $0.30',
          '최대 10억, 이후 100만당 $0.20',
          '협의',
        ],
      },
      { name: '데이터 보관', cells: ['직접 설정', '7일', '14일', '30일', '협의'] },
      {
        name: '지원',
        cells: ['커뮤니티', '커뮤니티', '이메일', '우선 지원', '전담, SLA 포함'],
      },
    ],
  },
]

export const PRICING_FAQ: PricingFaqItem[] = [
  {
    q: 'OpenLIT 요금은 얼마인가요?',
    a: '셀프 호스팅 에디션은 내 서버에서 무료입니다. OpenLIT Cloud는 Free $0, Pro 월 $49, Max 월 $199입니다. Enterprise는 OpenLIT이 호스팅하든 내 서버에서 운영하든 협의로 가격을 정합니다.',
  },
  {
    q: 'Cloud와 셀프 호스팅은 무엇이 다른가요?',
    a: '셀프 호스팅은 내 서버에서 직접 운영합니다. Cloud는 OpenLIT이 운영하며 ROI, AI 어시스턴트, 토픽, 개선, 알림 등을 더합니다. Enterprise는 라이선스 키로 이런 기능을 내 서버에서 쓸 수 있게 합니다.',
  },
  {
    q: '무료 셀프 호스팅 에디션에 제한이 있나요?',
    a: '체험판이 아니며 사용량 제한도 없습니다. 게이트웨이, 탐색, 대시보드, 평가, 실험, 데이터셋, 툴킷에 더해 SSO, SCIM, 역할, 감사 로그까지 포함됩니다.',
  },
  {
    q: '어떤 기능에 Cloud나 Enterprise가 필요한가요?',
    a: 'ROI, AI 어시스턴트, 토픽, 개선, 알림, GitHub 앱, SigNoz·GreptimeDB·PostHog 저장소, 그리고 조직 점수 라이브러리, 민감 정보 가리기, 보호된 기준선, 릴리스 검토 같은 조직 관리 기능입니다.',
  },
  {
    q: 'Free, Pro, Max는 어떻게 다른가요?',
    a: 'Free는 엔지니어 한 명을 위한 요금제입니다. 사용자 1명, 월 최대 5,000만 토큰 추적, 데이터 7일 보관에 한도가 작습니다. Pro는 사용자 5명, 최대 2억 토큰, 데이터 14일 보관, 오토파일럿, 토픽, SSO, 그리고 Slack, Microsoft Teams, GitHub 앱을 제공합니다. Max는 사용자 무제한, 최대 10억 토큰, 데이터 30일 보관, SCIM, 맞춤 역할, 감사 로그, 조직 관리 기능을 제공합니다. 모든 한도는 표에서 확인할 수 있습니다.',
  },
  {
    q: '어떤 토큰이 집계되나요?',
    a: '트레이스에 있는 모든 AI 호출의 입력, 출력, 캐시 쓰기 토큰입니다. 데이터 소스가 무엇이든, OpenLIT 저장소에 있든 자체 저장소에 있든 똑같이 집계합니다. 캐시 읽기는 집계하지 않습니다. 월 5,000만 토큰이면 엔지니어 한 명이 코딩 에이전트를 하루 세 시간씩 쓰는 양입니다.',
  },
  {
    q: '한도에 도달하면 어떻게 되나요?',
    a: 'Free에서는 먼저 알려 드리고 한 달이 지난 뒤부터, 5,000만 토큰을 넘으면 다음 달이나 업그레이드 전까지 처리를 멈춥니다. 이미 모은 데이터는 계속 볼 수 있습니다. Pro와 Max에서는 요금제 한도를 넘은 토큰에 100만당 $0.30 또는 $0.20이 청구되고, 직접 정한 월 상한을 넘지 않습니다. Pro의 기본 상한은 $150입니다. 이때 요금이 Max와 같아지므로 Max를 안내해 드립니다. Max의 기본 상한은 요금제 가격의 두 배입니다. 사용자 수나 프로젝트 같은 다른 한도는 업그레이드해야 늘어납니다. 더 낮은 요금제로 바꾸면 그 요금제의 보관 기간보다 오래된 데이터는 삭제됩니다.',
  },
  {
    q: 'AI 어시스턴트 사용량은 어떻게 계산하나요?',
    a: '토큰으로 계산하므로 긴 질문은 실제로 쓴 만큼 집계됩니다. Free는 월 100만 토큰, Pro는 월 2,000만 토큰, Max는 제한이 없습니다.',
  },
  {
    q: 'OpenLIT Cloud는 언제 열리나요?',
    a: '곧 열립니다. 대기자로 등록하면 오픈하는 날 알려 드립니다.',
  },
  {
    q: '어시스턴트를 쓰려면 자체 AI 제공업체가 필요한가요?',
    a: '네. Cloud에서든 내 서버에서든 어시스턴트는 직접 연결한 AI 제공업체로 실행되므로 모델 호출 비용은 본인 계정에 청구됩니다. OpenLIT의 MCP 서버를 통해 이미 쓰고 있는 AI 도구에서 OpenLIT을 사용할 수도 있습니다.',
  },
  {
    q: '내 데이터는 어디에 보관되나요?',
    a: 'OpenLIT은 데이터 소스를 통해 텔레메트리를 보관 중인 곳에서 읽고, 밖으로 복사하지 않습니다. OpenLIT Cloud는 현재 미국에서 운영됩니다. 셀프 호스팅이라면 모든 데이터가 내 서버에 남습니다.',
  },
  {
    q: 'SSO는 추가 요금이 있나요?',
    a: 'Cloud에서 SSO(OIDC, SAML)는 Pro부터, SCIM과 맞춤 역할, 감사 로그는 Max부터 제공됩니다. 무료 셀프 호스팅 에디션에는 모두 포함되어 있습니다.',
  },
]
