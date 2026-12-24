import type en from '../../en/ui/toolkit'

/** Same shape as locales/en/ui/toolkit.ts. */
const words: typeof en = {
  give: ['分发技能', '分发提示词', '分发规则', '分发 MCP 服务器'],
  names: ['技能', '提示词', '规则', 'MCP'],
  spoken: ['技能', '提示词', '规则', 'MCP 服务器列表'],
  same: [
    '同一个技能，每个智能体都有。',
    '同一个提示词，人人一致。',
    '同一套规则，人人遵守。',
    '同一组 MCP 服务器，人人可用。',
  ],
  publish: (v: number) => `发布 v${v}`,
  board: (v: number) => `工具箱 v${v} · PRODUCTION`,
  served: '经 MCP 提供',
  handed: (what: string, v: number) => `${what} v${v} 已经 MCP 发给全部三个智能体。`,
  published: (v: number) => `v${v} 已上线，所有智能体同步。`,
  publishedStatus: (v: number) => `已发布 v${v} 并标为 production，三个智能体都已用上 v${v}。`,
}

export default words
