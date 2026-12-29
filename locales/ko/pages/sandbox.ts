import type { SANDBOX as En_SANDBOX } from '@/data/sandbox'

/** /ko/sandbox. Same shape as data/sandbox.ts. */
export const SANDBOX: typeof En_SANDBOX = {
  title: 'OpenLIT 로컬 샌드박스',
  description:
    'Docker Compose로 무료 OpenLIT 샌드박스를 실행하고, 로컬 화면에서 API 키를 직접 만드세요. 신용카드도, 영업 문의 양식도 필요 없습니다.',
  schemaName: 'OpenLIT 로컬 샌드박스',
  schemaDescription: 'API 키를 직접 만들 수 있는 무료 OpenLIT Docker Compose 샌드박스.',
  crumbs: { home: '홈', page: '샌드박스' },
  h1: '로컬 샌드박스',
  intro: [
    'OpenLIT 샌드박스는 내 컴퓨터에서 실행하는 셀프 호스팅 스택입니다. Apache 2.0 라이선스로 무료이며, 신용카드도 라이선스 키도 영업 문의 양식도 필요 없습니다. OpenLIT Cloud는 아직 정식 공개되지 않았으므로, 오늘 바로 시작할 수 있는 테스트 환경은 이 샌드박스입니다.',
  ],
  sections: [
    {
      title: 'Docker Compose 시작하기',
      blocks: [
        {
          p: [
            'Docker와 Docker Compose가 필요합니다. 공개 저장소를 클론하고 저장소 루트에서 스택을 시작하세요. OpenLIT 컨테이너는 3000번 포트에서 화면을 제공하고, 4317(gRPC)과 4318(HTTP) 포트에서 SDK가 보내는 AI 호출을 받습니다. 트레이스, 메트릭, 로그는 ClickHouse에 저장됩니다. 프롬프트와 시크릿은 내 컴퓨터를 벗어나지 않습니다.',
          ],
        },
        {
          pre: `git clone https://github.com/openlit/openlit.git
cd openlit
docker compose up -d`,
        },
        {
          p: [
            'Kubernetes에서는 Helm 저장소 https://openlit.github.io/helm/ 을 추가하고 ',
            { code: 'helm install openlit openlit/openlit' },
            ' 명령을 실행하세요. 전체 안내는 ',
            {
              text: '설치 문서',
              href: 'https://docs.openlit.io/latest/openlit/installation',
            },
            '에 있습니다.',
          ],
        },
      ],
    },
    {
      title: 'API 키 직접 만들기',
      blocks: [
        {
          p: [
            'Compose가 정상 상태가 되면 http://localhost:3000 을 여세요. Settings, API Keys, Create API Key 순서로 이동합니다. 키 이름을 정하고 값을 보관하세요. 이 배포로 요청을 보낼 때 ',
            { code: 'Authorization: Bearer' },
            ' 헤더에 넣습니다. 커뮤니티 에디션 키로 API 키를 받는 엔드포인트를 호출할 수 있습니다. 요청할 수 있는 스코프 이름은 ingest, telemetry, prompts, vault, rule_engine, evaluation, chat, controller, db_config입니다. 프로그램에서는 이 목록을 ',
            { text: '/openapi.json', href: '/openapi.json', raw: true },
            '에서 읽을 수 있습니다.',
          ],
        },
      ],
    },
    {
      title: 'CLI 설치하고 트레이스 보내기',
      blocks: [
        {
          p: [
            '공식 CLI는 openlit/openlit 탭의 Homebrew formula입니다. formula 파일은 ',
            {
              text: 'github.com/openlit/homebrew-openlit',
              href: 'https://github.com/openlit/homebrew-openlit/blob/main/Formula/openlit.rb',
            },
            '에 공개되어 있습니다. Linux, Windows, Go 설치 방법은 ',
            { text: 'CLI 문서', href: 'https://docs.openlit.io/latest/cli/installation' },
            '를 참고하세요.',
          ],
        },
        {
          pre: `brew install openlit/openlit/openlit
openlit configure --endpoint http://127.0.0.1:4318`,
        },
        {
          className: 'leading-relaxed',
          p: [
            'Python, TypeScript, Go로 만든 에이전트는 ',
            { code: 'openlit.init()' },
            '을 호출해 같은 수신기로 데이터를 보낼 수 있습니다. 평가가 끝나면 운영 환경에서도 똑같은 Apache 2.0 빌드를 그대로 쓰면 됩니다. OpenLIT Cloud는 아직 출시 전이며, 요금제와 가격은 ',
            { text: '요금제 페이지', href: '/pricing' },
            '에서 확인할 수 있습니다. OSS 샌드박스는 계속 무료입니다.',
          ],
        },
      ],
    },
  ],
}
