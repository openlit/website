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
    description: '由 OpenLIT 托管的 OpenLIT：Free、每月 $49 的 Pro、每月 $199 的 Max 与企业版，即将推出。',
  },
}

export const PRICING_SEO_ZH: typeof PRICING_SEO = {
  title: '价格：免费自托管、Cloud 与企业版',
  description:
    '在自己的服务器上免费运行 OpenLIT，或加入 OpenLIT Cloud 候补名单。Cloud Free 为 $0，Pro 每月 $49，Max 每月 $199，企业版与你商定。看看每个方案为 AI 成本与 ROI 提供了什么。',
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
  cloudNote: 'OpenLIT Cloud 尚未开放。加入候补名单，开放当天我们会通知你。方案可随时更改或取消，不会删除任何内容。',
  selfNote: '免费自托管版今天就能用。企业版补上公司所需的能力。',
  recommended: '推荐',
  links: {},
  cloudPlans: [
    {
      id: 'free',
      name: 'Free',
      tag: 'LV 1',
      line: '我们替你托管，一位工程师马上开始衡量。',
      price: 0,
      cta: { label: '加入候补名单', to: 'waitlist' },
      intro: '由 OpenLIT 托管，包含：',
      points: [
        'Gateway、Explore、仪表盘、评估、实验、数据集与 Toolkit',
        '最多 5 个 KPI 的 ROI',
        'AI 助手（每月 100 万 token）与 Improvements 发现',
        '每月追踪最多 5000 万 token',
        '数据保留 7 天',
        '社区支持',
      ],
    },
    {
      id: 'pro',
      name: 'Pro',
      tag: 'LV 2',
      line: '适合智能体已上生产的团队。',
      price: 49,
      per: '/月',
      cta: { label: '加入候补名单', to: 'waitlist' },
      intro: '包含 Free 的全部，另加：',
      points: [
        '5 个席位与 10 个项目',
        '每月追踪最多 2 亿 token，超出部分每 100 万收 $0.30',
        '数据保留 30 天',
        '自动驾驶、Topics 与不限数量的 ROI KPI',
        '单点登录（OIDC 与 SAML）',
        'Slack、Microsoft Teams、告警渠道与 GitHub 应用',
        '邮件支持',
      ],
      recommended: true,
    },
    {
      id: 'max',
      name: 'Max',
      tag: 'LV 3',
      line: '适合运行大量智能体的公司。',
      price: 199,
      per: '/月',
      cta: { label: '加入候补名单', to: 'waitlist' },
      intro: '包含 Pro 的全部，另加：',
      points: [
        '不限席位与项目',
        '每月追踪最多 10 亿 token，超出部分每 100 万收 $0.20',
        '数据保留 90 天',
        'SCIM、自定义角色与一年的审计日志',
        '组织评分库、受保护的基线与发布评审',
        '优先支持',
      ],
    },
    {
      id: 'enterprise',
      name: '企业版',
      tag: 'BOSS',
      line: '面向整个公司，托管或部署在你的服务器上。',
      price: '联系我们',
      cta: { label: '联系销售', to: 'contact' },
      intro: '包含 Max 的全部，另加：',
      points: [
        '专属部署，或凭许可证密钥部署在你自己的服务器上',
        '席位、数据量与保留期与你商定',
        '自有加密密钥（KMS）与 HIPAA BAA',
        '含 SLA 的专属支持',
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
      priceNote: '在你的服务器上免费使用，没有用量上限。',
      cta: { label: '从 GitHub 部署', to: 'github' },
      second: { label: '阅读文档', to: 'docs' },
      intro: '一个团队需要的都在这里：',
      points: [
        'Gateway、Explore 与仪表盘',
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
      priceNote: '按合同授权。',
      cta: { label: '联系销售', to: 'contact' },
      intro: '包含自托管版的全部，另加：',
      points: [
        'ROI，以及来自 Salesforce、HubSpot、Zendesk、Snowflake 等系统的佐证',
        'AI 助手使用你自己的 AI 服务商，并可在 Slack 和 Microsoft Teams 中使用',
        'Topics、Improvements、自动驾驶与告警',
        '组织级评分库、脱敏与发布评审',
        '含 SLA 的专属支持',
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
    note: 'token 指你的 AI 调用的输入、输出与缓存写入 token，从任何数据源的追踪数据中计算；缓存读取不计入。5000 万约为一位工程师每天使用编码智能体三小时的用量。Free 超出上限并提前一个月提醒后暂停处理；Pro 和 Max 超出部分按量计费，以你设定的每月上限为准。其他上限需要升级。',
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
      { name: '语义缓存与自动路由', cells: [F, F, T, T, T] },
      {
        name: '每个智能体的 ROI：成本、站得住的结果、价值',
        feature: 'roi',
        cells: [F, '5 个 KPI', '不限', '不限', '不限'],
      },
      { name: '跨所有项目的 ROI', cells: [F, F, T, T, T] },
      { name: '来自业务系统的佐证（Salesforce、HubSpot、Zendesk、数仓）', cells: [F, F, T, T, T] },
      {
        name: 'Improvements：按节省排序、经过测试和验证',
        feature: 'improvements',
        cells: [F, T, T, T, T],
      },
      { name: '每月 Improvements 调查次数', cells: [F, '5', '100', '不限', '不限'] },
      { name: 'Topics：用户在问什么，每类请求花多少', feature: 'topics', cells: [F, F, T, T, T] },
    ],
  },
  {
    group: '查看与探索',
    rows: [
      { name: 'Explore：会话、追踪、日志与指标', feature: 'explore', cells: [T, T, T, T, T] },
      { name: '仪表盘', feature: 'dashboards', cells: ['不限', '5', '不限', '不限', '不限'] },
      { name: '成本、错误与质量告警', feature: 'alerts', cells: [F, '仅邮件', T, T, T] },
      { name: '告警发送到 Slack、Microsoft Teams、PagerDuty、Webhook 等', cells: [F, F, T, T, T] },
      {
        name: '内置存储、ClickHouse、Prometheus、Loki 与 Tempo',
        feature: 'data-sources',
        cells: [T, T, T, T, T],
      },
      { name: '以 SigNoz、GreptimeDB 和 PostHog 作为存储', cells: [F, F, T, T, T] },
    ],
  },
  {
    group: '质量',
    rows: [
      { name: '评估：检查、LLM 评审、人工评分', feature: 'evaluations', cells: [T, T, T, T, T] },
      { name: '生产流量上的实时评分', cells: ['不限', '5', '20', '不限', '不限'] },
      { name: '每月评判的结果数', cells: ['不限', '1 万', '50 万', '500 万', '不限'] },
      { name: '组织评分库、策略与受保护的评分', cells: [F, F, F, T, T] },
      { name: '带 CI 门禁的实验', feature: 'experiments', cells: [T, T, T, T, T] },
      { name: '每月实验运行次数', cells: ['不限', '15', '500', '不限', '不限'] },
      { name: '编码智能体实验的沙箱（E2B、Vercel）', cells: [F, F, T, T, T] },
      { name: '受保护的基线', cells: [F, F, F, T, T] },
      { name: '数据集', feature: 'datasets', cells: ['不限', '5', '100', '不限', '不限'] },
      { name: '个人数据脱敏、受保护的数据集', cells: [F, F, T, T, T] },
      {
        name: 'Toolkit：技能、提示词、规则与 MCP 服务器',
        feature: 'toolkit',
        cells: ['不限', '25', '不限', '不限', '不限'],
      },
      { name: '提示词发布评审', cells: [F, F, F, T, T] },
      { name: '数据集、评估与实验的自动驾驶', cells: [F, F, T, T, T] },
    ],
  },
  {
    group: 'AI 助手',
    rows: [
      {
        name: 'AI 助手：依据你的数据作答，只在你批准后改动',
        feature: 'ai-assistant',
        cells: [F, '每月 100 万 token', '每月 2000 万 token', '不限', '不限'],
      },
      { name: '使用你自己的 AI 服务商（OpenAI、Anthropic 等）', cells: [F, T, T, T, T] },
      { name: '在 Slack 和 Microsoft Teams 中使用', cells: [F, F, T, T, T] },
      { name: 'GitHub：导入技能与数据集，提交修复 PR', cells: [F, F, T, T, T] },
    ],
  },
  {
    group: '安全与管理',
    rows: [
      { name: '角色与团队', cells: [T, T, T, T, T] },
      { name: '自定义角色', cells: [T, F, F, T, T] },
      { name: '单点登录（OIDC 与 SAML）', cells: [T, F, T, T, T] },
      { name: 'SCIM', cells: [T, F, F, T, T] },
      { name: '两步验证与通行密钥', cells: [T, T, T, T, T] },
      { name: '审计日志', cells: [T, F, F, '1 年', T] },
      { name: '组织数据导出', cells: [T, T, T, T, T] },
      { name: '自有加密密钥（KMS）', cells: [F, F, F, F, T] },
    ],
  },
  {
    group: '方案',
    rows: [
      {
        name: '运行在哪里',
        cells: [
          '你的服务器',
          'OpenLIT Cloud（美国）',
          'OpenLIT Cloud（美国）',
          'OpenLIT Cloud（美国）',
          'Cloud 或你的服务器',
        ],
      },
      { name: '席位', cells: ['不限', '1', '5', '不限', '与你商定'] },
      { name: '项目', cells: ['不限', '2', '10', '不限', '不限'] },
      { name: '数据源', cells: ['不限', '2', '10', '不限', '不限'] },
      {
        name: '每月追踪的 token',
        cells: [
          '不限',
          '最多 5000 万',
          '最多 2 亿，超出每 100 万收 $0.30',
          '最多 10 亿，超出每 100 万收 $0.20',
          '与你商定',
        ],
      },
      { name: '数据保留', cells: ['由你决定', '7 天', '30 天', '90 天', '与你商定'] },
      { name: '支持', cells: ['社区', '社区', '邮件', '优先', '专属，含 SLA'] },
    ],
  },
]

export const PRICING_FAQ_ZH: PricingFaqItem[] = [
  {
    q: 'OpenLIT 怎么收费？',
    a: '自托管版在你自己的服务器上免费使用。OpenLIT Cloud 的 Free 为 $0，Pro 每月 $49，Max 每月 $199。企业版价格与你商定，可由 OpenLIT 托管，也可部署在你自己的服务器上。',
  },
  {
    q: 'Cloud 和自托管有什么区别？',
    a: '自托管运行在你的服务器上，由你来运维。Cloud 由 OpenLIT 运行，并提供 ROI、AI 助手、Topics、Improvements、告警等功能。企业版凭许可证密钥把这些功能带到你自己的服务器上。',
  },
  {
    q: '免费自托管版有限制吗？',
    a: '它不是试用版，也没有用量上限。它包含 Gateway、Explore、仪表盘、评估、实验、数据集和 Toolkit，以及单点登录、SCIM、角色和审计日志。',
  },
  {
    q: '哪些功能需要 Cloud 或企业版？',
    a: 'ROI、AI 助手、Topics、Improvements、告警、GitHub 应用，SigNoz、GreptimeDB 和 PostHog 存储，以及组织评分库、脱敏、受保护的基线和发布评审等组织级管控。',
  },
  {
    q: 'Free、Pro 和 Max 有什么不同？',
    a: 'Free 适合一位工程师：1 个席位，每月追踪最多 5000 万 token，数据保留 7 天，以及较小的上限。Pro 提供 5 个席位、最多 2 亿 token、数据保留 30 天、自动驾驶、Topics、单点登录，以及 Slack、Microsoft Teams 和 GitHub 应用。Max 席位不限，最多 10 亿 token，数据保留 90 天，并提供 SCIM、自定义角色、审计日志和组织级管控。所有上限见上方表格。',
  },
  {
    q: '哪些 token 计入？',
    a: '你的追踪数据中每次 AI 调用的输入、输出与缓存写入 token，任何数据源都适用，无论数据在 OpenLIT 的存储还是你自己的存储中。缓存读取不计入。每月 5000 万 token 足够一位工程师每天使用编码智能体三小时。',
  },
  {
    q: '达到上限会怎样？',
    a: 'Free 方案在提前一个月提醒后，超过 5000 万 token 即暂停处理，直到下个月或升级；已收集的数据仍可查看。Pro 和 Max 超出方案额度的 token 按每 100 万收 $0.30 或 $0.20 计费，以你设定的每月上限为准：Pro 默认 $150，此时与 Max 价格相同，我们会建议升级；Max 默认为方案价格的两倍。席位、项目等其他上限需要升级。更换方案不会删除任何内容。',
  },
  {
    q: 'AI 助手怎么计量？',
    a: '按 token 计量，长问题按实际消耗计算：Free 每月 100 万 token，Pro 每月 2000 万，Max 不限。',
  },
  {
    q: 'OpenLIT Cloud 什么时候开放？',
    a: '很快。加入候补名单，开放当天我们会通知你。',
  },
  {
    q: '助手需要我自己的 AI 服务商吗？',
    a: '需要。无论在 Cloud 还是你自己的服务器上，助手都使用你接入的 AI 服务商，模型调用计入你自己的账户。你也可以通过 OpenLIT 的 MCP 服务器，在你已经在用的 AI 工具中使用 OpenLIT。',
  },
  {
    q: '我的数据存放在哪里？',
    a: 'OpenLIT 通过数据源在你存放遥测数据的地方读取，不会把它复制出去。OpenLIT Cloud 目前运行在美国。自托管时，一切都留在你的服务器上。',
  },
  {
    q: '单点登录要额外付费吗？',
    a: '在 Cloud 中，单点登录（OIDC 与 SAML）从 Pro 开始提供，SCIM、自定义角色和审计日志从 Max 开始提供。免费自托管版全部包含。',
  },
]
