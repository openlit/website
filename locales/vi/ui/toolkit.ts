import type en from '../../en/ui/toolkit'

/** Same shape as locales/en/ui/toolkit.ts. */
const words: typeof en = {
  give: ['Phát skill', 'Phát prompt', 'Phát quy tắc', 'Phát MCP server'],
  names: ['SKILL', 'PROMPT', 'QUY TẮC', 'MCP'],
  spoken: ['Skill', 'Prompt', 'Bộ quy tắc', 'Danh sách MCP server'],
  same: [
    'Agent nào cũng chung một skill.',
    'Agent nào cũng chung một prompt.',
    'Agent nào cũng chung quy tắc.',
    'Agent nào cũng chung MCP server.',
  ],
  publish: (v: number) => `Phát hành v${v}`,
  board: (v: number) => `TOOLKIT v${v} · PRODUCTION`,
  served: 'CẤP QUA MCP',
  handed: (what: string, v: number) => `${what} v${v} đã được cấp qua MCP cho cả ba agent.`,
  published: (v: number) => `v${v} đã lên production. Mọi agent đã cập nhật.`,
  publishedStatus: (v: number) =>
    `Đã phát hành v${v} với nhãn production. Cả ba agent giờ dùng v${v}.`,
}

export default words
