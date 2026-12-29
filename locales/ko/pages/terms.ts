import type { TERMS as En_TERMS } from '@/data/terms'

/** /ko/terms, a faithful translation. Same shape as data/terms.ts. */
export const TERMS: typeof En_TERMS = {
  title: '서비스 이용약관',
  description:
    'OpenLIT 서비스 이용약관: OpenLIT 웹사이트와, Apache 2.0 라이선스에 따라 무료로 셀프 호스팅할 수 있는 OpenLIT 소프트웨어의 이용 조건입니다.',
  schemaDescription: 'OpenLIT 웹사이트 및 소프트웨어의 이용에 적용되는 약관.',
  home: '홈',
  notice:
    '이 한국어 번역본은 참고용입니다. 한국어본과 영어본의 내용이 다를 경우 영어본이 우선합니다.',
  updated: '최종 업데이트: 2025년 3월 9일',
  sections: [
    {
      title: '1. 약관의 동의',
      blocks: [
        {
          p: [
            '이용자는 OpenLIT 웹사이트 ',
            { text: 'https://openlit.io', href: 'https://openlit.io' },
            '(이하 “사이트”)에 접속하거나 이를 이용함으로써 본 서비스 이용약관에 구속되는 데 동의합니다. 동의하지 않는 경우 사이트를 이용하지 마시기 바랍니다.',
          ],
        },
      ],
    },
    {
      title: '2. Apache 2.0 라이선스로 공개된 소프트웨어',
      blocks: [
        {
          p: [
            'OpenLIT 소프트웨어는 소스 코드가 공개되어 있으며 Apache 2.0 라이선스에 따라 제공됩니다. 소프트웨어의 이용에는 해당 라이선스가 적용되며, 전문은 ',
            {
              text: 'github.com/openlit/openlit/blob/main/LICENSE',
              href: 'https://github.com/openlit/openlit/blob/main/LICENSE',
              newTab: true,
            },
            '에서 확인할 수 있습니다. 본 서비스 이용약관은 본 웹사이트의 이용에만 적용되며, 소프트웨어 자체의 이용에는 적용되지 않습니다.',
          ],
        },
      ],
    },
    {
      title: '3. 웹사이트 이용',
      blocks: [
        { p: ['이용자는 다음 행위를 하지 않을 것에 동의합니다.'] },
        {
          list: [
            ['불법적인 목적으로 사이트를 이용하는 행위'],
            ['사이트의 일부에 대하여 무단 접근을 시도하는 행위'],
            [
              '당사 서버에 과도한 부하를 주는 방식으로 사이트를 스크래핑, 크롤링 또는 색인하는 행위',
            ],
            ['OpenLIT을 사칭하거나 OpenLIT과의 관계를 허위로 표시하는 행위'],
          ],
        },
      ],
    },
    {
      title: '4. 지식재산권',
      blocks: [
        {
          p: [
            '텍스트, 그래픽, 로고, 문서를 포함한 사이트의 모든 콘텐츠는 OpenLIT이 소유하거나 사용 허락을 받은 것입니다. OpenLIT 명칭과 로고는 OpenLIT의 상표입니다. 사이트의 어떠한 내용도 당사 상표를 사용할 권리를 부여하지 않습니다.',
          ],
        },
      ],
    },
    {
      title: '5. 보증의 부인',
      blocks: [
        {
          p: [
            '사이트는 명시적이든 묵시적이든 어떠한 종류의 보증도 없이 “있는 그대로” 제공됩니다. 당사는 사이트가 중단되지 않거나, 오류가 없거나, 유해한 요소가 없음을 보증하지 않습니다.',
          ],
        },
      ],
    },
    {
      title: '6. 책임의 제한',
      blocks: [
        {
          p: [
            '법률이 허용하는 최대 범위에서, OpenLIT은 사이트의 이용으로 발생하는 간접적, 부수적, 특별 또는 결과적 손해에 대하여 책임을 지지 않습니다.',
          ],
        },
      ],
    },
    {
      title: '7. 제3자 링크',
      blocks: [
        {
          p: [
            '사이트에는 제3자 웹사이트로 연결되는 링크가 포함될 수 있습니다. 당사는 해당 사이트의 콘텐츠나 개인정보 처리 관행에 대하여 책임을 지지 않습니다.',
          ],
        },
      ],
    },
    {
      title: '8. 약관의 변경',
      blocks: [
        {
          p: [
            '당사는 본 약관을 수시로 변경할 수 있습니다. 변경 후에도 사이트를 계속 이용하면 변경된 약관에 동의한 것으로 봅니다.',
          ],
        },
      ],
    },
    {
      title: '9. 문의',
      blocks: [
        {
          p: [
            '본 약관에 관한 문의는 ',
            { text: 'contact@openlit.io', href: 'mailto:contact@openlit.io' },
            '로 연락해 주시기 바랍니다.',
          ],
        },
      ],
    },
  ],
}
