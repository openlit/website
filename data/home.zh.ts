import type {
  HOME_CTA as EnCta,
  HOME_FAQ as EnFaq,
  HOME_HERO as EnHero,
  HOME_PILLARS as EnPillars,
  HOME_SCHEMA as EnSchema,
  HOME_SECTIONS as EnSections,
  HOME_STATS as EnStats,
} from './home'

/**
 * The home page's words in Simplified Chinese (/zh). Same shape as
 * data/home.ts; written for Chinese readers, not word for word.
 */

export const HOME_TITLE_ZH: string = '每个 AI 智能体的成本与 ROI'

export const HOME_DESCRIPTION_ZH: string =
  'OpenLIT 衡量 AI 成本与 ROI：每次智能体运行的成本、每个结果的价值、每个智能体的 ROI。砍掉浪费的 AI 开销，向财务证明价值。'

export const HOME_DEFINITION_ZH: string =
  'OpenLIT 是一个 AI 成本与 ROI 平台。它为每次 AI 智能体运行定价，把运行和它带来的成果挂钩，并算出每个智能体的 ROI，让团队砍掉浪费的 AI 开销，证明留下的 AI 物有所值。'

export const HOME_KEYWORDS_ZH: string[] = [
  'AI 成本与 ROI',
  'AI ROI',
  'AI 投资回报率',
  '衡量 AI ROI',
  'AI 成本管理',
  'AI 成本优化',
  'AI 开销管理',
  '智能体运行成本',
  '智能体 ROI',
  'AI 预算管理',
  'AI FinOps',
  'LLM 成本追踪',
]

export const HOME_APP_CATEGORY_ZH: string = '面向 AI 智能体的成本与 ROI 平台'

/** data/home.ts HOME_FEATURE_LIST, in the same order. */
export const HOME_FEATURE_LIST_ZH: string[] = [
  '每个 AI 智能体的成本、价值与 ROI',
  '带缓存、预算和自动故障切换的 AI 网关',
  '能排查运行、搭仪表盘、写评估、设告警的 AI 助手',
  '智能体运行浏览器，每次模型调用和工具调用的成本都看得到',
  '按智能体、模型、团队和客户拆分的 AI 成本仪表盘',
  '话题：用户问了 AI 什么，每个话题花了多少',
  '按金额排序、上线前先验证的节省建议',
  '推送到 Slack、Teams、PagerDuty 和邮件的 AI 成本告警',
  '42 个预设的 LLM 评估',
  '与基线对比质量和成本的实验',
  '取自生产流量的测试数据集',
  '所有智能体共用的技能、提示词和 MCP 服务器',
  '原地读取 ClickHouse、Grafana Tempo、Prometheus 和 Loki',
]

/** data/home.ts HOME_SCHEMA: the site-wide JSON-LD on /zh pages. */
export const HOME_SCHEMA_ZH: typeof EnSchema = {
  knowsAbout: [
    'AI 成本与 ROI',
    'AI ROI 衡量',
    'AI 成本管理',
    'AI 开销优化',
    'AI FinOps',
    'AI 智能体成本追踪',
    'LLM 成本追踪',
    'AI 网关',
    'AI 智能体可观测性',
    'LLM 可观测性',
    'LLM 评估',
    '提示词管理',
  ],
  alternateName: [
    'OpenLIT AI 成本与 ROI 平台',
    'OpenLIT AI 网关',
    'OpenLIT AI 智能体可观测性平台',
    'OpenLIT LLM 可观测性平台',
  ],
  docsName: 'OpenLIT 文档',
  founderTitle: '创始人',
}

export const HOME_HERO_ZH: typeof EnHero = {
  line: '智能体不变，账单变小。',
  pixel: 'ROI 更高',
}

export const HOME_SECTIONS_ZH: typeof EnSections = {
  monitor: { title: '每次运行的成本与价值' },
  stats: { title: '团队看到的变化' },
  why: { title: '为什么选 OpenLIT' },
  team: {
    title: '适合每个团队',
    sub: '从两人创业公司，到全球化企业。',
  },
  faq: { title: '常见问题' },
}

export const HOME_STATS_ZH: typeof EnStats = [
  {
    value: '47%',
    tag: 'ROI',
    meter: 47,
    label: '每次运行都挂钩成果后，每个 AI 智能体的 ROI 提升',
  },
  {
    value: '24%',
    tag: '成本',
    meter: 24,
    label: '第一轮削减之后，每次智能体运行的成本下降',
  },
  {
    value: '86%',
    tag: '浪费',
    meter: 86,
    label: '花在毫无回报的运行上的 AI 开销减少',
  },
]

export const HOME_PILLARS_ZH: typeof EnPillars = [
  {
    title: '用你现有的数据',
    body: '已经在记录 AI 调用？直接连上现有的存储。数据不用搬，代码不用改。',
  },
  {
    title: '或者几分钟接入',
    body: '一行 SDK 代码，或让调用经过网关。从第一天起，每次调用都有价格。',
  },
  {
    title: '价值由我们来算',
    body: '每个智能体花了多少、带回多少、AI 开销该从哪里砍，我们替你算清楚。',
  },
]

export const HOME_FAQ_ZH: typeof EnFaq = [
  {
    q: '如何衡量 AI 的 ROI？',
    a: '按智能体来衡量：先算出每次运行花了多少，再把它带来的成果记在它名下，比如关闭一张工单、节省一小时、筛出一条合格线索。OpenLIT 按你实际支付的费率为每次运行定价，让你为每种成果设定价值，再按智能体、团队和客户，用价值除以成本。ROI 因此是一个可以核对的数字，而不是估算。',
  },
  {
    q: 'OpenLIT 如何算出一次智能体运行的成本？',
    a: '一次运行里的每次模型调用、工具调用和重试，都按 token 用量和供应商费率定价，你谈下的折扣也算在内，再汇总成这次运行的成本。OpenLIT 直接读取 AI 已有的调用记录，无论在 ClickHouse、Grafana 还是 Prometheus，也可以只接入一行 OpenLIT SDK。',
  },
  {
    q: '如何在不牺牲质量的前提下减少 AI 开销？',
    a: '找出换成更便宜的模型也能给出相同答案的运行、可以缓存的调用，以及失控的循环。OpenLIT 会逐一标出并算好价格，动手之前你就知道每月能省多少；改完之后，每个智能体的 ROI 会告诉你质量有没有守住。',
  },
  {
    q: '衡量 AI 成本需要迁移数据吗？',
    a: '不需要。OpenLIT 在 AI 调用已经落地的地方直接读取，不用迁移，也不用改代码。连上你现在用的存储即可；如果还没有任何地方记录调用，加一行 OpenLIT SDK 就行。存储里已有的历史数据，从一开始就计入成本和 ROI。',
  },
  {
    q: '如何让 AI 智能体不超预算？',
    a: '为每个智能体、团队或客户设定每月 AI 预算，OpenLIT 会按每次运行跟踪花费。预算快用完时提前提醒你，而不是等账单到了才发现；它还会指出是哪个智能体、哪个模型在烧钱，方便你设上限、改用更便宜的模型，或修掉背后的循环。',
  },
  {
    q: 'OpenLIT 怎么收费？',
    a: '自行部署 OpenLIT 完全免费，不限席位，不限用量。企业版为大型组织增加 RBAC、审计日志等管控功能。全托管的 OpenLIT Cloud 即将上线：加入候补名单，开放当天就能收到通知并看到定价。',
  },
]

export const HOME_CTA_ZH: typeof EnCta = {
  title: '算清你的 AI 值多少',
  body: 'OpenLIT Cloud 即将上线。加入候补名单，开放当天我们会第一时间通知你。',
  waitlist: '加入候补名单',
  strip: [
    '每次智能体运行的成本，精确到分',
    '每个结果的价值',
    '每个智能体的 ROI',
    '用 AI 之前与之后',
    '该砍掉哪些 AI 开销',
    '超支之前就管住 AI 预算',
    '财务信得过的 ROI 报告',
  ],
}
