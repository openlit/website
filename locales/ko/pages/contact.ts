import type { CONTACT as En_CONTACT } from '@/data/contact'

/** /ko/contact. Same shape as data/contact.ts. */
export const CONTACT: typeof En_CONTACT = {
  title: 'OpenLIT 문의',
  description:
    '제품 문의, 보안 제보, 언론 문의는 contact@openlit.io로 보내 주세요. 본사는 인도 뉴델리에 있습니다. 셀프 호스팅은 영업 상담 없이 바로 시작할 수 있습니다.',
  schemaDescription: '이메일 contact@openlit.io. OpenLIT 본사는 인도 뉴델리에 있습니다.',
  crumbs: { home: '홈', page: '문의' },
  h1: '문의',
  intro: [
    '이메일 ',
    { text: 'contact@openlit.io', href: 'mailto:contact@openlit.io' },
    '로 연락해 주세요. OpenLIT 본사는 인도 델리주 뉴델리에 있습니다. 공개된 전화번호는 없습니다. 메일은 OpenLIT을 만드는 사람들이 직접 읽습니다.',
  ],
  sections: [
    {
      title: '메일에 적어 주세요',
      blocks: [
        {
          p: [
            '에이전트로 무엇을 하려는지, 어떤 SDK나 코딩 에이전트를 쓰는지, 셀프 호스팅 중인지 알려 주세요. 문제가 생겼다면 OpenLIT 버전, 배포 방식(Docker Compose 또는 Helm), 그리고 시크릿을 지운 짧은 트레이스나 로그를 함께 보내 주세요.',
          ],
        },
      ],
    },
    {
      title: '보안',
      blocks: [
        {
          p: [
            '취약점은 공개 이슈가 아니라 ',
            {
              text: 'GitHub 보안 정책',
              href: 'https://github.com/openlit/openlit/blob/main/SECURITY.md',
            },
            '에 따라 제보해 주세요. 사용 중인 API 키, Vault 시크릿, 고객 프롬프트는 이메일로 보내지 마세요.',
          ],
        },
      ],
    },
    {
      title: '메일 없이 직접 시작하기',
      blocks: [
        {
          p: [
            '문의하지 않아도 바로 시작할 수 있습니다. 셀프 호스팅 에디션은 Apache 2.0 라이선스로 무료입니다. 로컬 샌드박스 안내는 ',
            { text: '/ko/sandbox', href: '/sandbox' },
            '에 있습니다. API 키는 직접 띄운 OpenLIT 화면의 Settings → API Keys에서 만듭니다. 요금은 ',
            { text: '요금제 페이지', href: '/pricing' },
            '에서, CLI 설치 방법은 ',
            { text: 'CLI 문서', href: 'https://docs.openlit.io/latest/cli/installation' },
            '에서 확인하세요.',
          ],
        },
      ],
    },
    {
      title: '다른 채널',
      blocks: [
        {
          className: 'leading-relaxed',
          p: [
            '코드는 ',
            { text: 'GitHub', href: 'https://github.com/openlit/openlit' },
            '에 있습니다. 커뮤니티 대화는 ',
            { text: 'Discord', href: 'https://discord.com/invite/RbNPvG54' },
            '에서, 회사 소식은 ',
            { text: 'LinkedIn', href: 'https://www.linkedin.com/company/openlit/' },
            '에서 만나 보세요. 문서는 ',
            { text: 'docs.openlit.io', href: 'https://docs.openlit.io/latest/overview' },
            '에서 시작합니다.',
          ],
        },
      ],
    },
  ],
}
