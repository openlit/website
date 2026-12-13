import type {
  CompareGroup,
  Plan,
  PlanColumn,
  PricingFaqItem,
  PRICING,
  PRICING_SCHEMA,
  PRICING_SEO,
} from './pricing'

/** /zh/pricing. Same shapes, prices and links as data/pricing.ts. */

export const PRICING_SCHEMA_ZH: typeof PRICING_SCHEMA = {
  categories: {
    self: '自托管软件',
    selfEnterprise: '需授权的自托管软件',
    cloud: '托管软件',
  },
  catalog: 'OpenLIT 价格',
  freeOffer: 'OpenLIT 的免费自托管版：在你自己的服务器上运行的 AI 成本与 ROI 平台。',
  selfService: {
    name: 'OpenLIT 自托管版',
    type: '自托管的 AI 成本与 ROI 平台',
    description: '在自己的服务器上免费运行 OpenLIT，或为它购买企业版授权。',
  },
  cloudService: {
    name: 'OpenLIT Cloud',
    type: '托管的 AI 成本与 ROI 平台',
    description: '由 OpenLIT 托管的 OpenLIT：Free、Pro、Max 与企业版，即将推出。',
  },
}

export const PRICING_SEO_ZH: typeof PRICING_SEO = {
  title: '价格：免费自托管、Cloud 与企业版',
  description:
    '在自己的服务器上免费运行 OpenLIT，或加入 OpenLIT Cloud 候补名单。Cloud Free 为 $0，Pro 与 Max 的价格在上线时公布，企业版与你商定。看看每个方案为 AI 成本与 ROI 提供了什么。',
  keywords: [
    'OpenLIT 价格',
    'OpenLIT 定价',
    'OpenLIT Cloud',
    'OpenLIT 企业版',
    'AI 成本平台价格',
    'AI ROI 平台',
    '自托管 AI 成本监控',
    'AI 网关价格',
  ],
}

const T = true
const F = false

export const PRICING_ZH: typeof PRICING = {
  crumbs: { home: '首页', page: '价格' },
  title: '价格',
  hero: {
    line: '免费起步，AI 见到回报再升级。',
    pixel: '一路升级',
    sub: '在自己的服务器上免费运行 OpenLIT，或加入 OpenLIT Cloud 候补名单：Free、Pro、Max 三档方案，以及面向整个公司的企业版。',
    play: '一级一级往上爬',
  },
  switch: {
    label: '你想怎样运行 OpenLIT',
    cloud: { name: 'Cloud', note: '我们来托管' },
    self: { name: '自托管', note: '你的服务器' },
  },
  plansTitle: '选择你的方案',
  cloudNote: 'OpenLIT Cloud 尚未开放。加入候补名单，开放当天我们会通知你。',
  selfNote: '免费自托管版今天就能用。企业版补上公司所需的能力。',
  recommended: '推荐',
  links: {},
  cloudPlans: [
    {
      id: 'free',
      name: 'Free',
      tag: 'LV 1',
      line: '我们替你托管，马上开始衡量。',
      price: 0,
      priceNote: '用量上限在上线时公布。',
      cta: { label: '加入候补名单', to: 'waitlist' },
      intro: '由 OpenLIT 托管，包含：',
      points: [
        '自托管版的全部功能',
        'AI 助手、Topics、Improvements 与告警',
        '助手使用 OpenLIT 自己的模型，无需任何配置',
        '社区支持',
      ],
    },
    {
      id: 'pro',
      name: 'Pro',
      tag: 'LV 2',
      line: '适合智能体已上生产的团队。',
      price: '上线时公布',
      priceNote: '价格在 Cloud 开放时公布。',
      cta: { label: '加入候补名单', to: 'waitlist' },
      intro: '包含 Free 的全部，另加：',
      points: ['更高的用量上限，上线时公布', '邮件支持'],
      recommended: true,
    },
    {
      id: 'max',
      name: 'Max',
      tag: 'LV 3',
      line: '适合运行大量智能体的公司。',
      price: '上线时公布',
      priceNote: '价格在 Cloud 开放时公布。',
      cta: { label: '加入候补名单', to: 'waitlist' },
      intro: '包含 Pro 的全部，另加：',
      points: ['最高的用量上限，上线时公布', '优先支持'],
    },
    {
      id: 'enterprise',
      name: '企业版',
      tag: 'BOSS',
      line: '面向整个公司，托管或部署在你的服务器上。',
      price: '联系我们',
      priceNote: '价格与你商定。',
      cta: { label: '联系销售', to: 'contact' },
      intro: '包含 Max 的全部，另加：',
      points: [
        '由 OpenLIT 托管，或凭许可证密钥部署在你自己的服务器上',
        '用量与条款与你商定',
        '专属支持',
        '协助推行单点登录、SCIM 与角色',
      ],
    },
  ] satisfies Plan[] as Plan[],
  selfPlans: [
    {
      id: 'self',
      name: '自托管',
      tag: 'HOME',
      line: '免费自托管版，运行在你自己的服务器上。',
      price: 0,
      priceNote: '在你的服务器上免费使用，上限由你设定。',
      cta: { label: '从 GitHub 部署', to: 'github' },
      second: { label: '阅读文档', to: 'docs' },
      intro: '一个团队需要的都在这里：',
      points: [
        'Gateway、ROI、Explore 与仪表盘',
        '评估、实验、数据集与 Toolkit',
        '单点登录（OIDC 与 SAML）、SCIM、角色与审计日志',
        '遥测数据留在你自己的存储里',
        'GitHub 社区支持',
      ],
    },
    {
      id: 'self-enterprise',
      name: '企业版',
      tag: 'BOSS',
      line: 'Cloud 的功能，运行在你自己的服务器上。',
      price: '联系我们',
      priceNote: '按组织授权。',
      cta: { label: '联系销售', to: 'contact' },
      intro: '包含自托管版的全部，另加：',
      points: [
        'AI 助手使用你自己的 AI 服务商，并可在 Slack 和 Microsoft Teams 中使用',
        'Topics、Improvements 与告警',
        '来自 Salesforce、HubSpot、Zendesk、Snowflake 等系统的 ROI 佐证',
        '组织级评分库、脱敏与发布评审',
        '专属支持',
      ],
    },
  ] satisfies Plan[] as Plan[],
  compare: {
    title: '方案对比',
    feature: '功能',
    columns: {
      self: '自托管',
      free: 'Free',
      pro: 'Pro',
      max: 'Max',
      enterprise: '企业版',
    } satisfies Record<PlanColumn, string>,
    yes: '包含',
    no: '不包含',
    note: 'Cloud 用量上限以及 Pro、Max 的价格在 Cloud 开放时公布。',
    scroll: '滑动查看更多方案',
  },
  faqTitle: '常见问题',
  questions: '还有疑问？写信至',
}

export const PRICING_COMPARE_ZH: CompareGroup[] = [
  {
    group: '成本与价值',
    rows: [
      {
        name: 'Gateway：统一入口、故障切换、预算、缓存、防护',
        feature: 'gateway',
        cells: [T, T, T, T, T],
      },
      { name: '语义缓存与自动路由', cells: [F, T, T, T, T] },
      {
        name: '每个智能体的 ROI：成本、站得住的结果、价值',
        feature: 'roi',
        cells: [T, T, T, T, T],
      },
      { name: '跨所有项目的 ROI', cells: [F, T, T, T, T] },
      { name: '来自业务系统的佐证（Salesforce、HubSpot、Zendesk、数仓）', cells: [F, T, T, T, T] },
      {
        name: 'Improvements：按节省排序、经过测试和验证',
        feature: 'improvements',
        cells: [F, T, T, T, T],
      },
      { name: 'Topics：用户在问什么，每类请求花多少', feature: 'topics', cells: [F, T, T, T, T] },
    ],
  },
  {
    group: '查看与探索',
    rows: [
      { name: 'Explore：会话、追踪、日志与指标', feature: 'explore', cells: [T, T, T, T, T] },
      { name: '仪表盘', feature: 'dashboards', cells: [T, T, T, T, T] },
      {
        name: '告警发送到 Slack、Microsoft Teams、PagerDuty、邮件等',
        feature: 'alerts',
        cells: [F, T, T, T, T],
      },
      {
        name: '内置存储、ClickHouse、Prometheus、Loki 与 Tempo',
        feature: 'data-sources',
        cells: [T, T, T, T, T],
      },
      { name: '以 SigNoz、GreptimeDB 和 PostHog 作为存储', cells: [F, T, T, T, T] },
    ],
  },
  {
    group: '质量',
    rows: [
      { name: '评估：检查、LLM 评审、人工评分', feature: 'evaluations', cells: [T, T, T, T, T] },
      { name: '组织评分库、策略与受保护的评分', cells: [F, T, T, T, T] },
      { name: '带 CI 门禁的实验', feature: 'experiments', cells: [T, T, T, T, T] },
      { name: '受保护的基线', cells: [F, T, T, T, T] },
      { name: '数据集', feature: 'datasets', cells: [T, T, T, T, T] },
      { name: '个人数据脱敏、受保护的数据集', cells: [F, T, T, T, T] },
      {
        name: 'Toolkit：技能、提示词、规则与 MCP 服务器',
        feature: 'toolkit',
        cells: [T, T, T, T, T],
      },
      { name: '提示词发布评审', cells: [F, T, T, T, T] },
      { name: '数据集、评估与实验的自动驾驶', cells: [F, T, T, T, T] },
    ],
  },
  {
    group: 'AI 助手',
    rows: [
      {
        name: 'AI 助手：依据你的数据作答，只在你批准后改动',
        feature: 'ai-assistant',
        cells: [F, T, T, T, T],
      },
      { name: '使用 OpenLIT 自己的模型，无需配置', cells: [F, T, T, T, '限 Cloud'] },
      { name: '在 Slack 和 Microsoft Teams 中使用', cells: [F, T, T, T, T] },
      { name: 'GitHub：导入技能与数据集，提交修复 PR', cells: [F, T, T, T, T] },
    ],
  },
  {
    group: '安全与管理',
    rows: [
      { name: '角色、团队与自定义角色', cells: [T, T, T, T, T] },
      { name: '单点登录（OIDC 与 SAML）与 SCIM', cells: [T, T, T, T, T] },
      { name: '两步验证与通行密钥', cells: [T, T, T, T, T] },
      { name: '审计日志', cells: [T, T, T, T, T] },
      { name: '组织数据导出', cells: [T, T, T, T, T] },
    ],
  },
  {
    group: '方案',
    rows: [
      {
        name: '运行在哪里',
        cells: [
          '你的服务器',
          'OpenLIT Cloud',
          'OpenLIT Cloud',
          'OpenLIT Cloud',
          'Cloud 或你的服务器',
        ],
      },
      { name: '用量上限', cells: ['由你设定', '上线时公布', '更高', '最高', '与你商定'] },
      { name: '支持', cells: ['社区', '社区', '邮件', '优先', '专属'] },
    ],
  },
]

export const PRICING_FAQ_ZH: PricingFaqItem[] = [
  {
    q: 'OpenLIT 怎么收费？',
    a: '自托管版在你自己的服务器上免费使用。OpenLIT Cloud 的 Free 方案为 $0，Pro 和 Max 的价格在 Cloud 开放时公布。企业版价格与你商定，可由 OpenLIT 托管，也可部署在你自己的服务器上。',
  },
  {
    q: 'Cloud 和自托管有什么区别？',
    a: '自托管运行在你的服务器上，由你来运维。Cloud 由 OpenLIT 运行，并提供组织所需的功能：AI 助手、Topics、Improvements、告警等。企业版凭许可证密钥把这些功能带到你自己的服务器上。',
  },
  {
    q: '免费自托管版有限制吗？',
    a: '它不是试用版。它包含 Gateway、ROI、Explore、仪表盘、评估、实验、数据集和 Toolkit，以及单点登录、SCIM、角色和审计日志。用量上限由你自己设定。',
  },
  {
    q: '哪些功能需要 Cloud 或企业版？',
    a: 'AI 助手、Topics、Improvements、告警、GitHub 应用，SigNoz、GreptimeDB 和 PostHog 存储，来自业务系统的 ROI 佐证，以及组织评分库、脱敏、受保护的基线和发布评审等组织级管控。',
  },
  {
    q: 'Free、Pro 和 Max 有什么不同？',
    a: '三者功能相同，区别在于用量上限和支持：Pro 上限更高并提供邮件支持，Max 上限最高并提供优先支持。上限和价格在 Cloud 开放时公布。',
  },
  {
    q: 'OpenLIT Cloud 什么时候开放？',
    a: '很快。加入候补名单，开放当天我们会通知你，并告诉你 Pro 和 Max 的价格。',
  },
  {
    q: '助手需要我自己的 AI 服务商吗？',
    a: '在 Cloud 中不需要：助手使用 OpenLIT 自己的模型，无需任何配置。部署在你自己的服务器上时，企业版使用你接入的 AI 服务商。',
  },
  {
    q: '我的数据存放在哪里？',
    a: 'OpenLIT 通过数据源在你存放遥测数据的地方读取，不会把它复制出去。自托管时，一切都留在你的服务器上。',
  },
  {
    q: '单点登录要额外付费吗？',
    a: '不需要。单点登录（OIDC 与 SAML）、SCIM、角色、两步验证和审计日志包含在每个方案中，免费自托管版也不例外。',
  },
]
