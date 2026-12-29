import { sentence, type Competitor, type CompetitorCopy } from '@/data/comparisons'

/**
 * The /compare pages in Simplified Chinese (/zh/compare/<slug>), keyed by
 * slug. Same shape and same facts as data/comparisons.ts: every category and
 * feature row in the same order. Product and company names stay as they are.
 */

/** Rows several comparisons share, in Chinese. */
const ROWS = {
  tokens: '令牌用量追踪',
  cost: '单次请求成本',
  runCost: '每次智能体运行的成本',
  roi: '每个智能体的 ROI（成本对比结果价值）',
  savings: '按节省金额排序的优化建议',
  pricing: '自定义模型定价',
  latency: '延迟 / p95 指标',
  logging: '提示词与响应日志',
  sdk60: 'SDK 自动埋点 60+ LLM、框架和向量数据库',
  broad: '覆盖多种 LLM 与框架的自动埋点',
  stores: '对接现有存储（ClickHouse、Tempo、Prometheus、Loki）',
  gateway: '带预算、缓存和回退的网关',
  prompts: '提示词管理（版本管理）',
  agentView: '智能体关系图与对话视图',
  experiments: '实验与数据集',
  orgs: '组织管理',
  grafana: '导入 Grafana 仪表盘',
}

const PER_TRACE = '按追踪统计'
const CLOUD_ENT = '云版本和企业版'
const WAITLIST = '候补名单开放中'

export const COMPETITOR_WORDS: Record<string, CompetitorCopy> = {
  'openlit-vs-langfuse': {
    name: 'Langfuse',
    tagline: 'OpenLIT 对比 Langfuse',
    description:
      'OpenLIT 对比 Langfuse：OpenLIT 是采用 Apache 2.0 许可、可免费自托管的 Langfuse 替代方案，自带每个智能体的成本与 ROI、网关、防护栏和实验。看功能差异，以及各自适合什么场景。',
    heroHeadline: 'OpenLIT 对比 Langfuse：能看到每个智能体 ROI 的 Langfuse 替代方案',
    heroSubheadline:
      '两者都能追踪 LLM 应用、运行评估，也都可以免费自托管。Langfuse 以追踪、提示词和人工标注为核心。OpenLIT 为每次智能体运行计价，把它和带来的结果关联起来，给出每个智能体的 ROI，并内置网关、评估、实验和数据集。以下是详细对比。',
    features: [
      {
        category: '成本与 ROI',
        features: [
          { name: ROWS.cost, openlit: true, competitor: true },
          { name: ROWS.runCost, openlit: true, competitor: PER_TRACE },
          { name: ROWS.roi, openlit: true, competitor: false },
          { name: ROWS.savings, openlit: CLOUD_ENT, competitor: false },
          { name: ROWS.pricing, openlit: true, competitor: false },
        ],
      },
      {
        category: '部署',
        features: [
          { name: '许可证', openlit: 'Apache 2.0', competitor: 'MIT（核心）+ EE（企业版）' },
          { name: '可自托管', openlit: true, competitor: true },
          { name: '云托管版本', openlit: WAITLIST, competitor: true },
          { name: ROWS.stores, openlit: true, competitor: false },
        ],
      },
      {
        category: '追踪',
        features: [
          { name: ROWS.tokens, openlit: true, competitor: true },
          { name: ROWS.latency, openlit: true, competitor: true },
          { name: ROWS.logging, openlit: true, competitor: true },
          { name: '流式输出支持', openlit: true, competitor: true },
          { name: ROWS.sdk60, openlit: true, competitor: '依赖第三方 SDK 或手动埋点' },
        ],
      },
      {
        category: '网关',
        features: [
          { name: ROWS.gateway, openlit: true, competitor: false },
          { name: '防护栏', openlit: '在网关中提供', competitor: false },
        ],
      },
      {
        category: '质量',
        features: [
          { name: ROWS.prompts, openlit: true, competitor: true },
          { name: '评估', openlit: '42 个预设', competitor: true },
          { name: ROWS.experiments, openlit: true, competitor: true },
        ],
      },
      {
        category: '团队',
        features: [
          { name: ROWS.orgs, openlit: true, competitor: true },
          { name: ROWS.grafana, openlit: true, competitor: false },
        ],
      },
    ],
    summary: {
      chooseOpenlit: [
        '你需要知道每次智能体运行的成本和每个智能体的 ROI，而不只是每条追踪的成本',
        '你想直接读取已经存放在 ClickHouse、Tempo、Prometheus 或 Loki 里的遥测数据',
        '你希望在追踪旁边就有带预算、缓存、回退和防护栏的网关',
        '你希望免费的自托管版本就包含评估、实验和数据集',
      ],
      chooseCompetitor: [
        '你想要一个现在就能注册的托管云（OpenLIT 云版本目前开放候补名单）',
        '你的主要工作流围绕人工标注、打标和反馈闭环',
      ],
    },
  },
  'openlit-vs-helicone': {
    name: 'Helicone',
    tagline: 'OpenLIT 对比 Helicone',
    description:
      'OpenLIT 对比 Helicone：能看到每个智能体的成本与 ROI、带评估和实验、可免费自托管的 Helicone 替代方案。基于 SDK，无需代理。',
    heroHeadline: 'OpenLIT 对比 Helicone：为每次智能体运行计价的 Helicone 替代方案',
    heroSubheadline:
      'Helicone 是一个网关，在请求经过时记录日志。OpenLIT 通过 SDK、自带的网关或你已有的存储，为每次调用和每次智能体运行计价，并把每次运行和结果关联起来，给出每个智能体的 ROI。以下是详细对比。',
    features: [
      {
        category: '部署',
        features: [
          { name: '许可证', openlit: 'Apache 2.0', competitor: 'Apache 2.0' },
          { name: '可自托管', openlit: true, competitor: true },
          { name: '无需代理即可使用', openlit: true, competitor: false },
          { name: '基于 SDK 的埋点', openlit: true, competitor: false },
          { name: ROWS.stores, openlit: true, competitor: false },
        ],
      },
      {
        category: '成本与 ROI',
        features: [
          { name: ROWS.cost, openlit: true, competitor: true },
          { name: ROWS.runCost, openlit: true, competitor: '按请求或会话统计' },
          { name: ROWS.roi, openlit: true, competitor: false },
          { name: ROWS.savings, openlit: CLOUD_ENT, competitor: false },
          { name: ROWS.pricing, openlit: true, competitor: false },
        ],
      },
      {
        category: '追踪',
        features: [
          { name: ROWS.tokens, openlit: true, competitor: true },
          { name: ROWS.latency, openlit: true, competitor: true },
          { name: ROWS.logging, openlit: true, competitor: true },
          { name: ROWS.sdk60, openlit: true, competitor: '仅支持兼容 OpenAI 的接口' },
        ],
      },
      {
        category: '网关',
        features: [
          { name: '兼容 OpenAI 和 Anthropic 的网关', openlit: true, competitor: true },
          { name: '请求缓存', openlit: true, competitor: true },
          { name: '限流与密钥管理', openlit: true, competitor: true },
        ],
      },
      {
        category: '质量',
        features: [
          { name: ROWS.prompts, openlit: true, competitor: true },
          { name: '评估', openlit: '42 个预设', competitor: '基础' },
        ],
      },
      {
        category: '团队',
        features: [
          { name: ROWS.orgs, openlit: true, competitor: true },
          { name: ROWS.grafana, openlit: true, competitor: false },
        ],
      },
    ],
    summary: {
      chooseOpenlit: [
        '你需要每次智能体运行的成本和每个智能体的 ROI，而不只是单次请求的成本',
        '你想度量每次调用，又不想让每个请求都经过代理',
        '你使用的接口不兼容 OpenAI（Anthropic 原生 SDK、Bedrock、Vertex AI 等）',
        '你希望评估、实验和数据集与成本数据放在一起',
        '你想直接读取已经存放在 ClickHouse、Tempo、Prometheus 或 Loki 里的遥测数据',
      ],
      chooseCompetitor: [
        '你只需要一个记录请求日志的网关，改一下服务商的 base URL 即可接入',
        '你的团队已经让流量经过 Helicone',
        '你想用托管的网关，而不是自己运行',
      ],
    },
  },
  'openlit-vs-langsmith': {
    name: 'LangSmith',
    tagline: 'OpenLIT 对比 LangSmith',
    description:
      'OpenLIT 对比 LangSmith：可自托管、采用 Apache 2.0 许可的 LangSmith 替代方案。对比追踪、每个智能体的成本与 ROI、评估、提示词管理、价格和厂商锁定。',
    heroHeadline: 'OpenLIT 对比 LangSmith：可自托管、能看到每个智能体 ROI 的 LangSmith 替代方案',
    heroSubheadline:
      'LangSmith 是 LangChain 旗下的专有追踪与评估平台。OpenLIT 适用于任意框架和模型服务商，基于 Apache 2.0 许可免费自托管，能告诉你每次智能体运行花了多少、带回了多少。以下是详细对比。',
    features: [
      {
        category: '部署',
        features: [
          { name: '许可证', openlit: 'Apache 2.0', competitor: '商业闭源' },
          { name: '可自托管', openlit: true, competitor: '仅限 Enterprise 方案' },
          {
            name: '不绑定框架',
            openlit: true,
            competitor: 'LangChain 原生；其他框架通过 SDK',
          },
          { name: ROWS.stores, openlit: true, competitor: false },
        ],
      },
      {
        category: '成本与 ROI',
        features: [
          { name: ROWS.cost, openlit: true, competitor: true },
          { name: ROWS.runCost, openlit: true, competitor: PER_TRACE },
          { name: ROWS.roi, openlit: true, competitor: false },
          { name: ROWS.savings, openlit: CLOUD_ENT, competitor: false },
          { name: ROWS.pricing, openlit: true, competitor: false },
        ],
      },
      {
        category: '追踪',
        features: [
          { name: ROWS.tokens, openlit: true, competitor: true },
          { name: ROWS.latency, openlit: true, competitor: true },
          { name: ROWS.logging, openlit: true, competitor: true },
          { name: ROWS.sdk60, openlit: true, competitor: '主要通过 LangChain 封装' },
        ],
      },
      {
        category: '质量',
        features: [
          { name: ROWS.prompts, openlit: true, competitor: true },
          { name: '评估', openlit: '42 个预设', competitor: true },
          {
            name: '提示词调试台（Playground）',
            openlit: '最多 4 个模型并排对比',
            competitor: true,
          },
          { name: '评估用数据集管理', openlit: true, competitor: true },
          { name: ROWS.gateway, openlit: true, competitor: false },
        ],
      },
      {
        category: '价格',
        features: [
          {
            name: '免费额度',
            openlit: '追踪不限量（自托管）',
            competitor: '每月 5,000 条追踪',
          },
          { name: '无需信用卡即可开始', openlit: true, competitor: false },
          { name: '免费自托管版本', openlit: true, competitor: false },
          { name: '数据所有权', openlit: '完全掌握（自托管）', competitor: 'LangChain 云端' },
        ],
      },
    ],
    summary: {
      chooseOpenlit: [
        '你没有使用 LangChain，想要适用于任意框架和模型服务商的追踪',
        '出于数据隐私、合规或成本考虑需要自托管，又不想购买 Enterprise 方案',
        '你需要每次智能体运行的成本和每个智能体的 ROI，向财务说明 AI 带来的回报',
        '你希望在自托管基础设施上不限量追踪，且零许可费用',
        '你想直接读取已经存放在 ClickHouse、Tempo、Prometheus 或 Loki 里的遥测数据',
      ],
      chooseCompetitor: [
        '你的智能体基于 LangChain 或 LangGraph 构建，希望由框架直接接好追踪',
        '你想为 LangChain 应用使用 LangSmith 的提示词调试台和数据集',
        '你想用托管的云服务，而不是自己运行平台',
      ],
    },
  },
  'openlit-vs-datadog': {
    name: 'Datadog LLM Observability',
    tagline: 'OpenLIT 对比 Datadog LLM Observability',
    description:
      'OpenLIT 对比 Datadog：面向智能体可观测性、评估和防护栏的 Datadog LLM Observability 替代方案。基于 Apache 2.0 许可，可免费自托管。',
    heroHeadline:
      'OpenLIT 对比 Datadog：能看到每个智能体 ROI 的 Datadog LLM Observability 替代方案',
    heroSubheadline:
      'Datadog 是一款通用可观测性平台，它的 LLM 监控是付费附加功能，而且需要你已经在用 Datadog。OpenLIT 专为 AI 成本与 ROI 打造：为每次智能体运行计价，给出每个智能体的 ROI，并可免费自托管。以下是详细对比。',
    features: [
      {
        category: '部署',
        features: [
          { name: '许可证', openlit: 'Apache 2.0', competitor: '商业闭源' },
          { name: '可自托管', openlit: true, competitor: false },
          { name: '专为 AI 成本与 ROI 打造', openlit: true, competitor: false },
          { name: '免费自托管版本', openlit: true, competitor: false },
          { name: ROWS.stores, openlit: true, competitor: false },
        ],
      },
      {
        category: '成本与 ROI',
        features: [
          { name: ROWS.cost, openlit: true, competitor: true },
          { name: ROWS.runCost, openlit: true, competitor: PER_TRACE },
          { name: ROWS.roi, openlit: true, competitor: false },
          { name: ROWS.savings, openlit: CLOUD_ENT, competitor: false },
          { name: ROWS.pricing, openlit: true, competitor: false },
        ],
      },
      {
        category: '追踪',
        features: [
          { name: ROWS.tokens, openlit: true, competitor: true },
          { name: ROWS.latency, openlit: true, competitor: true },
          { name: ROWS.logging, openlit: true, competitor: true },
          { name: ROWS.sdk60, openlit: true, competitor: '原生支持的 LLM 提供商有限' },
        ],
      },
      {
        category: '质量与管控',
        features: [
          { name: ROWS.prompts, openlit: true, competitor: false },
          { name: '评估', openlit: '42 个预设', competitor: '基础（LLM 评审）' },
          { name: ROWS.gateway, openlit: true, competitor: false },
          { name: '开箱即用的 AI 成本仪表盘', openlit: true, competitor: '需要配置 / 附加功能' },
          { name: '基础设施 + APM + LLM 一体化可观测性', openlit: false, competitor: true },
        ],
      },
      {
        category: '价格',
        features: [
          { name: '免费自托管', openlit: true, competitor: false },
          { name: '不按主机收取 Agent 费用', openlit: true, competitor: false },
          { name: '不按用量计费（自托管）', openlit: true, competitor: false },
          {
            name: 'LLM 可观测性费用',
            openlit: '$0（自托管）',
            competitor: '在 Datadog 订阅之上按用量付费的附加功能',
          },
        ],
      },
    ],
    summary: {
      chooseOpenlit: [
        '你想看到每个智能体的 AI 成本与 ROI，而不必为通用 APM 平台付费',
        '出于数据隐私、合规，或为了避开按主机和按用量的费用，你需要自托管',
        '你希望提示词、评估、实验和网关与成本数据在同一个产品里',
        '你想要一个采用 Apache 2.0 许可、无需厂商合同就能自己运行的平台',
        '你想直接读取已经存放在 ClickHouse、Tempo、Prometheus 或 Loki 里的遥测数据',
      ],
      chooseCompetitor: [
        '你已经在为 Datadog 付费，希望 LLM 追踪和 APM、日志、基础设施数据放在同一个账户里',
        '你需要具备 SOC 2 和 HIPAA 合规、并签有支持合同的托管厂商',
        '你希望在现有平台里统一管理 LLM、APM、基础设施和日志的告警',
      ],
    },
  },
  'openlit-vs-arize-phoenix': {
    name: 'Arize Phoenix',
    tagline: 'OpenLIT 对比 Arize Phoenix',
    description:
      'OpenLIT 对比 Arize Phoenix：采用 Apache 2.0 许可的 Phoenix 替代方案，提供自托管追踪、每个智能体的成本与 ROI、评估、提示词、防护栏和网关。',
    heroHeadline: 'OpenLIT 对比 Arize Phoenix：能看到每个智能体成本与 ROI 的 Phoenix 替代方案',
    heroSubheadline:
      '两者都能追踪 LLM 应用、运行评估，也都可以自托管。OpenLIT 采用 Apache 2.0 许可，为每次智能体运行计价，给出每个智能体的 ROI，还提供网关、实验和数据集。Phoenix 以 OpenInference 追踪和评估流程为核心，采用 Elastic License 2.0。以下是详细对比。',
    features: [
      {
        category: '部署',
        features: [
          { name: '许可证', openlit: 'Apache 2.0', competitor: 'Elastic License 2.0' },
          { name: '可自托管', openlit: true, competitor: true },
          { name: '云托管版本', openlit: WAITLIST, competitor: true },
          { name: ROWS.stores, openlit: true, competitor: false },
        ],
      },
      {
        category: '成本与 ROI',
        features: [
          { name: ROWS.cost, openlit: true, competitor: true },
          { name: ROWS.runCost, openlit: true, competitor: PER_TRACE },
          { name: ROWS.roi, openlit: true, competitor: false },
          { name: ROWS.savings, openlit: CLOUD_ENT, competitor: false },
        ],
      },
      {
        category: '追踪',
        features: [
          { name: ROWS.tokens, openlit: true, competitor: true },
          { name: ROWS.latency, openlit: true, competitor: true },
          { name: ROWS.logging, openlit: true, competitor: true },
          { name: ROWS.broad, openlit: true, competitor: true },
          { name: ROWS.agentView, openlit: true, competitor: '通过追踪查看' },
        ],
      },
      {
        category: '质量',
        features: [
          { name: ROWS.prompts, openlit: true, competitor: '偏向评估 / 调试台' },
          { name: '评估（LLM 评审）', openlit: true, competitor: true },
          { name: ROWS.experiments, openlit: true, competitor: true },
          { name: ROWS.gateway, openlit: true, competitor: false },
        ],
      },
    ],
    summary: {
      chooseOpenlit: [
        '出于合规或再分发需要，你要的是 Apache 2.0 而不是 Elastic License 2.0',
        '你需要每次智能体运行的成本和每个智能体的 ROI，而不只是追踪和评估分数',
        '你希望带预算、缓存和防护栏的网关在同一个产品里',
        '你想直接读取已经存放在 ClickHouse、Tempo、Prometheus 或 Loki 里的遥测数据',
      ],
      chooseCompetitor: [
        '你的法务团队接受 Elastic License 2.0，并且想用 Phoenix 的追踪和评估工具',
        '你的工作流以 OpenInference 和 Phoenix 的 notebook / 评估实验为中心',
        '你已经在用 Arize 做机器学习模型监控',
      ],
    },
  },
  'openlit-vs-comet-opik': {
    name: 'Comet Opik',
    tagline: 'OpenLIT 对比 Comet Opik',
    description:
      'OpenLIT 对比 Comet Opik：两款采用 Apache 2.0 许可的智能体平台。OpenLIT 还提供每个智能体的成本与 ROI，网关里自带预算、缓存和防护栏。',
    heroHeadline: 'OpenLIT 对比 Comet Opik：能看到每个智能体成本与 ROI 的 Opik 替代方案',
    heroSubheadline:
      'Opik 是一个采用 Apache 2.0 许可的 LLM 追踪与评估项目，出自做机器学习实验追踪的 Comet 公司。OpenLIT 同样采用 Apache 2.0 许可、可自托管，以每次智能体运行的成本和每个智能体的 ROI 为核心，网关负责执行预算、缓存和防护栏。以下是详细对比。',
    features: [
      {
        category: '部署',
        features: [
          { name: '许可证', openlit: 'Apache 2.0', competitor: 'Apache 2.0' },
          { name: '可自托管', openlit: true, competitor: true },
          { name: '云托管版本', openlit: WAITLIST, competitor: true },
          { name: ROWS.stores, openlit: true, competitor: false },
        ],
      },
      {
        category: '成本与 ROI',
        features: [
          { name: ROWS.cost, openlit: true, competitor: true },
          { name: ROWS.runCost, openlit: true, competitor: PER_TRACE },
          { name: ROWS.roi, openlit: true, competitor: false },
          { name: ROWS.savings, openlit: CLOUD_ENT, competitor: false },
        ],
      },
      {
        category: '追踪',
        features: [
          { name: ROWS.tokens, openlit: true, competitor: true },
          { name: ROWS.latency, openlit: true, competitor: true },
          { name: ROWS.logging, openlit: true, competitor: true },
          { name: ROWS.broad, openlit: true, competitor: true },
          { name: ROWS.agentView, openlit: true, competitor: '通过追踪 / 实验查看' },
        ],
      },
      {
        category: '质量',
        features: [
          { name: ROWS.prompts, openlit: true, competitor: true },
          { name: '评估（LLM 评审）', openlit: true, competitor: true },
          { name: ROWS.experiments, openlit: true, competitor: true },
        ],
      },
      {
        category: '团队',
        features: [{ name: ROWS.grafana, openlit: true, competitor: false }],
      },
    ],
    summary: {
      chooseOpenlit: [
        '你需要在追踪和评估旁边看到每次智能体运行的成本和每个智能体的 ROI',
        '你希望带预算、缓存、回退和防护栏的网关在同一个产品里',
        '你想直接读取已经存放在 ClickHouse、Tempo、Prometheus 或 Loki 里的遥测数据',
        '你希望 Grafana 仪表盘和 AI 成本数据放在一起',
      ],
      chooseCompetitor: [
        '你已经在用 Comet ML 做实验追踪，想在同一个账户里使用 Opik 的评估',
        '你主要需要追踪和评估，用不到成本与 ROI 报告',
      ],
    },
  },
  'openlit-vs-braintrust': {
    name: 'Braintrust',
    tagline: 'OpenLIT 对比 Braintrust',
    description:
      'OpenLIT 对比 Braintrust：面向智能体评估、实验与成本追踪、可免费自托管的 Braintrust 替代方案，能看到每个智能体的 ROI。Apache 2.0 许可。',
    heroHeadline: 'OpenLIT 对比 Braintrust：可自托管、能看到每个智能体 ROI 的 Braintrust 替代方案',
    heroSubheadline:
      'Braintrust 是一款用于提示词、数据集和评估实验的托管产品。OpenLIT 是采用 Apache 2.0 许可、可免费自托管的平台，评估、实验、数据集和提示词都和每次智能体运行的成本、每个智能体的 ROI 放在一起。以下是详细对比。',
    features: [
      {
        category: '部署',
        features: [
          { name: '许可证', openlit: 'Apache 2.0', competitor: '商业产品 / 云优先' },
          { name: '可自托管', openlit: true, competitor: '有限 / 商业授权' },
          { name: '免费自托管版本', openlit: true, competitor: false },
          { name: ROWS.stores, openlit: true, competitor: false },
        ],
      },
      {
        category: '成本与 ROI',
        features: [
          { name: ROWS.cost, openlit: true, competitor: true },
          { name: ROWS.runCost, openlit: true, competitor: PER_TRACE },
          { name: ROWS.roi, openlit: true, competitor: false },
          { name: ROWS.savings, openlit: CLOUD_ENT, competitor: false },
        ],
      },
      {
        category: '追踪',
        features: [
          { name: ROWS.tokens, openlit: true, competitor: true },
          { name: ROWS.latency, openlit: true, competitor: true },
          { name: ROWS.logging, openlit: true, competitor: true },
          { name: ROWS.broad, openlit: true, competitor: '通过 SDK / 集成' },
        ],
      },
      {
        category: '质量',
        features: [
          { name: ROWS.prompts, openlit: true, competitor: true },
          { name: '评估（LLM 评审）', openlit: true, competitor: true },
          { name: '数据集与实验', openlit: true, competitor: true },
        ],
      },
      {
        category: '价格与数据',
        features: [
          { name: '免费自托管', openlit: true, competitor: false },
          {
            name: '数据存放在你自己的基础设施上',
            openlit: '完全掌握（自托管）',
            competitor: '默认存放在云端',
          },
        ],
      },
    ],
    summary: {
      chooseOpenlit: [
        '出于合规或成本控制，你需要一套 Apache 2.0 许可的自托管技术栈',
        '你希望评估和实验与每次智能体运行的成本、每个智能体的 ROI 放在一起',
        '你希望带预算、缓存和防护栏的网关在同一个产品里',
        '你希望自托管不限用量，不用按追踪条数支付 SaaS 费用',
      ],
      chooseCompetitor: [
        '你想要一款用于评估实验和数据集的托管云产品',
        '自托管和宽松许可证都不是你的硬性要求',
      ],
    },
  },
  'openlit-vs-openllmetry': {
    name: 'OpenLLMetry',
    tagline: 'OpenLIT 对比 OpenLLMetry',
    description:
      'OpenLIT 对比 OpenLLMetry：OpenLLMetry 是一个埋点库；OpenLIT 是一套完整的自托管平台，提供每个智能体的成本与 ROI、追踪、评估和防护栏。',
    heroHeadline: 'OpenLIT 对比 OpenLLMetry：完整的平台，而不只是埋点库',
    heroSubheadline:
      'OpenLLMetry（由 Traceloop 推出）是一个埋点库，把 LLM 追踪数据发送到你自己运行的后端。OpenLIT 是一套完整的自托管平台：为每次智能体运行计价，给出每个智能体的 ROI，并自带界面、评估、实验、提示词和网关。它也能接收 OpenLLMetry 发出的追踪数据。以下是详细对比。',
    features: [
      {
        category: '定位',
        features: [
          {
            name: '类别',
            openlit: 'AI 成本与 ROI 平台 + SDK',
            competitor: '埋点库',
          },
          { name: '许可证', openlit: 'Apache 2.0', competitor: 'Apache 2.0（SDK）' },
          { name: '自托管产品界面', openlit: true, competitor: false },
          {
            name: '需要单独的后端',
            openlit: '可选（自带存储）',
            competitor: true,
          },
        ],
      },
      {
        category: '追踪',
        features: [
          { name: '自动为 LLM 调用埋点', openlit: true, competitor: true },
          { name: 'span 上的令牌 / 成本属性', openlit: true, competitor: true },
          { name: '内置追踪界面', openlit: true, competitor: false },
          { name: '内置仪表盘', openlit: true, competitor: false },
        ],
      },
      {
        category: '平台功能',
        features: [
          { name: ROWS.runCost, openlit: true, competitor: false },
          { name: ROWS.roi, openlit: true, competitor: false },
          { name: '评估（LLM 评审）', openlit: true, competitor: false },
          { name: ROWS.prompts, openlit: true, competitor: false },
          { name: ROWS.gateway, openlit: true, competitor: false },
        ],
      },
      {
        category: '互通性',
        features: [
          {
            name: '可向 OpenLIT 发送追踪数据',
            openlit: '不适用（它本身就是平台）',
            competitor: true,
          },
          { name: ROWS.stores, openlit: true, competitor: '发送到你的后端' },
        ],
      },
    ],
    summary: {
      chooseOpenlit: [
        '你需要一个自托管界面来查看追踪、成本、评估和提示词，而不只是一个 SDK',
        '你需要开箱即用的每次智能体运行成本和每个智能体的 ROI',
        '你更想要一个同时包含埋点和后端、采用 Apache 2.0 许可的平台',
        '你希望把来自 OpenLLMetry 或其他埋点的追踪数据接入 OpenLIT',
      ],
      chooseCompetitor: [
        '你只需要一个埋点库，并且已经有追踪后端',
        '你正在各个服务上统一采用 Traceloop/OpenLLMetry 埋点',
        '你不需要提示词、评估或成本相关的产品界面',
      ],
    },
  },
}

/** The questions under a comparison. `license` is the comparison's license row. */
export function COMPARE_FAQ(
  c: Competitor,
  license?: Competitor['features'][number]['features'][number]
) {
  const name = c.name
  const text = (v: boolean | string) => (v === true ? '宽松许可证' : v === false ? '商业闭源' : v)
  const faq = [
    {
      question: `OpenLIT 和 ${name} 有什么区别？`,
      answer: c.heroSubheadline.replace(/\s*以下是详细对比。?$/, '').trim(),
    },
    {
      question: `什么情况下该选 OpenLIT，而不是 ${name}？`,
      answer: `以下情况适合选 OpenLIT：${c.summary.chooseOpenlit.map(sentence).join('；')}。`,
    },
    {
      question: `什么情况下该选 ${name}，而不是 OpenLIT？`,
      answer: `以下情况适合选 ${name}：${c.summary.chooseCompetitor.map(sentence).join('；')}。`,
    },
  ]
  if (license) {
    faq.push({
      question: `${name} 采用什么许可证？`,
      answer: `${name}：${text(license.competitor)}。${c.openSourceUrl ? `源码：${c.openSourceUrl}。` : ''}OpenLIT：${text(license.openlit)}，可免费自托管。源码：https://github.com/openlit/openlit。`,
    })
  }
  return faq
}
