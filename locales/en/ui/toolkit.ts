/** Words of components/features/scenes/toolkit.tsx. */
const words = {
  give: ['Hand out skill', 'Hand out prompt', 'Hand out rules', 'Hand out MCP server'],
  names: ['SKILL', 'PROMPT', 'RULES', 'MCP'],
  spoken: ['The skill', 'The prompt', 'The rules', 'The MCP server list'],
  same: [
    'Same skill, every agent.',
    'Same prompt, every agent.',
    'Same rules, every agent.',
    'Same MCP servers, every agent.',
  ],
  publish: (v: number) => `Publish v${v}`,
  board: (v: number) => `TOOLKIT v${v} · PRODUCTION`,
  served: 'SERVED OVER MCP',
  handed: (what: string, v: number) => `${what}, v${v}, served over MCP to all three agents.`,
  published: (v: number) => `v${v} is production. All agents updated.`,
  publishedStatus: (v: number) =>
    `Published v${v} with the production label. All three agents now use v${v}.`,
}

export default words
