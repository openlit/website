import type { NOT_FOUND as En_NOT_FOUND } from '@/data/not-found'
import { HOME_DEFINITION } from './home'

/** The 404 page under /ko. Same shape as data/not-found.ts. */
export const NOT_FOUND: typeof En_NOT_FOUND = {
  metaTitle: '페이지를 찾을 수 없음 | OpenLIT',
  eyebrow: '404 · 페이지를 찾을 수 없음',
  title: { before: '이 페이지는 ', marked: '존재하지 않습니다' },
  body: {
    before: '',
    fallback: '요청하신',
    after:
      ' 페이지를 찾을 수 없습니다. 옮겨졌거나 이름이 바뀌었을 수 있습니다. 사이트를 검색하거나 아래 페이지에서 이어서 둘러보세요.',
  },
  search: '사이트 검색',
  home: '홈으로 돌아가기',
  popular: '많이 찾는 페이지',
  site: {
    home: { label: '홈', description: 'OpenLIT이 무엇이고 어떻게 작동하는지' },
    pricing: { label: '요금제', description: '무료 셀프 호스팅, Enterprise, Cloud' },
    compare: { label: '비교', description: 'OpenLIT vs Langfuse, LangSmith 등' },
    blogs: { label: '블로그', description: '가이드와 심층 글(영어)' },
    videos: { label: '동영상', description: '데모, 발표, 쇼츠(영어)' },
  },
  productTitle: 'OpenLIT으로 할 수 있는 일',
  definition: HOME_DEFINITION,
  product: {
    observability: {
      label: '에이전트 관측 가능성',
      description: '모든 LLM 호출, 도구, MCP 호출, 에이전트 단계의 비용이 담긴 트레이스',
    },
    evals: {
      label: '평가',
      description: 'LLM 심사, 코드 기반 평가, 사람의 피드백',
    },
    guardrails: {
      label: '가드레일',
      description: '프롬프트 인젝션, 민감한 주제, 주제 제한 검사',
    },
    prompts: {
      label: 'Prompt Hub',
      description: '변수와 버전을 관리하고 런타임에 불러오는 프롬프트',
    },
    vault: { label: 'Vault', description: 'LLM API 키와 시크릿을 암호화해 보관' },
    gpu: {
      label: 'GPU 모니터링',
      description: 'AI 호출과 나란히 보는 NVIDIA, AMD, Intel GPU 메트릭',
    },
  },
  start: {
    title: '두 줄이면 추적 시작',
    body: 'Docker로 OpenLIT을 직접 호스팅한 다음, SDK로 앱을 연동하세요.',
    quickstart: '빠른 시작',
  },
}
