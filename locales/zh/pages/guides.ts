import type { GUIDES as En_GUIDES } from '@/data/guides'

/** /zh/guides and /zh/guides/<slug>. Same shape as data/guides.ts. */
export const GUIDES: typeof En_GUIDES = {
  meta: {
    title: 'LLM 与智能体可观测性选型指南（2026）',
    description:
      '盘点 2026 年最好的 LLM 可观测性平台和 AI 智能体可观测性平台，从成本追踪、评估、自托管、许可证和价格等方面逐一对比。',
    keywords: [
      '最佳 LLM 可观测性工具',
      '智能体可观测性平台',
      'LLM 可观测性对比',
      '自托管 LLM 可观测性',
    ],
  },
  crumbs: { home: '首页', guides: '指南' },
  header: { eyebrow: '资源', title: '指南', slugEyebrow: '指南' },
  index: {
    h1: 'LLM 与智能体可观测性选型指南',
    sub: '并排对比 LLM 可观测性和 AI 智能体可观测性平台，看许可证、自托管、成本追踪和评估。',
    pixel: '选型指南',
    allGuides: '全部指南',
    tools: (n: number) => `对比 ${n} 款工具`,
    updated: '更新于',
    categories: {
      label: '按类型筛选',
      all: '全部指南',
      buyer: '选型指南',
      howto: '操作指南',
    },
    search: {
      label: '搜索指南',
      placeholder: '搜索指南',
      empty: '没有匹配的指南。试试更少或不同的词。',
      clear: '清除搜索',
    },
    howTo: '操作指南（英文）',
    howToLinks: [
      {
        href: '/blogs/monitor-claude-code-usage-and-cost',
        text: '如何监控 Claude Code 的用量和成本',
        note: '（也适用于 Codex、Cursor 和 OpenCode）',
      },
      {
        href: '/blogs/monitor-ollama-with-opentelemetry',
        text: '如何监控 Ollama',
        note: '（Token、延迟和 GPU 指标）',
      },
      {
        href: '/blogs/openlit-openwebui',
        text: 'Open WebUI 监控：Token 用量、成本和遥测数据',
        note: '',
      },
      {
        href: '/blogs/protect-prompt-injection',
        text: '保护 LLM 应用免受提示词注入攻击',
        note: '',
      },
    ],
  },
  guide: {
    back: '返回指南',
    eyebrow: '选型指南',
    updated: '最后更新',
    by: 'OpenLIT 团队',
    shortAnswer: '简短回答',
    glance: '榜单速览',
    table: '对比表',
    cols: { tool: '工具', license: '许可证', selfHost: '自托管', pricing: '收费方式' },
    bestFor: '最适合：',
    strengths: '优势',
    limitations: '局限',
    license: '许可证：',
    selfHost: '自托管：',
    website: '官网',
    vs: (name: string) => `OpenLIT 对比 ${name}`,
    howToChoose: '如何选择',
    need: '如果你需要',
    pick: '推荐',
    criteria: '评估标准',
    methodology: (date: string) =>
      `方法说明：我们对比了截至 ${date} 各工具的公开文档、许可证和代码仓库。OpenLIT 是我们自己的产品。价格变动频繁，因此我们不列出价格，请以各厂商官网为准。发现错误？请发邮件到 contact@openlit.io。`,
    faq: '常见问题',
    related: '相关指南',
    allComparisons: '全部对比',
  },
}
