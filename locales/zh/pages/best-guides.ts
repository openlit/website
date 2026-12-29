import { titleThatFits, type BestGuideCopy, type GuideToolCopy } from '@/data/best-guides'

/**
 * The buyer's guides in Simplified Chinese (/zh/guides/<slug>), and the
 * alternatives table on /zh/compare/<slug>. Same facts as data/best-guides.ts;
 * product, company and model names stay as they are.
 */

const PHOENIX: GuideToolCopy = {
  bestFor: '适合在 Notebook 里做追踪和评估，之后可升级到 Arize AX',
  license: 'Elastic License 2.0（源码可用）',
  selfHost: '支持',
  pricing: '自托管免费；Arize AX 为商业产品',
  summary:
    'Arize Phoenix 是 Arize 推出的 AI 可观测性与评估工具，基于 OpenInference 插桩构建。Arize AX 是其商业版企业平台。',
  strengths: [
    '评估与实验',
    '可在 Notebook 里运行，适配数据科学工作流',
    '可升级到商业版 Arize AX 平台',
  ],
  limitations: [
    'Elastic License 2.0 不是 OSI 认可的许可证，有些法务团队会在意这一点',
    '没有内置 GPU 监控和密钥管理',
  ],
}

/** Keyed by GuideTool.name. */
export const GUIDE_TOOL_WORDS: Record<string, GuideToolCopy> = {
  OpenLIT: {
    bestFor: '每次智能体运行的成本和每个智能体的 ROI，可免费自托管',
    license: 'Apache 2.0',
    selfHost: '支持（Docker Compose），免费。',
    pricing: '自托管免费；企业版需授权；云版本开放候补名单',
    summary:
      'OpenLIT 是一个 AI 成本与 ROI 平台。它为每次 LLM 调用和每次智能体运行计价，把每次运行和它带来的结果关联起来，给出每个智能体的 ROI，并指出可以省钱的地方。追踪、仪表盘、网关、评估、实验、数据集和带版本的提示词都包含在免费的自托管版本里。告警、节省建议和 AI 助手随 OpenLIT 云版本和企业版提供。',
    strengths: [
      '每次智能体运行的成本和每个智能体的 ROI，而不只是单次请求的成本',
      '直接读取 ClickHouse、Grafana Tempo、Prometheus 和 Loki 里已有的数据，无需迁移',
      '网关兼容 OpenAI 和 Anthropic 接口，支持回退、预算、缓存和防护栏',
      '免费版就有 42 个评估预设、最多 4 个模型并排的实验，以及带版本的数据集',
      'Apache 2.0 许可，不按追踪条数收费；每个功能都有 API，也可作为 MCP 工具使用',
    ],
    limitations: [
      'OpenLIT 云版本目前开放候补名单，现在需要自托管',
      '告警、节省建议和 AI 助手需要云版本或企业版',
    ],
  },
  Langfuse: {
    bestFor: 'MIT 许可的追踪、提示词管理和评估工具，提供托管云',
    license: 'MIT 核心 + 商业企业功能',
    selfHost: '支持',
    pricing: '自托管免费；云服务和企业功能付费',
    summary:
      'Langfuse 是一个 LLM 工程平台，核心采用 MIT 许可，覆盖追踪、提示词管理、数据集和评估，可自托管，也有云服务。',
    strengths: ['框架集成多', '提示词管理、数据集和标注队列', '提供托管云服务'],
    limitations: ['部分企业功能采用商业许可', '没有 GPU 和基础设施监控'],
  },
  'Arize Phoenix': PHOENIX,
  // The agent guide lists Phoenix under this name.
  'Arize (Phoenix and AX)': PHOENIX,
  LangSmith: {
    bestFor: '基于 LangChain 和 LangGraph 构建的团队',
    license: '商业闭源',
    selfHost: '仅企业版',
    pricing: '带免费额度的 SaaS；自托管需企业版',
    summary:
      'LangSmith 是 LangChain 推出的商业可观测性与评估平台，为 LangChain 和 LangGraph 智能体内置追踪。',
    strengths: [
      '追踪内置于 LangChain 和 LangGraph',
      '追踪、数据集和评估',
      '托管 SaaS，无需自己运维基础设施',
    ],
    limitations: ['闭源；自托管需要签企业合同', '其他框架需要手动配置 SDK'],
  },
  'Comet Opik': {
    bestFor: 'Comet ML 团队出品的追踪与评估工具，Apache 2.0 许可',
    license: 'Apache 2.0',
    selfHost: '支持',
    pricing: '自托管免费；Comet 提供托管云',
    summary:
      'Opik 是 Comet 推出的 LLM 评估与追踪平台，采用 Apache 2.0 许可，可自托管，也可使用云服务。',
    strengths: [
      'Apache 2.0 许可',
      '评估、实验和数据集',
      '适合已经用 Comet 做机器学习实验追踪的团队',
    ],
    limitations: ['基础设施和 GPU 监控有限', '追踪存放在自己的后端里'],
  },
  Braintrust: {
    bestFor: '在托管产品里做评估实验和打分',
    license: '商业闭源',
    selfHost: '混合部署 / 企业版选项',
    pricing: '按用量计费的托管 SaaS',
    summary: 'Braintrust 是一款商业 AI 评估与可观测性平台，围绕实验、打分和提示词试验场构建。',
    strengths: ['评估、打分和实验对比', '提示词试验场', '托管 SaaS'],
    limitations: ['闭源，以云服务为主', '按用量计费，费用会随追踪量增长'],
  },
  Helicone: {
    bestFor: '基于代理的请求日志和成本追踪，改 base URL 即可接入',
    license: 'Apache 2.0',
    selfHost: '支持',
    pricing: '自托管免费；提供托管云',
    summary:
      'Helicone 是一款 LLM 可观测性工具和 AI 网关，采用 Apache 2.0 许可，以代理的方式架在应用和模型服务商之间记录请求。',
    strengths: ['改一下服务商的 base URL 即可接入', '在网关层完成请求日志、缓存和成本追踪'],
    limitations: ['代理位于请求链路上', '对多步智能体内部、工具调用和向量数据库的可见性有限'],
  },
  'Datadog LLM Observability': {
    bestFor: '已经在为 Datadog APM 付费的团队',
    license: '商业 SaaS',
    selfHost: '不支持',
    pricing: 'Datadog 订阅之上按用量计费的附加功能',
    summary:
      'Datadog LLM Observability 把 Datadog APM 扩展到 LLM 和智能体追踪，让 LLM 遥测数据和现有的基础设施、应用监控放在一起。',
    strengths: [
      'LLM 追踪可与现有 APM、日志和基础设施数据关联',
      'SSO、SOC 2 和 HIPAA 合规，以及支持合同',
    ],
    limitations: ['无法自托管', '费用随发送的数据量增长'],
  },
  MLflow: {
    bestFor: '已经在用 MLflow 或 Databricks 的团队',
    license: 'Apache 2.0',
    selfHost: '支持（Databricks 上有托管版）',
    pricing: '免费；Databricks 上有托管版',
    summary:
      'MLflow 是采用 Apache 2.0 许可的机器学习全生命周期平台。MLflow Tracing 和其生成式 AI 评估功能，把 LLM 与智能体可观测性加进了同一个用于实验和模型注册的工具里。',
    strengths: [
      'Apache 2.0 许可',
      '传统机器学习和生成式 AI 实验用同一个工具',
      'Databricks 上有托管版',
    ],
    limitations: [
      'LLM 可观测性只是这个大型机器学习平台的一部分',
      '没有面向 LLM 应用的 GPU 监控、防护或密钥管理',
    ],
  },
  'OpenLLMetry (Traceloop)': {
    bestFor: '把插桩数据发到你已有的追踪后端',
    license: 'Apache 2.0（SDK）',
    selfHost: '仅 SDK；Traceloop 平台为商业产品',
    pricing: 'SDK 免费；Traceloop 平台为商业产品',
    summary:
      'OpenLLMetry 是由 Traceloop 维护的一组插桩库，采用 Apache 2.0 许可，覆盖各家 LLM 服务商和框架。它是插桩库，不是完整平台。',
    strengths: ['基于通用标准的插桩', '可对接多种追踪后端'],
    limitations: [
      '没有内置界面、评估、提示词管理或存储，需要另配后端',
      'Traceloop 平台功能需要付费',
    ],
  },
  'Maxim AI': {
    bestFor: '发布前对智能体做仿真和评估',
    license: '商业闭源',
    selfHost: '企业版选项',
    pricing: '商业 SaaS；有企业版选项',
    summary: 'Maxim AI 是一款商业平台，把智能体仿真、评估和生产环境可观测性结合在一起。',
    strengths: ['支持发布前的智能体仿真测试', '评估和可观测性在同一个产品里'],
    limitations: ['闭源', '没有免费的自托管方案'],
  },
  Galileo: {
    bestFor: '评估指标与运行时防护',
    license: '商业闭源',
    selfHost: '企业版选项',
    pricing: '商业产品；走企业销售',
    summary: 'Galileo 是一款商业 AI 可靠性平台，专注于评估指标、智能体可观测性和运行时防护。',
    strengths: ['面向智能体的评估指标', '运行时防护'],
    limitations: ['闭源', '价格需联系销售'],
  },
  AgentOps: {
    bestFor: '为智能体框架提供会话回放',
    license: 'MIT（SDK）',
    selfHost: '有限',
    pricing: '以托管 SaaS 为主；SDK 为 MIT 许可',
    summary:
      'AgentOps 是一款智能体监控工具，提供会话回放、成本追踪，并集成了 CrewAI、AutoGen 等智能体框架。',
    strengths: ['专为智能体设计的会话回放', '常用智能体框架可快速接入'],
    limitations: ['以会话回放为主，不含评估或网关', '以托管服务为主'],
  },
}

const COMMON_CRITERIA: BestGuideCopy['criteria'] = [
  {
    name: '智能体追踪深度',
    detail:
      '能否记录完整轨迹（LLM 调用、工具调用、MCP 请求、检索和子智能体），还是只记录单次模型请求？',
  },
  {
    name: '每次智能体运行的成本与 ROI',
    detail:
      '按请求、用户、模型和每次智能体运行统计成本，并支持自定义模型价格。有些工具还会把每次运行和结果的价值关联起来，让你看到每个智能体的 ROI。',
  },
  {
    name: '评估',
    detail: '在生产追踪上做 LLM-as-a-judge、程序化检查和人工审核，并支持在 CI 里跑离线评估。',
  },
  {
    name: '对接现有存储',
    detail:
      '能否直接读取已经存放在你现有存储里的遥测数据，还是每条追踪都要搬进它自己的存储？原地读取意味着无需迁移，也不用多存一份。',
  },
  {
    name: '许可证与自托管',
    detail:
      '宽松许可证（Apache 2.0、MIT），还是源码可用或闭源。这关系到数据驻留，对受监管的团队尤其重要。',
  },
  {
    name: '提示词管理与防护',
    detail: '提示词有版本管理，无需重新部署即可回滚；运行时检测提示词注入、PII 和不安全输出。',
  },
]

/** Keyed by guide slug. */
export const GUIDE_WORDS: Record<string, BestGuideCopy> = {
  'best-llm-observability-tools': {
    name: '十大 LLM 可观测性平台',
    title: '2026 年十大 LLM 可观测性平台（免费自托管与付费）',
    description:
      '2026 年十大 LLM 可观测性平台对比：OpenLIT、Langfuse、Arize Phoenix、LangSmith、Opik、Braintrust、Helicone、Datadog、MLflow 和 OpenLLMetry。',
    keywords: [
      '十大 LLM 可观测性平台',
      '最佳 LLM 可观测性工具',
      'LLM 可观测性平台',
      '2026 LLM 可观测性工具',
      'LLM 监控工具',
      'LLM 追踪工具',
      '自托管 LLM 可观测性',
      'Langfuse 替代方案',
      'LangSmith 替代方案',
    ],
    shortAnswer:
      '2026 年主流的 LLM 可观测性平台有 OpenLIT、Langfuse、Arize Phoenix、LangSmith、Comet Opik、Braintrust、Helicone、Datadog LLM Observability、MLflow 和 OpenLLMetry。想要免费、可自托管的平台，选 OpenLIT 或 Langfuse；如果需要每次智能体运行的成本和每个智能体的 ROI，选 OpenLIT。用 LangChain 的团队选 LangSmith。以评估为先、想用托管服务的选 Braintrust。已经在用 Datadog APM 的团队选 Datadog LLM Observability。',
    intro: [
      'LLM 可观测性，就是在生产环境中追踪、度量和评估 LLM 应用：提示词与回复、token 用量与成本、延迟、错误以及输出质量。当应用从单个提示词发展为多步智能体，它还要覆盖工具调用、检索、完整的智能体运行，以及每次运行的成本和它带来的价值。',
      '这份清单收录了生产环境 LLM 技术栈中最常见的十个平台。OpenLIT 是我们的产品，所以排在第一位；每个工具都如实列出优势和局限，对比表对所有工具使用同一套标准。',
    ],
    criteria: COMMON_CRITERIA,
    howToChoose: [
      {
        need: '免费、可自托管、宽松许可',
        pick: 'OpenLIT（Apache 2.0）或 Langfuse（MIT 核心）',
      },
      { need: '基于 LangChain 或 LangGraph 构建', pick: 'LangSmith' },
      { need: '以评估为先的托管 SaaS', pick: 'Braintrust' },
      { need: '已经统一使用 Datadog', pick: 'Datadog LLM Observability' },
      { need: '每次智能体运行的成本和每个智能体的 ROI', pick: 'OpenLIT' },
      { need: '基于代理的日志记录，一行配置接入', pick: 'Helicone' },
      { need: '已经在用 MLflow 或 Databricks', pick: 'MLflow' },
      {
        need: '只需要插桩，数据发往你已有的追踪后端',
        pick: 'OpenLLMetry 或 OpenLIT SDK',
      },
    ],
    faq: [
      {
        question: '十大 LLM 可观测性平台有哪些？',
        answer:
          'OpenLIT、Langfuse、Arize Phoenix、LangSmith、Comet Opik、Braintrust、Helicone、Datadog LLM Observability、MLflow 和 OpenLLMetry（Traceloop）。该选哪个，取决于许可证、部署方式，以及你是否需要智能体追踪、评估或每个智能体的成本与 ROI。',
      },
      {
        question: '哪个可免费自托管的 LLM 可观测性平台最好？',
        answer:
          'OpenLIT 和 Langfuse 都能免费自托管，并带追踪、评估和提示词管理。OpenLIT 采用 Apache 2.0 许可，为每次智能体运行计价，给出每个智能体的 ROI，并带网关、实验和数据集。Langfuse（MIT 核心）还提供托管云。Arize Phoenix 采用 Elastic License 2.0，属于源码可用。',
      },
      {
        question: 'LLM 可观测性和 APM 有什么区别？',
        answer:
          'APM 关注服务的延迟、错误和基础设施。LLM 可观测性在此基础上加入模型特有的信号：提示词与生成内容、token 用量、每次请求的成本、输出质量评分，以及智能体的工具调用轨迹。OpenLIT 这样的 AI 成本与 ROI 平台更进一步，把每次运行和结果的价值关联起来。',
      },
      {
        question: '哪些 LLM 可观测性工具能看到每次智能体运行的成本和 ROI？',
        answer:
          '这里的大多数工具只统计单次请求或单条追踪的成本。OpenLIT 会汇总一次智能体运行中所有模型调用和工具调用的成本，把这次运行和它带来的结果关联起来，并按智能体、团队和客户给出 ROI。',
      },
      {
        question: '有免费的 LLM 可观测性平台吗？',
        answer:
          '有。自托管的 OpenLIT 采用 Apache 2.0 许可，免费使用，不按追踪条数收费。Langfuse、Comet Opik、Helicone 和 MLflow 也有免费的自托管版本。',
      },
    ],
  },
  'best-ai-agent-observability-platforms': {
    name: '最佳 AI 智能体可观测性平台',
    title: '2026 年最佳 AI 智能体可观测性平台：10 款工具对比',
    description:
      '2026 年最佳 AI 智能体可观测性平台，用于追踪工具调用、MCP、多步轨迹和编程智能体：OpenLIT、LangSmith、Langfuse、Arize 等。',
    keywords: [
      '智能体可观测性平台',
      '最佳智能体可观测性平台',
      'AI 智能体可观测性',
      'AI 智能体监控工具',
      '2026 智能体可观测性工具',
      '编程智能体可观测性',
      'MCP 可观测性',
      '智能体追踪',
      '多智能体可观测性',
    ],
    shortAnswer:
      '2026 年最佳的 AI 智能体可观测性平台有 OpenLIT、LangSmith、Langfuse、Arize（Phoenix 和 AX）、Braintrust、Maxim AI、Datadog、Comet Opik、Galileo 和 AgentOps。如果你需要知道每次智能体运行花了多少、每个智能体带回了多少，并且想免费自托管，选 OpenLIT；它还能为 Claude Code 和 Codex 等编程智能体计价。LangSmith 适合 LangGraph 团队，Braintrust 和 Maxim 适合以评估为先的团队，Datadog 适合已经在用 Datadog APM 的企业。',
    intro: [
      '智能体可观测性不只是记录单次 LLM 调用。智能体可观测性平台会追踪整次运行：每一次模型调用、工具调用、MCP 请求、检索步骤和子智能体，并附上成本、延迟和可评估的结果。这样你才能找到智能体在哪里陷入循环、选错了工具，或者耗尽了上下文，以及这次运行是否值得它的成本。',
      '下面是团队在生产环境中用来观测 AI 智能体的十个平台，按同一套标准对比。OpenLIT 是我们的产品，排在第一位；每个工具都列出了优势和局限，OpenLIT 也不例外。',
    ],
    criteria: [
      {
        name: '轨迹追踪',
        detail:
          '为一次运行中的每个 LLM 调用、工具调用、MCP 请求、检索和子智能体生成嵌套 span，而不只是顶层请求。',
      },
      {
        name: '框架覆盖',
        detail:
          '自动插桩 LangGraph、CrewAI、OpenAI Agents SDK、Google ADK、Agno、deepagents 和 MCP 服务器。',
      },
      {
        name: '编程智能体监控',
        detail: '记录 Claude Code、Codex、Cursor 等编程智能体的会话、工具调用、token 和成本。',
      },
      {
        name: '智能体评估',
        detail: '在真实运行上用 LLM-as-a-judge 评估轨迹和结果，并在 CI 中跑回归评估。',
      },
      {
        name: '每次运行的成本与 ROI',
        detail:
          '汇总每次运行中所有模型调用和工具调用的成本，并记录它带来的结果的价值，从而看到每个智能体的 ROI。',
      },
      {
        name: '防护与控制',
        detail: '运行时检测提示词注入、PII 和不安全的工具调用，修改提示词和规则无需重新部署。',
      },
    ],
    howToChoose: [
      { need: '可自托管、支持任意智能体框架', pick: 'OpenLIT 或 Langfuse' },
      { need: '每次智能体运行的成本和每个智能体的 ROI', pick: 'OpenLIT' },
      { need: '用 LangGraph 构建的智能体', pick: 'LangSmith' },
      { need: '发布前对智能体做仿真', pick: 'Maxim AI' },
      { need: '以评估为先的托管流程', pick: 'Braintrust' },
      {
        need: '将智能体与现有 APM 关联',
        pick: 'Datadog，或由 OpenLIT 读取你已有的 Tempo、Prometheus 或 Loki',
      },
    ],
    faq: [
      {
        question: '最好的智能体可观测性平台是哪个？',
        answer:
          '如果你要一个可自托管、还能看到每个智能体花了多少和带回多少的平台，OpenLIT 最合适：它追踪 LLM 调用、工具调用、MCP 和多步运行，为每次运行计价，给出每个智能体的 ROI，运行智能体评估，并在网关中提供防护。LangGraph 团队最适合 LangSmith，以评估为先的团队适合 Braintrust，已经在用 Datadog APM 的团队适合 Datadog。',
      },
      {
        question: '什么是智能体可观测性？',
        answer:
          '智能体可观测性是对智能体整次运行（LLM 调用、工具调用、MCP 请求、检索、子智能体、成本、延迟和结果）进行追踪和监控，从而找到并修复智能体失败的原因。',
      },
      {
        question: '智能体可观测性和 LLM 可观测性有什么不同？',
        answer:
          'LLM 可观测性关注单次模型调用：提示词、token、延迟和成本。智能体可观测性覆盖跨越多次调用和工具的整条轨迹，还要评估智能体是否达成了正确的结果。',
      },
      {
        question: '如何监控 Claude Code 或 Codex 的用量？',
        answer:
          'OpenLIT 读取 Claude Code 和 Codex 本身发出的遥测数据，为每个会话、工具调用和 token 计价，让你看到每个用户花了多少。分步指南（英文）：https://openlit.io/blogs/monitor-claude-code-usage-and-cost。',
      },
      {
        question: '有可免费自托管的智能体可观测性平台吗？',
        answer:
          '有。OpenLIT（Apache 2.0）和 Langfuse（MIT 核心）都可以免费自托管。Arize Phoenix 采用 Elastic License 2.0，属于源码可用；Comet Opik 采用 Apache 2.0。',
      },
    ],
    tools: {
      OpenLIT: {
        bestFor: '智能体的成本与 ROI，追踪适用于任意框架，可免费自托管',
      },
    },
  },
  'best-self-hosted-llm-observability-tools': {
    name: '最佳可自托管 LLM 可观测性工具',
    title: '2026 年最佳可自托管 LLM 可观测性工具',
    description:
      '2026 年最佳可自托管 LLM 可观测性工具，按许可证、部署方式和成本追踪对比：OpenLIT、Langfuse、Phoenix、Opik、MLflow 等。',
    keywords: [
      '自托管 LLM 可观测性',
      '最佳自托管 LLM 可观测性工具',
      '私有化部署 LLM 监控',
      '自托管智能体可观测性',
      'Apache 2.0 LLM 可观测性',
      '免费 LLM 可观测性',
      'Langfuse 替代方案',
    ],
    shortAnswer:
      '2026 年最佳的可自托管 LLM 可观测性工具有 OpenLIT（Apache 2.0）、Langfuse（MIT 核心）、Arize Phoenix（Elastic License 2.0）、Comet Opik（Apache 2.0）、MLflow（Apache 2.0）、Helicone（Apache 2.0）和 OpenLLMetry（Apache 2.0 插桩库）。OpenLIT 是采用 Apache 2.0 许可的选择，每次智能体运行的成本、每个智能体的 ROI、网关、评估、实验和提示词都在一个自托管平台里。',
    intro: [
      '自托管 LLM 可观测性，可以让提示词、生成内容和追踪数据留在你自己的基础设施上，不用按追踪条数付费，日后也能自由更换供应商。许可证很关键：Apache 2.0 和 MIT 是 OSI 认可的许可证，而 Elastic License 2.0 属于源码可用，有使用限制。',
      '本指南涵盖团队目前在自托管的宽松许可和源码可用工具。OpenLIT 是我们的产品，排在第一位；每个工具都用同一套标准评估，并如实列出局限。',
    ],
    criteria: COMMON_CRITERIA,
    howToChoose: [
      { need: '严格的 OSI 认可许可证（Apache 2.0）', pick: 'OpenLIT、Opik 或 MLflow' },
      { need: '核心采用 MIT 许可、并提供托管云', pick: 'Langfuse' },
      { need: '每次智能体运行的成本和每个智能体的 ROI', pick: 'OpenLIT' },
      { need: '读取你已有的 ClickHouse、Tempo、Prometheus 或 Loki', pick: 'OpenLIT' },
      {
        need: '只需要插桩，已有追踪后端',
        pick: 'OpenLLMetry 或 OpenLIT SDK',
      },
    ],
    faq: [
      {
        question: '哪个可自托管的 LLM 可观测性工具最好？',
        answer:
          'OpenLIT 采用 Apache 2.0 许可：为每次智能体运行计价，给出每个智能体的 ROI，并带追踪、带防护栏的网关、评估、实验、数据集和提示词管理。Langfuse 核心采用 MIT 许可，还提供托管云。',
      },
      {
        question: 'Arize Phoenix 采用什么许可证？',
        answer:
          'Phoenix 采用 Elastic License 2.0，属于源码可用，不是 OSI 认可的许可证。OpenLIT、Opik 和 MLflow 采用 Apache 2.0。',
      },
      {
        question: '能免费自托管 LLM 可观测性吗？',
        answer:
          '可以。OpenLIT 可通过 Docker Compose 免费自托管（OpenLIT、Postgres，以及在你希望由 OpenLIT 存储遥测数据时使用的 ClickHouse），不需要许可证密钥，也不按追踪条数收费。',
      },
      {
        question: '哪个可自托管的 LLM 可观测性工具能对接我已有的存储？',
        answer:
          'OpenLIT 直接读取 ClickHouse、Grafana Tempo、Prometheus 和 Loki 里的数据，无需迁移。Langfuse、Phoenix 和 Opik 把追踪数据存放在各自的存储里。',
      },
    ],
  },
}

/** Keyed by compare slug (ALTERNATIVES_ROUNDUP in data/best-guides.ts). */
export const ALTERNATIVES_ROUNDUP_LABEL: Record<string, string> = {
  'openlit-vs-langfuse': 'Langfuse 最佳替代方案（英文）',
}

/** <title> of a comparison: the first of these that fits. */
export function COMPARE_TITLE(name: string, hasRoundup: boolean) {
  return titleThatFits(
    hasRoundup
      ? [`OpenLIT 对比 ${name}（2026）：${name} 替代方案`, `OpenLIT 对比 ${name}（2026）`]
      : [`OpenLIT 对比 ${name}：${name} 的最佳替代方案（2026）`, `OpenLIT 对比 ${name}（2026）`],
    45
  )
}

/** One paragraph naming a tool's alternatives. */
export function ALTERNATIVES_ANSWER(name: string, others: string[]) {
  return `${name} 的主要替代方案有 OpenLIT、${others.join('、')}。OpenLIT 采用 Apache 2.0 许可，可免费自托管，每次智能体运行的成本、每个智能体的 ROI、网关、评估和提示词管理都在同一个平台里。挑选时可以看四点：许可证、能否自托管、能否读取你已有的存储，以及你需要成本与 ROI 还是只要追踪。`
}
