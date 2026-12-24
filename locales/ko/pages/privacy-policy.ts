import type { PRIVACY as En_PRIVACY } from '@/data/privacy-policy'

const MAIL = { text: 'contact@openlit.io', href: 'mailto:contact@openlit.io' }

/** /ko/privacy-policy, a faithful translation. Same shape as data/privacy-policy.ts. */
export const PRIVACY: typeof En_PRIVACY = {
  title: '개인정보처리방침',
  description:
    'OpenLIT 개인정보처리방침: OpenLIT 웹사이트에서 정보를 수집, 이용, 보호하는 방법을 설명합니다. 셀프 호스팅 OpenLIT은 텔레메트리를 당사로 전송하지 않습니다.',
  schemaDescription: 'OpenLIT이 openlit.io에서 정보를 수집, 이용, 보호하는 방법.',
  home: '홈',
  notice:
    '이 한국어 번역본은 참고용입니다. 한국어본과 영어본의 내용이 다를 경우 영어본이 우선합니다.',
  updated: '최종 업데이트: 2025년 3월 9일',
  sections: [
    {
      title: '1. 개요',
      blocks: [
        {
          p: [
            'OpenLIT(이하 “당사”)은 웹사이트 ',
            { text: 'https://openlit.io', href: 'https://openlit.io' },
            '를 운영합니다. 본 개인정보처리방침은 이용자가 당사 웹사이트를 방문하거나 당사가 Apache 2.0 라이선스로 공개한 소프트웨어를 사용할 때 당사가 정보를 처리하는 방법을 설명합니다.',
          ],
        },
      ],
    },
    {
      title: '2. 수집하는 정보',
      blocks: [
        {
          p: [
            { strong: '웹사이트 분석:' },
            ' 당사는 Google Analytics(GA4)를 사용하여 방문한 페이지, 체류 시간, 지역 등 익명의 이용 데이터를 수집합니다. 이 데이터는 집계된 형태이며 개별 이용자를 식별하지 않습니다.',
          ],
        },
        {
          p: [
            { strong: '연락처 정보:' },
            ' 이용자가 ',
            MAIL,
            '로 이메일을 보내 문의하는 경우, 당사는 문의에 답변하기 위하여 이메일 주소와 메시지 내용을 수신하고 보관합니다.',
          ],
        },
        {
          p: [
            { strong: '셀프 호스팅 소프트웨어:' },
            ' OpenLIT은 Apache 2.0 라이선스로 공개되어 이용자가 자체 인프라에 배포하는 플랫폼입니다. 당사는 이용자가 설치한 OpenLIT이 처리하는 텔레메트리 데이터를 수집하거나, 접근하거나, 저장하지 않습니다.',
          ],
        },
      ],
    },
    {
      title: '3. 정보의 이용 목적',
      blocks: [
        { p: ['당사는 수집한 정보를 다음 목적으로 이용합니다.'] },
        {
          list: [
            ['방문자의 웹사이트 이용 방식 파악 및 콘텐츠 개선'],
            ['문의 및 지원 요청에 대한 답변'],
            ['웹사이트 성능 및 보안 모니터링'],
          ],
        },
      ],
    },
    {
      title: '4. 제3자 서비스',
      blocks: [
        {
          p: [
            '당사 웹사이트는 다음과 같은 제3자 서비스를 사용하며, 이들 서비스는 각자의 개인정보처리방침에 따라 데이터를 수집할 수 있습니다.',
          ],
        },
        {
          list: [
            [{ strong: 'Google Analytics(GA4)' }, ': 익명 이용 분석'],
            [{ strong: 'GitHub' }, ': GitHub API를 통한 공개 저장소 통계 표시'],
          ],
        },
      ],
    },
    {
      title: '5. 쿠키',
      blocks: [
        {
          p: [
            '당사 웹사이트는 라이트/다크 모드 설정을 기억하기 위하여 기능성 쿠키 하나(',
            { code: 'theme' },
            ')만 사용합니다. Google Analytics는 분석 목적으로 추가 쿠키를 설정할 수 있습니다. 쿠키는 브라우저 설정에서 비활성화할 수 있습니다.',
          ],
        },
      ],
    },
    {
      title: '6. 데이터 보관',
      blocks: [
        {
          p: [
            '분석 데이터는 Google Analytics의 기본 보관 설정(26개월)에 따라 보관됩니다. 이메일 내역은 문의를 처리하는 데 필요한 기간 동안 보관됩니다.',
          ],
        },
      ],
    },
    {
      title: '7. 이용자의 권리',
      blocks: [
        {
          p: [
            '이용자는 거주 지역에 따라 당사가 보유한 본인의 개인정보를 열람, 정정 또는 삭제할 권리를 가질 수 있습니다. 이러한 권리를 행사하려면 ',
            MAIL,
            '로 연락해 주시기 바랍니다.',
          ],
        },
      ],
    },
    {
      title: '8. 방침의 변경',
      blocks: [
        {
          p: [
            '당사는 본 개인정보처리방침을 수시로 변경할 수 있습니다. 변경 사항은 본 페이지 상단의 업데이트 날짜에 반영됩니다.',
          ],
        },
      ],
    },
    {
      title: '9. 문의',
      blocks: [{ p: ['본 개인정보처리방침에 관한 문의는 ', MAIL, '로 연락해 주시기 바랍니다.'] }],
    },
  ],
}
