import type en from '../../en/ui/toolkit'

/** Same shape as locales/en/ui/toolkit.ts. */
const words: typeof en = {
  give: ['スキルを配る', 'プロンプトを配る', 'ルールを配る', 'MCPサーバーを配る'],
  names: ['スキル', 'プロンプト', 'ルール', 'MCP'],
  spoken: ['スキル', 'プロンプト', 'ルール', 'MCPサーバーの一覧'],
  same: [
    '同じスキルを、全エージェントに。',
    '同じプロンプトを、全エージェントに。',
    '同じルールを、全エージェントに。',
    '同じMCPサーバーを、全エージェントに。',
  ],
  publish: (v: number) => `v${v}を公開`,
  board: (v: number) => `ツールキット v${v} · PRODUCTION`,
  served: 'MCPで配信',
  handed: (what: string, v: number) =>
    `${what}（v${v}）を、MCP経由で3つのエージェントすべてに配信しました。`,
  published: (v: number) => `v${v}が本番に。全エージェント更新済み。`,
  publishedStatus: (v: number) =>
    `v${v}をproductionラベル付きで公開しました。3つのエージェントすべてがv${v}を使っています。`,
}

export default words
