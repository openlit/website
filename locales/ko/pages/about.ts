import type { ABOUT as En_ABOUT } from '@/data/about'

/** /ko/about-us. Same shape as data/about.ts. */
export const ABOUT: typeof En_ABOUT = {
  meta: {
    title: 'OpenLIT 소개: AI 비용·ROI 플랫폼',
    description:
      'OpenLIT은 AI에 얼마가 들고 그만한 가치가 있는지 팀이 알 수 있게 돕습니다. OpenLIT의 이야기와 미션, GitHub에서 함께 만드는 기여자들을 만나 보세요.',
    keywords: [
      'OpenLIT 소개',
      'OpenLIT 팀',
      'OpenLIT 기여자',
      'AI 비용 ROI 플랫폼',
      'AI 에이전트 비용',
      'AI ROI',
    ],
    schemaDescription:
      'OpenLIT은 AI 비용·ROI 플랫폼입니다. AI 에이전트마다 드는 비용, 결과의 가치, 절감할 곳을 보여 줍니다.',
  },
  crumbs: { home: '홈', page: '소개' },
  title: '소개',
  hero: {
    line: 'AI의 가치를 팀이 볼 수 있게.',
    pixel: 'OpenLIT 소개',
    sub: 'OpenLIT은 AI 비용·ROI 플랫폼입니다. 에이전트마다 드는 비용, 결과의 가치, 절감할 곳을 보여 줍니다. 팀과 기여자 커뮤니티가 모두에게 공개된 곳에서 함께 만듭니다.',
    play: '수달과 낚시하기',
  },
  mission: {
    title: '우리의 미션',
    body: 'AI는 소프트웨어를 만드는 방식도, 회사가 돈을 쓰는 방식도 바꾸고 있습니다. 에이전트를 운영하는 팀이라면 에이전트마다 얼마가 들고 무엇을 돌려주는지 직접 확인할 수 있는 숫자로 알아야 합니다. 그렇게 되도록 돕는 것이 우리의 미션입니다.',
  },
  story: {
    title: '우리의 이야기',
    chapters: [
      {
        title: '시작',
        body: 'OpenLIT은 트레이스도, 비용도, 품질도 제대로 보이지 않는 채로 AI 앱을 출시하던 어려움에서 출발했습니다. 팀들은 돈이 어디로 가는지 모른 채 AI에 지출하고 있었습니다.',
      },
      {
        title: '지금까지 만든 것',
        body: '모델을 둘러싼 하나의 플랫폼입니다. 모든 호출이 지나는 게이트웨이, 직접 살펴보는 트레이스, 품질을 위한 평가와 실험, 그리고 모든 실행의 비용까지 담았습니다.',
      },
      {
        title: '앞으로 갈 곳',
        body: '비용에서 가치로 나아갑니다. 에이전트별 ROI, 대신 찾아 확인까지 해 주는 절감안, 그리고 직접 운영하고 싶지 않은 팀을 위한 OpenLIT Cloud입니다.',
      },
    ],
  },
  numbers: {
    title: '숫자로 보는 OpenLIT',
    stars: { label: 'openlit/openlit의 GitHub 스타', tag: '스타' },
    contributors: { label: '코드를 기여한 사람', tag: '팀' },
    downloads: { label: 'SDK 다운로드', tag: 'SDK' },
  },
  values: {
    title: '우리가 믿는 것',
    items: [
      {
        title: '확인할 수 있는 숫자',
        body: '모든 비용, 가치, 절감액은 그 근거가 된 실행까지 거슬러 올라가 볼 수 있습니다.',
      },
      {
        title: '데이터는 고객의 것',
        body: 'OpenLIT은 텔레메트리를 보관 중인 곳에서 그대로 읽고, 밖으로 복사하지 않습니다.',
      },
      {
        title: '직접 운영하면 무료',
        body: '셀프 호스팅 에디션은 내 서버에서 무료로 쓸 수 있고, SSO와 역할 관리도 포함됩니다.',
      },
      {
        title: '공개된 곳에서 개발',
        body: '모든 작업은 GitHub에서 이루어지고, 쓰는 사람들이 함께 방향을 만듭니다.',
      },
    ],
  },
  contributors: {
    title: '함께 만드는 사람들',
    before: '',
    after: '에 코드를 기여한 모든 분입니다. GitHub에서 실시간으로 불러옵니다.',
    count: (n: string) => `기여자 ${n}명`,
    tooltip: (login: string, n: string) => `${login} · 기여 ${n}회`,
    become: '기여자 되기',
    you: '나도?',
    loading: '기여자 불러오는 중',
  },
  join: {
    title: '함께해요',
    body: 'OpenLIT은 기여자와 사용자, 그리고 피드백과 함께 성장합니다. 버그를 고치거나 연동을 추가하거나, 다음에 무엇을 만들면 좋을지 알려 주세요.',
    contribute: {
      label: 'GitHub에서 기여하기',
      body: '버그 수정, 연동 추가, 문서 개선.',
    },
    star: { label: '프로젝트에 스타 주기', body: 'GitHub에서 모든 릴리스를 받아 보세요.' },
    docs: { label: '문서 보기', body: '시작하는 방법과 플랫폼을 살펴보세요.' },
  },
}
