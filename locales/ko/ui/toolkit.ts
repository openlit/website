import type en from '../../en/ui/toolkit'

/** Same shape as locales/en/ui/toolkit.ts. */
const words: typeof en = {
  give: ['스킬 나눠 주기', '프롬프트 나눠 주기', '규칙 나눠 주기', 'MCP 서버 나눠 주기'],
  spoken: ['스킬', '프롬프트', '규칙', 'MCP 서버 목록'],
  same: [
    '모든 에이전트에 같은 스킬.',
    '모든 에이전트에 같은 프롬프트.',
    '모든 에이전트에 같은 규칙.',
    '모든 에이전트에 같은 MCP 서버.',
  ],
  publish: (v: number) => `v${v} 게시`,
  handed: (what: string, v: number) => `${what} v${v} 버전을 MCP로 모든 에이전트에 제공했습니다.`,
  published: (v: number) => `v${v} 운영 시작. 모두 업데이트됐어요.`,
  publishedStatus: (v: number) =>
    `v${v} 버전을 production 라벨로 게시했습니다. 이제 모든 에이전트가 v${v} 버전을 사용합니다.`,
  play: '▶ 플레이',
  playLabel: '툴킷 페이지 게임, 도구 던지기 플레이',
}

export default words
