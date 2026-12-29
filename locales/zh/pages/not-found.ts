import type { NOT_FOUND as En_NOT_FOUND } from '@/data/not-found'

/** The 404 page under /zh. Same shape as data/not-found.ts. */
export const NOT_FOUND: typeof En_NOT_FOUND = {
  metaTitle: '页面不存在 | OpenLIT',
  eyebrow: '404 · 页面不存在',
  title: { before: '这个页面', marked: '不存在' },
  body: {
    before: '没有找到 ',
    fallback: '这个页面',
    after: '。它可能已被移动或改名。你可以搜索全站，或从下面的页面继续浏览。',
  },
  search: '搜索全站',
  home: '返回首页',
  popular: '热门页面',
  site: {
    home: { label: '首页', description: 'OpenLIT 是什么，如何运作' },
    pricing: { label: '价格', description: '免费自托管版、企业版和 Cloud' },
    compare: { label: '对比', description: 'OpenLIT 与 Langfuse、LangSmith 等工具的对比' },
    blogs: { label: '博客', description: '指南与深度文章（英文）' },
    videos: { label: '视频', description: '演示、演讲和短视频（英文）' },
  },
  productTitle: '用 OpenLIT 可以做什么',
  definition:
    'OpenLIT 是一个 AI 成本与 ROI 平台。它为每一次 AI 智能体运行定价，把成本和产出的结果对应起来，并按智能体展示 ROI，帮助团队砍掉浪费的 AI 开销，证明留下来的 AI 物有所值。',
  product: {
    observability: {
      label: '智能体可观测性',
      description: '追踪 LLM 调用、工具、MCP 和智能体的每一步',
    },
    evals: { label: '评估', description: 'LLM 评审、程序化评估和人工反馈' },
    guardrails: { label: '防护', description: '检测提示词注入、敏感话题，限制讨论范围' },
    prompts: { label: 'Prompt Hub', description: '带变量的版本化提示词，运行时拉取' },
    vault: { label: 'Vault', description: '加密存储 LLM API 密钥和其他密钥' },
    gpu: { label: 'GPU 监控', description: 'NVIDIA、AMD 和 Intel GPU 指标' },
  },
  start: {
    title: '两行代码开始追踪',
    body: '用 Docker 自托管 OpenLIT，再用 SDK 为你的应用接入追踪。',
    quickstart: '快速开始',
  },
}
