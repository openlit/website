import type { GUIDES as En_GUIDES } from '@/data/guides'

/** /ko/guides and /ko/guides/<slug>. Same shape as data/guides.ts. */
export const GUIDES: typeof En_GUIDES = {
  meta: {
    title: 'LLM·에이전트 관측 가능성 도구 구매 가이드 (2026)',
    description:
      '2026년 LLM 및 AI 에이전트 관측 가능성 플랫폼 구매 가이드입니다. 비용 추적, 평가, 셀프 호스팅, 라이선스, 가격을 기준으로 비교합니다.',
    keywords: [
      'LLM 옵저버빌리티 도구 추천',
      'AI 에이전트 모니터링 플랫폼',
      'LLM 옵저버빌리티 비교',
      'LLM 모니터링 셀프 호스팅',
    ],
  },
  crumbs: { home: '홈', guides: '가이드' },
  header: { eyebrow: '리소스', title: '가이드', slugEyebrow: '가이드' },
  index: {
    h1: 'LLM·에이전트 관측 가능성 구매 가이드',
    sub: 'LLM과 AI 에이전트 관측 가능성 플랫폼을 라이선스, 셀프 호스팅, 비용 추적, 평가 기준으로 나란히 비교합니다.',
    pixel: '구매 가이드',
    allGuides: '전체 가이드',
    tools: (n: number) => `도구 ${n}개 비교`,
    updated: '업데이트',
    categories: {
      label: '유형별로 보기',
      all: '전체 가이드',
      buyer: '구매 가이드',
      howto: '사용 가이드',
    },
    search: {
      label: '가이드 검색',
      placeholder: '가이드 검색',
      empty: '일치하는 가이드가 없습니다. 검색어를 줄이거나 바꿔 보세요.',
      clear: '검색어 지우기',
    },
    howTo: '사용 가이드(영어)',
    howToLinks: [
      {
        href: '/blogs/monitor-claude-code-usage-and-cost',
        text: 'Claude Code 사용량과 비용 모니터링하기',
        note: ' (Codex, Cursor, OpenCode도 가능)',
      },
      {
        href: '/blogs/monitor-ollama-with-opentelemetry',
        text: 'Ollama 모니터링하기',
        note: ' (토큰, 지연 시간, GPU 메트릭)',
      },
      {
        href: '/blogs/openlit-openwebui',
        text: 'Open WebUI 모니터링: 토큰 사용량, 비용, 텔레메트리',
        note: '',
      },
      {
        href: '/blogs/protect-prompt-injection',
        text: '프롬프트 인젝션으로부터 LLM 앱 보호하기',
        note: '',
      },
    ],
  },
  guide: {
    back: '가이드 목록으로',
    eyebrow: '구매 가이드',
    updated: '최종 업데이트',
    by: 'OpenLIT 팀 작성',
    shortAnswer: '짧은 답',
    glance: '목록 한눈에 보기',
    table: '비교표',
    cols: { tool: '도구', license: '라이선스', selfHost: '셀프 호스팅', pricing: '요금 방식' },
    bestFor: '적합한 경우:',
    strengths: '강점',
    limitations: '한계',
    license: '라이선스:',
    selfHost: '셀프 호스팅:',
    website: '웹사이트',
    vs: (name: string) => `OpenLIT vs ${name}`,
    howToChoose: '고르는 방법',
    need: '필요한 것',
    pick: '추천',
    criteria: '평가 기준',
    methodology: (date: string) =>
      `조사 방법: ${date} 기준으로 각 도구의 공개 문서, 라이선스, 저장소를 비교했습니다. OpenLIT은 저희가 만든 제품입니다. 가격은 자주 바뀌므로 따로 적지 않았습니다. 각 업체 사이트에서 확인해 주세요. 잘못된 내용을 발견하면 contact@openlit.io로 알려 주세요.`,
    faq: '자주 묻는 질문',
    related: '관련 가이드',
    allComparisons: '전체 비교',
  },
}
