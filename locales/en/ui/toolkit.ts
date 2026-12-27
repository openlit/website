/** Words of components/features/scenes/toolkit.tsx. */
const words = {
  give: ['Hand out skill', 'Hand out prompt', 'Hand out rules', 'Hand out MCP server'],
  spoken: ['The skill', 'The prompt', 'The rules', 'The MCP server list'],
  same: [
    'Same skill, every agent.',
    'Same prompt, every agent.',
    'Same rules, every agent.',
    'Same MCP servers, every agent.',
  ],
  publish: (v: number) => `Publish v${v}`,
  handed: (what: string, v: number) => `${what}, v${v}, served over MCP to every agent.`,
  published: (v: number) => `v${v} is production. All agents updated.`,
  publishedStatus: (v: number) =>
    `Published v${v} with the production label. Every agent now uses v${v}.`,
  play: '▶ PLAY',
  playLabel: 'Play Tool Toss, the Toolkit game',
}

export default words
