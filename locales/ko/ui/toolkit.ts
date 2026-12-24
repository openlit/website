import type en from '../../en/ui/toolkit'

/** Same shape as locales/en/ui/toolkit.ts. */
const words: typeof en = {
  give: ['스킬 나눠 주기', '프롬프트 나눠 주기', '규칙 나눠 주기', 'MCP 서버 나눠 주기'],
  names: ['스킬', '프롬프트', '규칙', 'MCP'],
  spoken: ['스킬', '프롬프트', '규칙', 'MCP 서버 목록'],
  same: [
    '모든 에이전트에 같은 스킬.',
    '모든 에이전트에 같은 프롬프트.',
    '모든 에이전트에 같은 규칙.',
    '모든 에이전트에 같은 MCP 서버.',
  ],
  publish: (v: number) => `v${v} 게시`,
  board: (v: number) => `툴킷 v${v} · PRODUCTION`,
  served: 'MCP로 제공',
  handed: (what: string, v: number) =>
    `${what} v${v} 버전을 MCP로 에이전트 3개 모두에 제공했습니다.`,
  published: (v: number) => `v${v} 운영 시작. 모두 업데이트됐어요.`,
  publishedStatus: (v: number) =>
    `v${v} 버전을 production 라벨로 게시했습니다. 이제 에이전트 3개 모두 v${v} 버전을 사용합니다.`,
}

export default words
