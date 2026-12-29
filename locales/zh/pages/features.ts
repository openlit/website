import type { FeatureCopy, FEATURES_INDEX as En_FEATURES_INDEX } from '@/data/features'

/**
 * The feature pages' words in Simplified Chinese (/zh/features/<slug>), keyed
 * by slug, the same shape as data/features.ts. Written for Chinese readers.
 */
export const FEATURE_WORDS: Record<string, FeatureCopy> = {
  gateway: {
    name: 'AI 网关',
    title: 'AI 网关：LLM 路由、缓存与预算控制',
    summary:
      '集 LLM 路由、故障切换、缓存、预算和护栏于一体的 AI 网关。一个兼容 OpenAI 和 Anthropic 的端点，最多减少 50% 的 AI 开销。',
    line: '一个 AI 网关，管好模型、工具和智能体。路由、缓存、限额，AI 开销最多降低 50%。',
    hero: { line: '模型、工具、智能体，', pixel: '一个 AI 网关' },
    sub: '让智能体的模型调用和 MCP 工具都走同一个网关。路由、缓存、预算和故障切换让 AI 开销最多降低 50%。',
    play: '发送请求，再让服务商宕机，看网关如何自动切换和缓存。',
    routing: {
      title: 'LLM 路由，规则由你定',
      app: '你的应用',
      modes: [
        {
          tab: '按复杂度',
          title: '简单调用交给更便宜的模型',
          body: '把模型从便宜到贵排好。简短的问题从最便宜的开始，长提示词、代码和推理从更高一档开始。非流式回答为空或被截断时，自动升一档。',
          plans: 'Pro、Max 和 Enterprise',
          call: '我的订单到哪了？',
          targets: ['简单调用', '较长调用', '代码与推理'],
        },
        {
          tab: '按权重',
          title: '在模型之间分配流量',
          body: '把 80% 的调用发给一个模型，20% 发给另一个，比较各自的成本。给对话加上会话 ID，它就会一直用同一个模型。',
          call: '总结这个工单',
          targets: ['80% 的调用', '20% 的调用', '备用'],
        },
        {
          tab: '故障时',
          title: '下一个服务商接手',
          body: '服务商超时、限流或返回服务器错误时，调用会按你的列表往下走。记录里会写明由谁应答。',
          call: '翻译这封邮件',
          targets: ['已限流', '接手应答', '下一顺位'],
        },
        {
          tab: '超预算时',
          title: '超出上限后，调用更省钱',
          body: '按密钥、用户、标签或项目设开销上限。超出后，调用会转到更便宜的模型，或停止并返回清楚的错误。',
          call: '起草一封回复',
          targets: ['预算用尽', '接手'],
        },
      ],
    },
    shot: {
      title: '每次调用，都有价格',
      alt: 'OpenLIT 网关分析页：请求数、成本、缓存节省的成本和错误随时间变化',
    },
    ways: [
      {
        title: '只改一个 URL',
        body: '用项目密钥把任意兼容 OpenAI 或 Anthropic 的客户端指向 OpenLIT。服务商密钥安全封存在 OpenLIT 内。',
      },
      {
        title: '定好规则',
        body: '为每个模型排好服务商顺序，按密钥或项目设开销上限，开启精确缓存或语义缓存。',
      },
      {
        title: '看着账单下降',
        body: '每个请求都记下 token、成本和实际应答的服务商。命中缓存的调用直接显示省了多少。',
      },
    ],
    stats: [
      { value: '50%', tag: '最多', label: '靠缓存和路由省下的 AI 开销', meter: 50 },
      { value: '1', tag: 'URL', label: '应用里只需改这一行' },
      { value: '100%', tag: '定价', label: '的调用实时计价', meter: 100 },
    ],
    capabilities: [
      {
        title: '故障切换',
        body: '服务商超时或限流时，下一个立即接手，每次调用都标明由谁应答。',
      },
      {
        title: '预算',
        body: '按密钥、项目和周期限定开销与请求数。超额后，调用会停止并返回清楚的错误，或转到更便宜的模型。',
      },
      {
        title: '缓存',
        body: '精确缓存和语义缓存直接回答重复问题，同一个问题不用付两次钱。',
      },
      {
        title: '护栏',
        body: '在请求经过时检查提示词和回答，不合格的直接拦下。',
      },
      {
        title: '用量追踪',
        body: '按密钥、用户和标签查看每个请求的 token、成本、延迟和应答的服务商。',
      },
      {
        title: '提示词压缩',
        body: '在模型读取之前，缩短冗长的工具输出、文件和日志。模型需要时可以要回原文。',
      },
      {
        title: 'MCP 网关',
        body: '让智能体在一个端点使用你所有的 MCP 工具，并沿用同样的密钥、预算和护栏。',
      },
      {
        title: '密钥封存',
        body: '服务商密钥加密保存在 OpenLIT 中。每个应用使用可随时吊销的项目密钥。',
      },
    ],
    code: {
      title: '改两行就能切换',
      file: 'app.py',
      body: 'from openai import OpenAI\n\nclient = OpenAI(\n    # 唯一的改动：OpenLIT 的地址和项目密钥\n    base_url="https://<your-openlit>/api/v1/gateway/openai/v1",\n    api_key=os.environ["OPENLIT_API_KEY"],\n)\n\nclient.chat.completions.create(\n    model="openlit/support",  # 一条路由：降级、缓存和预算\n    messages=[{"role": "user", "content": "我的订单到哪了？"}],\n)',
      note: 'Anthropic 和 Gemini 客户端同样适用，地址分别是 /anthropic 和 /gemini。模型 ID 保持不变，或直接指定路由。',
    },
    library: {
      title: '网关能处理什么',
      groups: [
        {
          name: '模型服务商',
          items: [
            'OpenAI',
            'Anthropic',
            'Google Gemini',
            'Google Vertex AI',
            'Amazon Bedrock',
            'Azure OpenAI',
            'OpenAI 兼容 API',
            '自带密钥',
          ],
        },
        {
          name: '接口',
          items: [
            'Chat completions',
            'Responses',
            'Messages',
            'Embeddings',
            '图像',
            '音频',
            'Realtime',
            '批处理',
            '内容审核',
          ],
        },
        {
          name: '省钱手段',
          items: [
            '精确缓存',
            '语义缓存',
            'Anthropic 提示缓存',
            'OpenAI 提示缓存键',
            'Bedrock 缓存点',
          ],
        },
        {
          name: '管控',
          items: ['预算', '限流', '自动降级', '路由', '按密钥', '按用户', '按标签'],
        },
      ],
    },
    faqs: [
      {
        q: '什么是 AI 网关？',
        a: '它是你的应用和各家模型服务商之间的统一入口。所有调用都经过它，缓存、预算、降级和成本统计在每个应用里都直接生效，不用逐个改代码。有些团队也叫它 LLM 网关或 LLM 代理。',
      },
      {
        q: '什么是 LLM 路由？',
        a: '决定每次调用由哪个模型或服务商应答。OpenLIT 可以按复杂度、按权重路由，也可以在服务商故障或预算用尽时切换。',
      },
      {
        q: '可以使用哪些模型和服务商？',
        a: 'OpenAI、Anthropic、Google Gemini、Vertex AI、Amazon Bedrock、Azure OpenAI，以及任何提供 OpenAI 兼容 API 的服务商。',
      },
      {
        q: '哪些套餐包含自动路由？',
        a: '按复杂度路由和语义缓存包含在 Pro、Max 和 Enterprise 中。权重路由、故障切换、预算和精确缓存每个套餐都有。',
      },
      {
        q: '网关会拖慢调用吗？',
        a: '几乎不会。回答直接流式返回，命中缓存时根本不调用服务商，很多调用反而更快。',
      },
      {
        q: '可以自托管吗？',
        a: '可以。在你自己的云上运行 OpenLIT，或等 OpenLIT Cloud 上线后直接使用。',
      },
      {
        q: '需要改代码吗？',
        a: '只改 base URL。把兼容 OpenAI 或 Anthropic 的客户端指向网关，换上项目密钥即可。',
      },
      {
        q: '服务商密钥存在哪里？',
        a: '存在 OpenLIT 内，静态加密封存。你的应用只持有 OpenLIT 项目密钥，从不接触服务商密钥。',
      },
      {
        q: '每次调用都会记录吗？',
        a: '会。每个请求都记录 token、成本、延迟和实际应答的服务商。',
      },
      {
        q: '预算用完会怎样？',
        a: '由你决定：超出的调用转到更便宜的模型，或停止并在错误信息里写明是哪个预算，方便你的应用处理。',
      },
    ],
  },
  'ai-assistant': {
    name: 'AI 助手',
    title: '替你打理整套 AI 系统的 AI 助手',
    summary:
      '关于你的 AI 应用，想问什么都行，还能直接替你干活：排查 trace、搭仪表盘、写评估、跑实验、设告警。每一处改动都先经你批准，再动手执行。',
    line: '你的 AI 应用，有问必答；整个 OpenLIT 里的活，经你批准后它来干。',
    hero: { line: '替你打理 AI 系统的 AI，', pixel: '问就行' },
    sub: '每个页面旁边都有一个对话框：用你的 trace、成本和仪表盘作答，再在整个 OpenLIT 里替你干活，仪表盘、评估、数据集、实验、告警和预算都能做。每次改动前都先问你。',
    play: '给助手挑一个问题，再批准它提出的改动。',
    shot: {
      title: '答案来自你的数据',
      alt: 'OpenLIT AI 助手回答本周哪个智能体花费最多，并附上按智能体划分的开销表',
    },
    ways: [
      {
        title: '想问什么就问什么',
        body: '周二开销为什么突然上涨？哪个智能体失败最多？在任意页面都能问，在 Slack 和 Microsoft Teams 里也行。',
      },
      {
        title: '它去找答案',
        body: '它以你的权限查询 trace、日志、指标和仪表盘，说明每个数字的出处，并把图直接画出来。',
      },
      {
        title: '它把活干完',
        body: '搭仪表盘、写评分、跑实验、设告警，你批准改动后它就去做。',
      },
    ],
    stats: [
      { value: '1', tag: '点击', label: '即可批准它提出的改动' },
      { value: '自有', tag: '模型', label: '跑在你自己的 AI 服务商上' },
      {
        value: '100%',
        tag: '可追踪',
        label: '的自身运行都有记录，成本也在内',
        meter: 100,
      },
    ],
    capabilities: [
      {
        title: '用数据说话',
        body: '成本、质量、错误和配置，答案都来自你自己的数据，绝不靠猜。',
      },
      {
        title: '贯通整个 OpenLIT',
        body: '仪表盘、评估、数据集、实验、提示词、告警，以及网关的路由和预算。',
      },
      {
        title: '深入排查',
        body: '拿你的 trace 逐一验证可能的原因，写出一份有证据的报告。',
      },
      {
        title: '先批准再执行',
        body: '每次改动执行前都先给你过目。提问和规划模式不会改动任何东西。',
      },
    ],
    library: {
      title: '它能替你做什么',
      groups: [
        {
          name: '回答',
          items: [
            '按智能体或模型看开销',
            '成本为什么突增',
            '错误和慢 trace',
            '哪些智能体真正划算',
            '仪表盘在说什么',
            '项目是怎么配置的',
          ],
        },
        {
          name: '搭建',
          items: ['仪表盘和面板', '评估评分', '用 trace 建数据集', '实验', '对话内图表'],
        },
        {
          name: '管控',
          items: [
            '告警规则',
            '网关预算',
            '网关路由',
            '提示词和技能版本',
            '智能体规则',
            'MCP 服务器',
          ],
        },
        {
          name: '省钱',
          items: ['节省建议', '换模型的成本估算', '成本回顾', '话题回顾'],
        },
        {
          name: '模式',
          items: ['提问：只读', '规划：提出改动', '智能体：批准后改动', '排查：写出报告'],
        },
        {
          name: '在哪里用',
          items: ['每个页面旁边', 'Slack', 'Microsoft Teams', '定时报告', '条件监控'],
        },
      ],
    },
    faqs: [
      {
        q: 'AI 助手能做什么？',
        a: '用你自己的数据回答关于 AI 应用的任何问题，并在整个 OpenLIT 里替你干活：搭仪表盘、写评分、建数据集、跑实验、设告警和预算、管理提示词。',
      },
      {
        q: '怎么查出 AI 开销为什么突然上涨？',
        a: '直接用大白话问助手。它查询你的 trace 和成本，按模型和智能体拆开开销，并在对话里画出图表。',
      },
      {
        q: '它会自作主张改东西吗？',
        a: '不会。在智能体模式下，每次改动都要等你批准；提问和规划模式不会改动任何东西。即便你选了自动模式，删除、密钥、权限和设置类改动仍会先问你。',
      },
      {
        q: '能定期给我发报告吗？',
        a: '能。让一个提示词每小时、每天或每周运行一次，或者设一个条件监控，只在条件成立时提醒你。定时任务只读，绝不改动任何东西。',
      },
      {
        q: '它用的是哪个模型？',
        a: '用你自己的 AI 服务商连接，用量记在你的账户上，遵循你的数据条款。',
      },
      {
        q: '它能看到我看不到的数据吗？',
        a: '不能。它使用你的权限，走的是应用本身用的同一套 API。',
      },
      {
        q: '在哪里可以用？',
        a: 'OpenLIT Cloud 和企业版。加入候补名单，Cloud 开放时第一时间通知你。',
      },
    ],
  },
  explore: {
    name: '探索',
    title: '最快排查每一次 AI 智能体运行',
    summary:
      '最快找出一次智能体运行花了多少、为什么花：会话、trace、日志和指标互相关联，每次模型调用和工具调用的 token 与成本一目了然。',
    line: '几秒内找出任何一次智能体运行里最烧钱的那一步。',
    hero: { line: '每次运行，每一分钱，', pixel: '秒级定位' },
    sub: '会话、trace、日志和指标彼此关联，每一步都带 token 和成本。从一个尖峰到它的根因，只要几秒。',
    play: '逐个房间走完一次智能体运行，找出钱花在了哪里。',
    shot: {
      title: '每一步，都有价格',
      alt: 'OpenLIT 探索页列出 trace 的模型、服务、输入和输出，并附流量直方图',
    },
    ways: [
      {
        title: '数据在哪就在哪读',
        body: 'OpenLIT 直接查询你已有的存储，不复制、不搬迁任何数据。',
      },
      {
        title: '顺着运行往下看',
        body: '从一段对话追到每次模型调用、工具调用和检索，每一步都有 token 和成本。',
      },
      {
        title: '保存视图',
        body: '把需要的筛选、列和时间范围存下来，分享给团队。',
      },
    ],
    stats: [
      { value: '5', tag: '关联', label: '类信号：会话、trace、span、日志和指标' },
      { value: '0', tag: '副本', label: '读取数据无需复制' },
      { value: '1', tag: '点击', label: '从慢步骤直达它的日志' },
    ],
    capabilities: [
      {
        title: '会话',
        body: '跨所有 trace 跟踪一段对话或一次智能体运行。',
      },
      {
        title: 'Trace',
        body: '智能体、模型、工具和检索步骤的瀑布图，每一步都标出成本。',
      },
      {
        title: '日志与指标',
        body: '从任意一步跳到它的日志和前后的指标。',
      },
      {
        title: '保存的视图',
        body: '筛选、列和时间范围，存好并与团队共享。',
      },
    ],
    library: {
      title: '一切互相关联，每一步都有价格',
      groups: [
        { name: '信号', items: ['会话', 'Trace', 'Span', '日志', '指标'] },
        {
          name: '每一步可见',
          items: [
            '输入和输出',
            '系统指令',
            '工具调用和结果',
            '输入输出 token',
            '成本',
            '延迟',
            '首 token 时间',
            '评估结果',
            '对应日志',
          ],
        },
        { name: '查看方式', items: ['时间线', '关系图', '对话'] },
        {
          name: '筛选维度',
          items: [
            '模型',
            '服务商',
            '服务',
            '环境',
            '用户',
            '工具',
            '提示词版本',
            '结束原因',
            '错误类型',
          ],
        },
        {
          name: '快捷筛选',
          items: ['错误', 'LLM 调用', '工具调用', '智能体', '超过 5 秒', '超过 1 美分'],
        },
        { name: '会话可见', items: ['轮次', '时长', '错误', 'Token', '成本', '用户', '模型'] },
      ],
    },
    faqs: [
      {
        q: '怎么排查一次 AI 智能体运行？',
        a: '在探索里打开这次运行。每次模型调用、工具调用和检索都在同一张瀑布图里，带输入、输出、token 和成本，一键就能打开它的日志。',
      },
      {
        q: '怎么找出最贵的 LLM 调用？',
        a: '用“超过 1 美分”快捷筛选，或按成本给 trace 和会话排序。每一行都显示模型、token 和成本。',
      },
      {
        q: '必须用 OpenLIT 的 SDK 吗？',
        a: '不必。任何 SDK 的标准追踪数据都能用。OpenLIT 的 SDK 会额外补充 AI 专属的步骤和成本。',
      },
      {
        q: 'OpenLIT 会复制我的数据吗？',
        a: '不会。它直接读取 ClickHouse、Tempo、Prometheus 和 Loki 中的原始数据。',
      },
      {
        q: '能看到提示词和输出吗？',
        a: '能，只要你在该项目中有读取权限。',
      },
      {
        q: '能分享视图吗？',
        a: '能。保存的视图会为整个项目保留筛选、列和时间范围。',
      },
    ],
  },
  dashboards: {
    name: '仪表盘',
    title: '最清晰的 AI 成本仪表盘，团队人人可用',
    summary:
      '最清晰地看清 AI 成本、token、延迟和质量：按智能体或模型筛选，单个项目或整个组织都能看，几分钟就能用上。',
    line: '最清晰的 AI 成本与质量视图，几分钟上手。',
    hero: { line: '每一块 AI 开销，一屏看清，', pixel: '几分钟搞定' },
    sub: '成本、token、延迟和质量，按智能体或模型筛选，覆盖单个项目或整个组织。现成看板，几分钟配好。',
    play: '选一个智能体，看图表搭成的游乐园随之变样。',
    shot: {
      title: '各智能体开销，实时可见',
      alt: 'OpenLIT 仪表盘 Shop AI 管理层总览，包含智能体运行数、AI 开销以及按智能体和模型划分的开销',
    },
    ways: [
      {
        title: '从内置看板起步',
        body: '成本、token、延迟和错误，第一天就按模型、服务商和应用准备好了。',
      },
      {
        title: '想怎么筛就怎么筛',
        body: '一套筛选作用于整个看板：智能体、模型、环境或客户。',
      },
      {
        title: '全组织共享',
        body: '一块看板放进每个项目，各自显示本项目的数据。',
      },
    ],
    stats: [
      { value: '1', tag: '看板', label: '覆盖组织内所有项目' },
      { value: 'JSON', tag: '导出', label: '看板可版本化、可迁移' },
      { value: 'API', tag: '智能体', label: '面板智能体也能读取' },
    ],
    capabilities: [
      {
        title: '面板',
        body: '基于 trace、指标和日志的时间序列、数值、表格和柱状图。',
      },
      { title: '变量', body: '按模型、智能体、环境或用户筛选整个看板。' },
      { title: '文件夹', body: '按团队、按项目或在整个组织范围内整理看板。' },
      { title: '导入', body: '从 Perses 或 Grafana 风格的 JSON 导入看板。' },
    ],
    code: {
      title: '把 Grafana 看板搬过来',
      file: 'terminal',
      body: '# 先检查哪些内容能迁过来，去掉 dry_run 即正式导入\ncurl -X POST https://<your-openlit>/api/v1/orgs/$ORG/projects/$PROJECT/dashboards/import \\\n  -H "Authorization: Bearer $OPENLIT_API_KEY" \\\n  -d "{\\"source\\": $(cat llm-cost.json), \\"dry_run\\": true}"\n\n# 任意看板都能导出为 Perses JSON\ncurl https://<your-openlit>/api/v1/orgs/$ORG/projects/$PROJECT/dashboards/$ID/export \\\n  -H "Authorization: Bearer $OPENLIT_API_KEY" -o llm-cost.perses.json',
      note: 'Grafana（经典版和 schema v2）与 Perses 看板都能导入，并附一份报告，列出没能原样迁移的内容。导出的是标准 Perses JSON，可以直接放进 Git。',
    },
    library: {
      title: '面板、查询和看板',
      groups: [
        {
          name: '面板',
          items: [
            '时间序列',
            '柱状图',
            '单值',
            '仪表',
            '表格',
            '饼图',
            '热力图',
            '直方图',
            '状态时间线',
            '散点图',
            'Trace 瀑布图',
            '火焰图',
            '节点图',
            '日志',
            '文本',
          ],
        },
        { name: '查询', items: ['OpenLIT 查询', 'SQL', 'PromQL', 'LogQL', 'TraceQL'] },
        { name: '现成看板', items: ['AI 总览', 'LLM 成本', '应用性能'] },
        {
          name: '共享与留存',
          items: [
            '组织看板覆盖每个项目',
            '文件夹',
            '版本历史',
            '恢复旧版本',
            '导入 Grafana 和 Perses',
            '导出 Perses JSON',
          ],
        },
      ],
    },
    faqs: [
      {
        q: '仪表盘上能看哪些 AI 指标？',
        a: '成本、token、延迟、错误和质量，可按模型、服务商、智能体或应用拆分。面板读取 trace、指标和日志，需要时也能直接写 SQL、PromQL、LogQL 或 TraceQL。',
      },
      {
        q: '怎么搭一个 LLM 成本仪表盘？',
        a: '从内置的 LLM 成本看板起步，再按模型、智能体或环境筛选、添加面板。第一天就能用，不用写一行查询。',
      },
      {
        q: '仪表盘用什么格式保存？',
        a: '带 OpenLIT 扩展的 Perses JSON，导出用的也是这个格式。',
      },
      {
        q: '一个仪表盘能覆盖所有项目吗？',
        a: '能。组织级仪表盘会出现在每个项目里，显示的是该项目自己的数据。',
      },
      { q: '能导入已有的仪表盘吗？', a: '能，支持 Perses 及兼容的 JSON。' },
      {
        q: '智能体能读取仪表盘吗？',
        a: '能。仪表盘和面板都可以通过 API 和 MCP 访问。',
      },
    ],
  },
  topics: {
    name: '话题',
    title: '话题：用户问了 AI 什么，各花多少钱',
    summary:
      '最快了解用户在问你的 AI 什么：请求自动归入话题，每个话题的流量占比、成本、失败率和质量一目了然。',
    line: '用户问你的 AI 什么、每类问题花多少钱，无需任何配置。',
    hero: { line: '看清用户在问什么，', pixel: '和花了多少' },
    sub: '请求自动归入话题，每个话题都有流量占比、成本、失败率和质量。无需打标签，无需配置。',
    play: '看问题按话题一摞摞堆起来，再玩一局“话题快斩”。',
    shot: {
      title: '按话题看成本',
      alt: 'OpenLIT 话题表格，显示每个请求话题的流量占比、失败率和成本',
    },
    ways: [
      {
        title: '无需写标签',
        body: '话题从真实请求中自动发现，并用通俗的话命名。',
      },
      {
        title: '给每个话题算账',
        body: '看清哪类请求服务成本最高，以及每周如何变化。',
      },
      {
        title: '找出问题热点',
        body: '失败率或低分高于平均的话题，自动排到最前面。',
      },
    ],
    stats: [
      { value: '0', tag: '标签', label: '无需事先定义分类体系' },
      { value: '4', tag: '每个话题', label: '项数据：流量、成本、失败、质量' },
      { value: '全组织', tag: '汇总', label: '跨所有项目对比话题' },
    ],
    capabilities: [
      { title: '自动归类', body: '按请求内容自动分组，用通俗的话命名。' },
      { title: '话题成本', body: '哪类请求服务起来最花钱。' },
      { title: '问题热点', body: '错误或低分高于平均的话题。' },
      { title: '组织视图', body: '所有项目的话题，并排对比。' },
    ],
    library: {
      title: '每个话题告诉你什么',
      groups: [
        {
          name: '每个话题',
          items: [
            '请求占比',
            '趋势',
            '请求数',
            '估算成本',
            '单次请求成本',
            '失败率',
            '典型耗时',
            '最慢 5%',
            '评估通过率对比均值',
          ],
        },
        { name: '结果', items: ['已解决', '部分解决', '未解决', '转交人工'] },
        { name: '重点提示', items: ['新出现', '增长中', '失败偏多', '异常请求'] },
        {
          name: '为什么失败',
          items: ['失败类型', '用大白话解释失败原因', '提示词版本', '关键词', '请求示例'],
        },
        { name: '由你调整', items: ['重命名', '合并', '隐藏', '7、30 或 90 天'] },
        { name: '用在', items: ['话题数据集', '优化建议', '告警'] },
      ],
    },
    faqs: [
      {
        q: '怎么知道用户都在问我的 AI 什么？',
        a: '打开话题功能。它每小时抽样生产请求，自动归成有名字的话题，每个话题都附带流量占比、成本、失败和质量。',
      },
      {
        q: '为什么某一类请求失败得特别多？',
        a: '打开这个话题的失败页。话题会按类型归类失败，还能让模型根据失败请求，用大白话讲清原因。',
      },
      {
        q: '需要自己定义话题吗？',
        a: '不需要。话题会从生产请求中自动发现。',
      },
      {
        q: '每个话题显示什么？',
        a: '流量占比、趋势、预估成本、失败率，以及相对平均水平的质量。',
      },
      {
        q: '能跨项目查看话题吗？',
        a: '能。拥有组织权限的人可以一起看到所有项目的话题。',
      },
      {
        q: '在哪里可以用？',
        a: 'OpenLIT Cloud 和企业版。加入候补名单，Cloud 开放时第一时间通知你。',
      },
    ],
  },
  improvements: {
    name: '优化建议',
    title: '按节省金额排序、先验证后上线，快速砍掉 AI 开销',
    summary:
      '砍掉 AI 开销最快的办法：OpenLIT 从你的 trace 里找出浪费，按每月可省金额给每项修复排序，先测试，上线后再核实省了多少。',
    line: '省得最多的先做，按每项修复每月能省多少排序。',
    hero: { line: '找出浪费，', pixel: '快速砍掉' },
    sub: '每条发现都写明要改什么、依据哪些 trace、每月能省多少。OpenLIT 先测试，再核实实际节省。',
    play: '看水獭从最贵的开始堵住浪费的漏点，再来玩“堵漏巡逻”。',
    shot: {
      title: '节省，按金额排序',
      alt: 'OpenLIT 优化建议中的发现，例如提示词缓存和模型替换，附每月节省金额和置信度',
    },
    ways: [
      {
        title: '找出浪费',
        body: '缺失的缓存、过大的模型、冗长的提示词和重试，都从你自己的流量中找出来。',
      },
      {
        title: '先测再改',
        body: '每项修复在提出之前，都先用你的 trace 和评分验证过。',
      },
      {
        title: '核实节省',
        body: '网关改动一键应用，上线后 OpenLIT 自动测算实际省了多少。',
      },
    ],
    stats: [
      { value: '美元/月', tag: '定价', label: '每条发现每月能省多少，附区间' },
      { value: '1', tag: '点击', label: '即可应用网关改动' },
      { value: 'PR', tag: '代码', label: '代码改动以 pull request 或提示词交付' },
    ],
    capabilities: [
      {
        title: '发现',
        body: '模型替换、缓存、精简提示词和重试优化，全部来自真实流量。',
      },
      { title: '证据', body: '每条发现都链接到它所依据的 trace。' },
      {
        title: '应用',
        body: '网关改动一键生效；代码改动以提示词或 pull request 交付。',
      },
      { title: '核实', body: 'OpenLIT 测算每项改动实际省了多少。' },
    ],
    library: {
      title: '它能找出什么',
      groups: [
        {
          name: '开销',
          items: ['换模型', '提示缓存', '网关缓存', '语义缓存', '重试', '评审成本', '开销突增'],
        },
        {
          name: '失败',
          items: [
            '工具死循环',
            '工具失败',
            '调用失败',
            '运行失败',
            '错误率',
            '失败的话题',
            '毫无成功',
          ],
        },
        {
          name: '质量与速度',
          items: ['评分不及格', '质量下滑', '提示词版本', '技能版本', '调用变慢'],
        },
        {
          name: '盲区',
          items: ['没人评估的智能体', '没有基线的智能体', '没有 KPI 的智能体', '缺少 token 用量'],
        },
      ],
    },
    faqs: [
      {
        q: '怎么降低 LLM 成本？',
        a: '从优化建议开始。它在你自己的流量里找出可以换的模型、没开的缓存、重试和死循环，按每月能省多少排序，每一项都先测试再让你应用。',
      },
      {
        q: '除了成本，它还能发现别的问题吗？',
        a: '能。工具死循环、工具失败、改动后的质量下滑，以及表现更差的提示词或技能版本，都会作为建议列出来。',
      },
      {
        q: '节省金额怎么算出来的？',
        a: '基于你自己的 trace。每条发现都给出每月可省金额，并附区间和风险。',
      },
      {
        q: '改动会影响质量吗？',
        a: '每条发现在提出之前，都会用你的 trace 和评估分数测试过。',
      },
      {
        q: '代码改动怎么落地？',
        a: '以提示词交给你的编程智能体，或通过 GitHub 应用提交 pull request 或 issue。',
      },
      {
        q: '在哪里可以用？',
        a: 'OpenLIT Cloud 和企业版。加入候补名单，Cloud 开放时第一时间通知你。',
      },
    ],
  },
  alerts: {
    name: '告警',
    title: '最快的 AI 成本告警，直达 Slack 和 Teams',
    summary:
      '最快得知 AI 成本飙升：针对开销、错误和质量设置告警，一个问题只发一条消息，推送到 Slack、Teams、PagerDuty 或邮件。',
    line: '开销飙升几秒内就知道，不必等到月底账单。',
    hero: { line: '开销一涨就知道，', pixel: '秒级送达' },
    sub: '针对成本、错误和质量设定规则。一个问题一条消息，几秒送达 Slack、Teams、PagerDuty、邮件等渠道。',
    play: '看花费越过告警线、发出一条消息，再来玩“敲尖峰”。',
    shot: {
      title: '一个问题，一条告警',
      alt: 'OpenLIT 告警列表，按严重程度列出正在触发的成本、错误和延迟告警',
    },
    ways: [
      {
        title: '盯住关键指标',
        body: '按智能体、模型或密钥的开销；按服务商的错误率；质量分数下滑。',
      },
      {
        title: '划定界线',
        body: '固定阈值，或相对该时段常规水平的突增。',
      },
      {
        title: '发到对的地方',
        body: '分组、去重后，推送到团队平时就在看的渠道。',
      },
    ],
    stats: [
      { value: '8+', tag: '渠道', label: '从 Slack 到 webhook' },
      { value: '1', tag: '消息', label: '一个问题一条，而不是五十条' },
      { value: '24/7', tag: '值守', label: '盯住成本、质量和预算' },
    ],
    capabilities: [
      { title: '成本告警', body: '按智能体、模型或密钥的开销越线或趋势异常。' },
      { title: '质量告警', body: '评估分数跌破应有水平。' },
      { title: '错误告警', body: '按服务商、工具或话题统计的失败率。' },
      { title: '路由', body: '分组、去重，送到对的渠道。' },
    ],
    library: {
      title: '盯什么，发到哪',
      groups: [
        {
          name: '规则',
          items: [
            '按智能体的花费',
            '按模型的花费',
            '按密钥的花费',
            '预算触顶',
            '错误率',
            '延迟',
            '质量分',
          ],
        },
        {
          name: '发送到',
          items: ['Slack', 'Microsoft Teams', 'PagerDuty', '邮件', 'Webhook'],
        },
        {
          name: '更少打扰',
          items: ['一个问题一条消息', '重复告警合并', '恢复通知'],
        },
      ],
    },
    faqs: [
      {
        q: 'AI 成本突增时怎么收到告警？',
        a: '按智能体、模型或密钥设置花费规则。一旦越线，Slack、Teams、PagerDuty 或邮件里只收到一条消息，恢复正常时再收到一条。',
      },
      {
        q: '可以针对什么设置告警？',
        a: '成本、错误、延迟和质量，以及预算等 OpenLIT 自有信号。',
      },
      {
        q: '告警发到哪里？',
        a: 'Slack、Microsoft Teams、PagerDuty、Opsgenie、Grafana、邮件、webhook 等。',
      },
      {
        q: '会被告警刷屏吗？',
        a: '不会。告警在发送前会先分组和去重。',
      },
      {
        q: '在哪里可以用？',
        a: 'OpenLIT Cloud 和企业版。加入候补名单，Cloud 开放时第一时间通知你。',
      },
    ],
  },
  roi: {
    name: 'ROI',
    title: '最清晰的 AI ROI：每个智能体的成本与价值',
    summary:
      '最清楚地回答你的 AI 到底值不值：每个智能体花了多少、有多少结果真正站得住、这些结果值多少钱，汇总在一张财务看得懂的表里。',
    line: '每个智能体最清晰的 ROI：成本、站得住的结果和它们的价值。',
    hero: { line: '每个智能体赚了多少，', pixel: '真实 ROI' },
    sub: '每个 AI 智能体的成本、站得住的结果、结果的价值和回报，全部来自你自己的数据。',
    play: '看智能体落上平衡梁，比一比成本和价值，再来玩“平衡点”。',
    shot: {
      title: '每个智能体的回报',
      alt: 'OpenLIT ROI 智能体表格，含 AI 开销、运行次数、有效结果、单个有效结果成本和净价值',
    },
    ways: [
      {
        title: '给每次运行定价',
        body: '模型、工具和基础设施成本，按智能体汇总。',
      },
      {
        title: '统计站得住的结果',
        body: '工单没被重开、订单成功下单：什么算好结果，由你定义。',
      },
      {
        title: '给结果定价',
        body: '由最懂业务的人设定一个结果值多少钱，计算交给 OpenLIT。',
      },
    ],
    stats: [
      { value: '3', tag: '输入', label: '成本、站得住的结果、结果价值' },
      { value: '1', tag: '表格', label: '所有智能体的回报，交给财务' },
      { value: '每日', tag: '趋势', label: '逐个智能体看回报变化' },
    ],
    capabilities: [
      { title: '成本', body: '每个智能体的模型、工具和基础设施开销。' },
      { title: '结果', body: '有多少结果站得住，而不只是跑了多少次。' },
      { title: '价值', body: '一个结果值多少钱，由懂行的人来定。' },
      { title: '回报', body: '价值除以成本，按智能体、按时间看。' },
    ],
    library: {
      title: '回报是怎么算出来的',
      groups: [
        {
          name: '成本',
          items: [
            '来自 trace 的模型开销',
            '工具',
            '服务商账单（FOCUS）',
            '人力',
            '软件授权',
            '平台',
            '评估和实验',
          ],
        },
        {
          name: '结果统计依据',
          items: ['工具调用', 'Span 属性', '日志事件', '指标', '评估结果', '你的业务记录'],
        },
        { name: '价值', items: ['节省的时间', '每个结果的金额', '时薪', '财务入账'] },
        {
          name: '每个智能体',
          items: [
            'AI 开销',
            '运行次数',
            '有效结果',
            '单个有效结果成本',
            '净价值',
            '回报',
            '扩大、修复、停掉或观察',
          ],
        },
      ],
    },
    faqs: [
      {
        q: '怎么衡量 AI 的 ROI？',
        a: '为每个智能体定义什么算好结果，比如工单没被重开，以及一个结果值多少钱。OpenLIT 从 trace 里统计这些结果，和智能体的成本对比，算出回报。',
      },
      {
        q: '怎么把 LLM 开销分摊到各个团队？',
        a: 'ROI 按智能体汇总 AI 开销，每个智能体都有负责人，可以是一个人，也可以是一个团队。导入服务商的 FOCUS 账单后，每个智能体按自己的份额分摊账单。',
      },
      {
        q: '成本数据从哪里来？',
        a: '来自你自己的数据：按模型计价的 token，加上你记录的工具和基础设施成本。',
      },
      {
        q: '“站得住”是什么意思？',
        a: '按你选定的标准算作有效的结果，比如没有被重新打开的工单。',
      },
      {
        q: '谁来设定结果的价值？',
        a: '由你按智能体设定。OpenLIT 可以给出建议值，并保留历史记录。',
      },
      {
        q: '财务看得懂吗？',
        a: '看得懂。每个智能体的成本、结果、价值和回报都在一张可导出的表里。',
      },
    ],
  },
  evaluations: {
    name: '评估',
    title: '快速、低成本的 LLM 评估，42 个预设开箱即用',
    summary:
      '以最快速度、最低成本给 AI 回答打分：规则检查、LLM 评审、工具调用匹配、代码和人工评分，42 个预设开箱即用，每次保存都有版本。',
    line: '又快又省地给每个回答打分：规则检查、LLM 评审加人工。',
    hero: { line: '每个回答都打分，', pixel: '又快又省' },
    sub: '规则检查、LLM 评审、工具调用匹配、代码和人工评分，42 个预设起步，每次保存都留版本。',
    play: '调好评审的严格程度，看回答逐个盖章，再玩一局“你来当评委”。',
    shot: {
      title: '值得信赖的评分',
      alt: 'OpenLIT 评估页，显示回答相关性、正确性和忠实度等评分',
    },
    ways: [
      {
        title: '从预设起步',
        body: '从 42 个预设中挑选，或自己写一条检查、一份评分标准或一段代码。',
      },
      {
        title: '先试再存',
        body: '在真实回答或 trace 上跑一次评分，看完评审理由再保存。',
      },
      {
        title: '给线上流量打分',
        body: '保存的评分会实时作用于生产流量，也会用于每次实验。',
      },
    ],
    stats: [
      { value: '42', tag: '预设', label: '个评分开箱即用' },
      { value: '7', tag: '类型', label: '从简单检查到人工评审' },
      { value: '实时', tag: '流量', label: '实时打分' },
    ],
    capabilities: [
      {
        title: 'LLM 评审',
        body: '由你选定的模型按评分标准打分，并与人工评分校准。',
      },
      { title: '规则与代码', body: '正则、JSON schema、精确匹配，以及你自己的代码。' },
      { title: '工具调用', body: '智能体有没有用对的参数调用对的工具？' },
      {
        title: '人工评审',
        body: '人工打分队列，以及人工与 LLM 评审的一致率。',
      },
    ],
    library: {
      title: '42 个预设，开箱即用',
      groups: [
        {
          name: '回答质量',
          items: [
            '正确性',
            '事实性',
            '封闭式问答',
            '有用性',
            '回答相关性',
            '指令遵循',
            '摘要质量',
            '语气',
            '拒答',
            'SQL 等价',
            '语言匹配',
          ],
        },
        {
          name: 'RAG',
          items: ['忠实度', '幻觉', '上下文精确率', '上下文召回率', '上下文相关性'],
        },
        {
          name: '智能体',
          items: [
            '工具选择',
            '工具参数',
            '工具结果使用',
            '任务完成',
            '步骤效率',
            '计划质量',
            '执行轨迹',
          ],
        },
        {
          name: '多轮对话',
          items: [
            '目标达成',
            '对话质量',
            '记忆保持',
            '角色一致',
            '对话相关性',
            '对话完整性',
            '用户挫败感',
          ],
        },
        {
          name: '安全',
          items: ['有害言论', '偏见', '危害性', '提示注入', '越狱'],
        },
        {
          name: '判定模型',
          items: ['有害言论', '提示注入', '拒答', '用户挫败感', '回答相关性', '语言匹配', '语气'],
        },
      ],
    },
    faqs: [
      {
        q: '怎么评估 RAG 应用？',
        a: '用 RAG 预设：忠实度、幻觉，以及上下文精确率、召回率和相关性。可以跑在线上流量上，也可以跑在数据集上。',
      },
      {
        q: 'LLM 评审靠得住吗？',
        a: 'OpenLIT 会统计每个评审和人工打分的一致率，哪些评审可信一目了然，其余的可以继续调。',
      },
      {
        q: '评估能放进 CI 吗？',
        a: '可以。在实验里运行评估，分数低于基线时让构建失败。',
      },
      {
        q: '有哪些评分类型？',
        a: '规则检查、工具调用匹配、LLM 评审、决策模型、HTTP 评分、代码评分和人工评分。',
      },
      {
        q: '评分有版本吗？',
        a: '有。每次保存都是一个新版本，每条结果都记录由哪个版本产生。',
      },
      {
        q: 'LLM 评审的费用谁出？',
        a: '跑在你自己的 AI 服务商上，在你设定的预算之内。',
      },
      {
        q: '实验能用同一套评分吗？',
        a: '能，所以测试结果和线上结果可以直接对比。',
      },
    ],
  },
  experiments: {
    name: '实验',
    title: 'AI 实验：找出性价比最高的模型',
    summary:
      '找出性价比最高的模型、提示词或智能体：在固定版本的数据集上运行，连同成本一起与基线对比打分，质量下降就让构建失败。',
    line: '上线之前，先找出性价比最高的模型。',
    hero: { line: '改动先测试，', pixel: '只发最好的' },
    sub: '在固定版本的数据集上运行提示词、应用或智能体，与基线对比打分，成本并排显示，还能作为 CI 关卡。',
    play: '让四个模型在同一数据集上赛跑，看谁的质量最值这个价，再玩一局“模型赛车”。',
    shot: {
      title: '运行结果并排对比',
      alt: 'OpenLIT 实验运行列表，含数据集、状态、通过率和成本',
    },
    ways: [
      {
        title: '固定数据集',
        body: '选定要测试的数据集版本，每次运行都可复现。',
      },
      {
        title: '运行并打分',
        body: '提示词、应用或智能体，最多四个模型同时跑，用你的评估打分。',
      },
      {
        title: '为合并把关',
        body: '在 CI 中运行，分数低于基线就让检查失败。',
      },
    ],
    stats: [
      { value: '4', tag: '模型', label: '在 playground 中并排对比' },
      { value: '1', tag: '基线', label: '每次运行都与之对比，含成本' },
      { value: 'CI', tag: '关卡', label: '出现回退就让构建失败' },
    ],
    capabilities: [
      {
        title: 'Playground',
        body: '一个提示词，最多四个模型，输出和成本并排对比。',
      },
      { title: '运行', body: '在数据集上运行提示词、应用或智能体，支持重复多次。' },
      {
        title: '基线',
        body: '每次运行都与你信任的那次对比，成本就在旁边。',
      },
      { title: 'CI 关卡', body: '分数低于基线时阻止合并。' },
    ],
    code: {
      title: '先跑实验，再设关卡',
      file: 'terminal',
      body: '# 两个模型跑数据集的第 3 版，用你的评估打分\ncurl -X POST https://<your-openlit>/api/v1/orgs/$ORG/projects/$PROJECT/experiments/runs \\\n  -H "Authorization: Bearer $OPENLIT_API_KEY" \\\n  -d \'{"dataset_id": "<dataset-id>", "dataset_version": 3,\n       "targets": [{"kind": "model", "connection": "openai", "model": "gpt-4o"},\n                   {"kind": "model", "connection": "openai", "model": "gpt-4o-mini"}],\n       "score_ids": ["<score-id>"], "repetitions": 3, "cost_cap": 20,\n       "metadata": {"git_branch": "main"}}\'\n\n# 在 CI 中：相对基线出现回退就让构建失败\ncurl -X POST https://<your-openlit>/api/v1/orgs/$ORG/projects/$PROJECT/experiments/runs/$RUN/gate \\\n  -H "Authorization: Bearer $OPENLIT_API_KEY" \\\n  -d \'{"no_new_failures": true, "min_pass_rate": 0.9}\'',
      note: '关卡会返回是否通过，并列出每一条原因：新增失败、通过率、成本或延迟的增长。运行花到成本上限（美元）就会停下。',
    },
    library: {
      title: '能测什么，怎么评判',
      groups: [
        {
          name: '测试对象',
          items: ['模型', '网关路由', '带工具包的智能体', '通过 HTTP 调用你的应用', '你提交的结果'],
        },
        {
          name: '打分方式',
          items: ['规则检查', '工具调用匹配', 'LLM 评审', '人工', '每次最多 10 个评分'],
        },
        {
          name: '运行选项',
          items: [
            '1 到 4 个对象',
            '重复 1 到 10 次',
            'Pass@k',
            '成本上限',
            '模拟用户',
            '批处理价格',
          ],
        },
        { name: '结论', items: ['提升', '回退', '有得有失', '持平', 'CI 关卡'] },
      ],
    },
    faqs: [
      {
        q: '怎么对提示词或模型做基准测试？',
        a: '在一个实验里让它们跑同一个固定版本的数据集，一次最多四个。每个都有自己的分数、成本和延迟，并对照基线判定为提升、回退、有得有失或持平。',
      },
      {
        q: 'AI 智能体上线前怎么测试？',
        a: '把它连同工具包里的提示词、技能和 MCP 服务器作为测试对象来跑，或通过 HTTP 调用你自己的应用。模拟用户还能和它进行多轮对话。',
      },
      {
        q: '实验里可以跑什么？',
        a: '提示词、应用或智能体，在固定版本的数据集上运行，可重复多次。',
      },
      {
        q: '输出怎么打分？',
        a: '用你的评估：规则检查、工具调用匹配、LLM 评审或人工。',
      },
      {
        q: '能阻止合并吗？',
        a: '能。在 CI 中运行，分数低于基线时让检查失败。',
      },
      { q: '最多能对比几个模型？', a: '在 playground 中最多四个并排对比。' },
    ],
  },
  datasets: {
    name: '数据集',
    title: '最快用真实流量构建 AI 测试集',
    summary:
      '构建测试数据集最快的方式：一键取自真实生产流量，也可从文件导入或手动添加，按版本保存，供实验固定引用。',
    line: '一键用真实流量生成测试集，按版本保存。',
    hero: { line: '真实流量，存下来，', pixel: '一键搞定' },
    sub: '输入、期望输出和元数据，来自生产流量、文件或手动添加，按版本保存。',
    play: '看生产样本装进箱子，再来玩“装箱”小游戏。',
    shot: {
      title: '版本化数据集',
      alt: 'OpenLIT 数据集列表，显示每个数据集的条目数、版本和创建者',
    },
    ways: [
      {
        title: '从生产流量中取',
        body: '搜索真实流量，把找到的加进来，一次最多 500 条。',
      },
      {
        title: '导入或同步',
        body: 'CSV 或 JSONL 文件，或与 Langfuse、LangSmith、Braintrust 和 Phoenix 同步。',
      },
      {
        title: '固定版本',
        body: '每次改动都是一个新版本。实验固定引用某个版本，结果可复现。',
      },
    ],
    stats: [
      { value: '500', tag: '每次搜索', label: '条 trace 一次加入' },
      { value: '4', tag: '同步', label: '款工具双向同步' },
      { value: 'CSV', tag: '文件', label: '和 JSONL，导入导出都行' },
    ],
    capabilities: [
      { title: '来自流量', body: '搜索生产流量，把找到的加进来。' },
      { title: '来自文件', body: 'CSV 或 JSONL，映射到输入和期望输出。' },
      {
        title: '同步',
        body: '从 Langfuse、LangSmith、Braintrust 或 Phoenix 拉取，也能写回。',
      },
      { title: '版本', body: '为实验固定版本，结果可复现。' },
    ],
    code: {
      title: '把生产 trace 变成测试条目',
      file: 'terminal',
      body: '# 上周客服智能体失败的运行，每个问题一条\ncurl -X POST https://<your-openlit>/api/v1/orgs/$ORG/projects/$PROJECT/datasets/$DATASET/traces \\\n  -H "Authorization: Bearer $OPENLIT_API_KEY" \\\n  -d \'{"from": "2026-12-01T00:00:00Z", "to": "2026-12-08T00:00:00Z",\n       "filters": [{"target": "service", "op": "eq", "value": "support-agent"},\n                   {"target": "status", "op": "eq", "value": "error"}],\n       "limit": 500, "per": "question"}\'',
      note: '每次调用最多 500 条 trace，作为一个新版本加入。每个条目都能追溯到原始 trace，同一条 trace 重复添加不会产生任何变化。',
    },
    library: {
      title: '条目从哪来，包含什么',
      groups: [
        {
          name: '来源',
          items: [
            '生产 trace',
            '会话',
            'CSV',
            'JSONL',
            '手动添加',
            'Langfuse',
            'LangSmith',
            'Braintrust',
            'Phoenix',
          ],
        },
        {
          name: '每个条目',
          items: ['输入', '期望输出', '元数据', '图片和附件', '指向原 trace 的链接'],
        },
        { name: '形式', items: ['单个问题', '完整对话', '场景和角色'] },
        {
          name: '版本',
          items: [
            '每次改动一个版本',
            '新增、修改、删除',
            '实验固定引用',
            '导出 JSONL、CSV 或 Croissant',
          ],
        },
      ],
    },
    faqs: [
      {
        q: '怎么用生产 trace 构建评估数据集？',
        a: '在探索里或通过 API 搜索 trace，把找到的加进来，一次最多 500 条。每个问题成为一个条目，带上之前的对话，并链接回原 trace。',
      },
      {
        q: '测试数据集怎么做版本管理？',
        a: '不用你操心。每次改动都会生成新版本，列出新增、修改和删除了什么，实验会固定引用它跑过的版本。',
      },
      {
        q: '数据集条目里有什么？',
        a: '输入、期望输出和元数据，需要时还可以加附件。',
      },
      {
        q: '能从生产流量构建数据集吗？',
        a: '能。从搜索结果中添加请求，一次最多 500 条。',
      },
      {
        q: '能和哪些工具同步？',
        a: 'Langfuse、LangSmith、Braintrust 和 Phoenix，双向同步。',
      },
      { q: '支持导入哪些格式？', a: 'CSV 和 JSONL，导入导出都支持。' },
    ],
  },
  toolkit: {
    name: '工具包',
    title: '工具包：一次更新所有 AI 智能体的技能',
    summary:
      '在所有 AI 智能体之间共享技能、提示词、规则和 MCP 服务器的最简单方式：集中一处，带版本和标签，通过 MCP 下发给每个智能体。',
    line: '一次更新所有智能体的技能、提示词和规则，全程版本化。',
    hero: { line: '所有智能体共用一套工具，', pixel: '一次发布' },
    sub: '智能体共享的技能、提示词、规则和 MCP 服务器，每项都有版本和标签，通过 MCP 下发。',
    play: '看同一件工具送到每个智能体手里，再来玩“抛工具”小游戏。',
    shot: {
      title: '技能集中一处',
      alt: 'OpenLIT 工具包列出成本审查、网关和评估等智能体技能',
    },
    ways: [
      {
        title: '写一次',
        body: '技能、带模型设置的提示词模板，以及所有智能体都要遵守的规则。',
      },
      {
        title: '版本化',
        body: '每次保存都是一个版本。production 等标签标明当前生效的是哪个。',
      },
      {
        title: '下发',
        body: '智能体以项目权限通过 MCP 获取；应用按名称获取提示词。',
      },
    ],
    stats: [
      { value: 'MCP', tag: '下发', label: '给你运行的任何智能体' },
      { value: '4', tag: '类型', label: '技能、提示词、规则、MCP 服务器' },
      { value: '1', tag: '来源', label: '所有智能体都从这里读取' },
    ],
    capabilities: [
      { title: '技能', body: 'SKILL.md 及其引用的文件，版本化并共享。' },
      { title: '提示词', body: '文本或对话模板，附模型设置，供应用获取。' },
      { title: '规则', body: '项目内每个智能体都必须遵守的约定。' },
      { title: 'MCP 服务器', body: '智能体可用的工具，集中管理。' },
    ],
    code: {
      title: '按名称调用提示词',
      file: 'terminal',
      body: '# 由标记为 production 的版本来回答\ncurl https://<your-openlit>/api/v1/gateway/prompts/refund-reply/chat/completions \\\n  -H "Authorization: Bearer $OPENLIT_API_KEY" \\\n  -d \'{"label": "production", "variables": {"order_id": "A-1042"}}\'',
      note: '在 OpenLIT 里改提示词，所有应用立刻用上新版本，无需重新部署。标签还能按比例分流做 A/B 测试。',
    },
    faqs: [
      {
        q: '提示词怎么做版本管理？',
        a: '每次保存都是一个新版本。把 production 这样的标签指向某个版本，要回滚时把标签移回去即可。',
      },
      {
        q: '工具包里有什么？',
        a: '技能、提示词、规则和 MCP 服务器，每项都有版本、标签和 tag。',
      },
      { q: '智能体怎么获取？', a: '通过 MCP，使用项目权限。' },
      { q: '应用能获取提示词吗？', a: '能，按名称和标签获取，连同模型设置一起。' },
      {
        q: '能从 GitHub 导入技能吗？',
        a: '能。通过 GitHub 应用选择仓库、分支和文件。',
      },
    ],
  },
  'data-sources': {
    name: '数据源',
    title: '数据源：AI 成本数据，零副本',
    summary:
      '看清 AI 成本和质量最省钱的方式：OpenLIT 直接读取 ClickHouse、Grafana Tempo、Prometheus 和 Loki 中的数据，不复制，不多付一分存储费。',
    line: '数据在哪就在哪读 AI 成本和质量。不复制，不多付存储费。',
    hero: { line: '数据原地不动，', pixel: '零副本' },
    sub: 'OpenLIT 直接读取 ClickHouse、Tempo、Prometheus 和 Loki 中的数据，不复制，不搬迁。',
    play: '看管道把每个存储接到 OpenLIT，再来玩“接管道”小游戏。',
    shot: {
      title: '接入一个存储',
      alt: 'OpenLIT 数据源页面，显示 ClickHouse、Loki、Tempo、Prometheus 和 Phoenix 连接',
    },
    ways: [
      {
        title: '接入存储',
        body: '填一个地址和密钥，即可添加 ClickHouse、Tempo、Prometheus 或 Loki。',
      },
      {
        title: '原地查询',
        body: '每个问题都以 SQL、PromQL、TraceQL 或 LogQL 直接在存储上执行。',
      },
      {
        title: '所有功能都能用',
        body: '成本、ROI、仪表盘和告警，在所有能作答的存储上都能用。',
      },
    ],
    stats: [
      { value: '7', tag: '存储', label: '从 ClickHouse 到 PostHog' },
      { value: '0', tag: '副本', label: '不复制你的任何数据' },
      { value: '4', tag: '查询语言', label: 'SQL、PromQL、TraceQL 和 LogQL' },
    ],
    capabilities: [
      {
        title: 'ClickHouse',
        body: '用 SQL 查询 trace、指标和日志，OpenLIT 自带的存储也是它。',
      },
      { title: 'Tempo 和 Loki', body: '用 TraceQL 查 trace，用 LogQL 查日志，原地查询。' },
      {
        title: 'Prometheus',
        body: '来自 Prometheus、Mimir、Thanos 和 VictoriaMetrics 的指标。',
      },
      {
        title: 'Cloud 版更多',
        body: 'Cloud 和企业版额外支持 SigNoz、GreptimeDB 和 PostHog。',
      },
    ],
    library: {
      title: '每个存储，存的是什么',
      groups: [
        { name: 'ClickHouse', items: ['Trace', '指标', '日志', 'SQL'] },
        { name: 'Grafana Tempo', items: ['Trace', 'TraceQL'] },
        { name: 'Prometheus', items: ['指标', 'PromQL', 'Mimir', 'Thanos', 'VictoriaMetrics'] },
        { name: 'Loki', items: ['日志', 'LogQL'] },
        {
          name: 'Cloud 和企业版',
          items: ['SigNoz：trace、指标、日志', 'GreptimeDB：trace、指标、日志', 'PostHog：AI 事件'],
        },
        {
          name: '默认就安全',
          items: ['只读访问', '每次查询都限定范围', '每个存储独立的查询队列', '短时答案缓存'],
        },
      ],
    },
    faqs: [
      {
        q: '能用现有的 ClickHouse 或 Prometheus 做 AI 可观测吗？',
        a: '能。填上地址和只读密钥接入，OpenLIT 就直接在原地查询。成本、ROI、仪表盘和告警都能在上面用。',
      },
      {
        q: 'OpenLIT 会把我的存储压垮吗？',
        a: '不会。它自己排队查询，默认对一个存储最多同时跑 8 个查询，存储繁忙时自动降速，并对答案做短时缓存。',
      },
      { q: 'OpenLIT 会复制我的数据吗？', a: '不会。它直接在你的存储上查询。' },
      {
        q: '如果我没有自己的存储呢？',
        a: 'OpenLIT 会用自带的 ClickHouse 替你保存数据。',
      },
      {
        q: '支持哪些存储？',
        a: 'ClickHouse、Grafana Tempo、Prometheus（含 Mimir、Thanos 和 VictoriaMetrics）和 Loki；Cloud 和企业版另支持 SigNoz、GreptimeDB 和 PostHog。',
      },
      {
        q: '如果某个存储回答不了某个问题呢？',
        a: 'OpenLIT 会直接告诉你，绝不会悄悄改去查另一个存储。',
      },
    ],
  },
}

export const FEATURES_INDEX: typeof En_FEATURES_INDEX = {
  title: '功能：AI 成本、ROI 与质量，一处看清',
  description:
    'OpenLIT 的全部功能：一个接入所有模型的网关、每个智能体的成本与 ROI、按金额排序的节省建议、告警、仪表盘、评估和实验。',
  hero: { line: '看清 AI 花了多少。', pixel: '然后省下来' },
  sub: '十三个工具：为每次 AI 调用定价，算清它带来的价值，找出该砍掉的开销。',
  groups: {
    main: '从这里开始',
    monitor: '监控',
    evaluate: '评估',
    develop: '开发',
  },
}
