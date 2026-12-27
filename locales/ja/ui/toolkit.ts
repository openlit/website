import type en from '../../en/ui/toolkit'

/** Same shape as locales/en/ui/toolkit.ts. */
const words: typeof en = {
  give: ['スキルを配る', 'プロンプトを配る', 'ルールを配る', 'MCPサーバーを配る'],
  spoken: ['スキル', 'プロンプト', 'ルール', 'MCPサーバーの一覧'],
  same: [
    '同じスキルを、全エージェントに。',
    '同じプロンプトを、全エージェントに。',
    '同じルールを、全エージェントに。',
    '同じMCPサーバーを、全エージェントに。',
  ],
  publish: (v: number) => `v${v}を公開`,
  handed: (what: string, v: number) =>
    `${what}（v${v}）を、MCP経由ですべてのエージェントに配信しました。`,
  published: (v: number) => `v${v}が本番に。全エージェント更新済み。`,
  publishedStatus: (v: number) =>
    `v${v}をproductionラベル付きで公開しました。すべてのエージェントがv${v}を使っています。`,
  play: '▶ プレイ',
  playLabel: 'ツールキットのゲーム「ツール投げ」で遊ぶ',
}

export default words
