import type { Locale } from 'lib/i18n/config'
import { COMPETITORS_ZH } from './comparisons.zh'

export interface ComparisonFeature {
  category: string
  features: {
    name: string
    openlit: boolean | string
    competitor: boolean | string
  }[]
}

export interface Competitor {
  slug: string
  name: string
  tagline: string
  description: string
  heroHeadline: string
  heroSubheadline: string
  openSourceUrl?: string
  features: ComparisonFeature[]
  summary: {
    chooseOpenlit: string[]
    chooseCompetitor: string[]
  }
}

/** Rows several comparisons share. */
const STORES = 'Works with your existing stores (ClickHouse, Tempo, Prometheus, Loki)'
const SDK_60 = 'SDK auto-instrumentation for 60+ LLMs, frameworks and vector DBs'
const GATEWAY = 'Gateway with budgets, caching and fallbacks'

const competitors: Competitor[] = [
  {
    slug: 'openlit-vs-langfuse',
    name: 'Langfuse',
    tagline: 'OpenLIT vs Langfuse',
    description:
      'OpenLIT vs Langfuse: both self-host free. OpenLIT adds cost and ROI per agent, a gateway, guardrails and experiments. Compare features and when to pick each.',
    heroHeadline: 'OpenLIT vs Langfuse: a Langfuse alternative that shows ROI per agent',
    heroSubheadline:
      'Both trace LLM apps, run evals and self-host for free. Langfuse centres on tracing, prompts and annotation. OpenLIT prices every agent run, ties it to the outcome it delivered and shows ROI per agent, with a gateway, evals, experiments and datasets built in. Here is a detailed comparison.',
    openSourceUrl: 'https://github.com/langfuse/langfuse',
    features: [
      {
        category: 'Cost and ROI',
        features: [
          { name: 'Cost per request', openlit: true, competitor: true },
          { name: 'Cost per agent run', openlit: true, competitor: 'Per trace' },
          { name: 'ROI per agent (cost against outcome value)', openlit: true, competitor: false },
          {
            name: 'Savings ranked by money saved',
            openlit: 'Cloud and Enterprise',
            competitor: false,
          },
          { name: 'Custom model pricing', openlit: true, competitor: false },
        ],
      },
      {
        category: 'Deployment',
        features: [
          { name: 'License', openlit: 'Apache 2.0', competitor: 'MIT (core) + EE (enterprise)' },
          { name: 'Self-hostable', openlit: true, competitor: true },
          { name: 'Managed cloud', openlit: 'Waitlist', competitor: true },
          { name: STORES, openlit: true, competitor: false },
        ],
      },
      {
        category: 'Tracing',
        features: [
          { name: 'Token usage tracking', openlit: true, competitor: true },
          { name: 'Latency / p95 metrics', openlit: true, competitor: true },
          { name: 'Prompt & response logging', openlit: true, competitor: true },
          { name: 'Streaming support', openlit: true, competitor: true },
          {
            name: SDK_60,
            openlit: true,
            competitor: 'Relies on third-party SDKs or manual instrumentation',
          },
        ],
      },
      {
        category: 'Gateway',
        features: [
          { name: GATEWAY, openlit: true, competitor: false },
          { name: 'Guardrails', openlit: 'In the Gateway', competitor: false },
        ],
      },
      {
        category: 'Quality',
        features: [
          { name: 'Prompt management (versioning)', openlit: true, competitor: true },
          { name: 'Evaluations', openlit: '42 presets', competitor: true },
          { name: 'Experiments and datasets', openlit: true, competitor: true },
        ],
      },
      {
        category: 'Teams',
        features: [
          { name: 'Organisation management', openlit: true, competitor: true },
          { name: 'Grafana dashboard import', openlit: true, competitor: false },
        ],
      },
    ],
    summary: {
      chooseOpenlit: [
        'You need the cost of each agent run and the ROI of each agent, not only cost per trace',
        'You want to read telemetry where it already lives in ClickHouse, Tempo, Prometheus or Loki',
        'You want a gateway with budgets, caching, fallbacks and guardrails next to your traces',
        'You want evals, experiments and datasets in the free self-hosted edition',
      ],
      chooseCompetitor: [
        'You want a managed cloud you can sign up for today (OpenLIT Cloud is on a waitlist)',
        'Your primary workflow centres on human annotation, labelling, and feedback loops',
      ],
    },
  },
  {
    slug: 'openlit-vs-helicone',
    name: 'Helicone',
    tagline: 'OpenLIT vs Helicone',
    description:
      'OpenLIT vs Helicone: a Helicone alternative with cost and ROI per agent, evals and experiments. SDK-based, free to self-host, no proxy needed. Which to pick.',
    heroHeadline: 'OpenLIT vs Helicone: a Helicone alternative that prices every agent run',
    heroSubheadline:
      'Helicone is a gateway that logs requests as they pass through it. OpenLIT prices every call and agent run from its SDK, its own gateway or the stores you already run, and ties each run to its outcome to show ROI per agent. Here is a detailed comparison.',
    openSourceUrl: 'https://github.com/Helicone/helicone',
    features: [
      {
        category: 'Deployment',
        features: [
          { name: 'License', openlit: 'Apache 2.0', competitor: 'Apache 2.0' },
          { name: 'Self-hostable', openlit: true, competitor: true },
          { name: 'Works without a proxy', openlit: true, competitor: false },
          { name: 'SDK-based instrumentation', openlit: true, competitor: false },
          { name: STORES, openlit: true, competitor: false },
        ],
      },
      {
        category: 'Cost and ROI',
        features: [
          { name: 'Cost per request', openlit: true, competitor: true },
          { name: 'Cost per agent run', openlit: true, competitor: 'Per request or session' },
          { name: 'ROI per agent (cost against outcome value)', openlit: true, competitor: false },
          {
            name: 'Savings ranked by money saved',
            openlit: 'Cloud and Enterprise',
            competitor: false,
          },
          { name: 'Custom model pricing', openlit: true, competitor: false },
        ],
      },
      {
        category: 'Tracing',
        features: [
          { name: 'Token usage tracking', openlit: true, competitor: true },
          { name: 'Latency / p95 metrics', openlit: true, competitor: true },
          { name: 'Prompt & response logging', openlit: true, competitor: true },
          {
            name: SDK_60,
            openlit: true,
            competitor: 'OpenAI-compatible endpoints only',
          },
        ],
      },
      {
        category: 'Gateway',
        features: [
          { name: 'OpenAI- and Anthropic-compatible gateway', openlit: true, competitor: true },
          { name: 'Request caching', openlit: true, competitor: true },
          { name: 'Rate limiting & key management', openlit: true, competitor: true },
        ],
      },
      {
        category: 'Quality',
        features: [
          { name: 'Prompt management (versioning)', openlit: true, competitor: true },
          { name: 'Evaluations', openlit: '42 presets', competitor: 'Basic' },
        ],
      },
      {
        category: 'Teams',
        features: [
          { name: 'Organisation management', openlit: true, competitor: true },
          { name: 'Grafana dashboard import', openlit: true, competitor: false },
        ],
      },
    ],
    summary: {
      chooseOpenlit: [
        'You need cost per agent run and ROI per agent, not only cost per request',
        'You want to measure calls without routing every one through a proxy',
        'You use APIs that are not OpenAI-compatible (Anthropic native SDK, Bedrock, Vertex AI, etc.)',
        'You want evals, experiments and datasets next to your cost data',
        'You want to read telemetry already stored in ClickHouse, Tempo, Prometheus or Loki',
      ],
      chooseCompetitor: [
        'You only need a gateway that logs requests, set up by changing the provider base URL',
        'Your team already routes its traffic through Helicone',
        'You want a hosted gateway rather than running one yourself',
      ],
    },
  },
  {
    slug: 'openlit-vs-langsmith',
    name: 'LangSmith',
    tagline: 'OpenLIT vs LangSmith',
    description:
      'OpenLIT vs LangSmith: a self-hosted, Apache 2.0 LangSmith alternative. Compare tracing, cost and ROI per agent, evals, prompt management, pricing and lock-in.',
    heroHeadline: 'OpenLIT vs LangSmith: a self-hosted LangSmith alternative with ROI per agent',
    heroSubheadline:
      "LangSmith is LangChain's proprietary tracing and evaluation platform. OpenLIT works with any framework or provider, self-hosts for free under Apache 2.0, and shows what each agent run costs and what it returns. Here is a detailed comparison.",
    features: [
      {
        category: 'Deployment',
        features: [
          { name: 'License', openlit: 'Apache 2.0', competitor: 'Proprietary' },
          { name: 'Self-hostable', openlit: true, competitor: 'Enterprise plan only' },
          {
            name: 'Framework-agnostic',
            openlit: true,
            competitor: 'LangChain native; others via SDK',
          },
          { name: STORES, openlit: true, competitor: false },
        ],
      },
      {
        category: 'Cost and ROI',
        features: [
          { name: 'Cost per request', openlit: true, competitor: true },
          { name: 'Cost per agent run', openlit: true, competitor: 'Per trace' },
          { name: 'ROI per agent (cost against outcome value)', openlit: true, competitor: false },
          {
            name: 'Savings ranked by money saved',
            openlit: 'Cloud and Enterprise',
            competitor: false,
          },
          { name: 'Custom model pricing', openlit: true, competitor: false },
        ],
      },
      {
        category: 'Tracing',
        features: [
          { name: 'Token usage tracking', openlit: true, competitor: true },
          { name: 'Latency / p95 metrics', openlit: true, competitor: true },
          { name: 'Prompt & response logging', openlit: true, competitor: true },
          {
            name: SDK_60,
            openlit: true,
            competitor: 'Primarily via LangChain wrappers',
          },
        ],
      },
      {
        category: 'Quality',
        features: [
          { name: 'Prompt management (versioning)', openlit: true, competitor: true },
          { name: 'Evaluations', openlit: '42 presets', competitor: true },
          { name: 'Prompt playground', openlit: 'Up to 4 models side by side', competitor: true },
          { name: 'Dataset management for evals', openlit: true, competitor: true },
          { name: GATEWAY, openlit: true, competitor: false },
        ],
      },
      {
        category: 'Pricing',
        features: [
          {
            name: 'Free tier',
            openlit: 'Unlimited traces (self-hosted)',
            competitor: '5,000 traces/month',
          },
          { name: 'No credit card to start', openlit: true, competitor: false },
          { name: 'Self-hosted free tier', openlit: true, competitor: false },
          { name: 'Data ownership', openlit: 'Full (self-hosted)', competitor: 'LangChain cloud' },
        ],
      },
    ],
    summary: {
      chooseOpenlit: [
        'You are not on LangChain and want tracing that works with any framework or provider',
        'You need to self-host for data privacy, compliance, or cost control without an Enterprise plan',
        'You need cost per agent run and ROI per agent to show finance what your AI returns',
        'You want unlimited traces on self-hosted infrastructure at zero licensing cost',
        'You want to read telemetry already stored in ClickHouse, Tempo, Prometheus or Loki',
      ],
      chooseCompetitor: [
        'Your agents are built on LangChain or LangGraph and you want tracing the framework sets up for you',
        "You want LangSmith's prompt playground and datasets for your LangChain apps",
        'You want a managed cloud service rather than running the platform yourself',
      ],
    },
  },
  {
    slug: 'openlit-vs-datadog',
    name: 'Datadog LLM Observability',
    tagline: 'OpenLIT vs Datadog LLM Observability',
    description:
      'OpenLIT vs Datadog LLM Observability: price every agent run, see ROI per agent, add evals and guardrails. Free to self-host under Apache 2.0. Which to pick.',
    heroHeadline: 'OpenLIT vs Datadog: a Datadog LLM Observability alternative with ROI per agent',
    heroSubheadline:
      'Datadog is a general observability platform; its LLM monitoring is a paid add-on that needs Datadog in place. OpenLIT is built for AI cost and ROI: it prices every agent run, shows ROI per agent and self-hosts for free. Here is a detailed comparison.',
    features: [
      {
        category: 'Deployment',
        features: [
          { name: 'License', openlit: 'Apache 2.0', competitor: 'Proprietary' },
          { name: 'Self-hostable', openlit: true, competitor: false },
          { name: 'Purpose-built for AI cost and ROI', openlit: true, competitor: false },
          { name: 'Free self-hosted tier', openlit: true, competitor: false },
          { name: STORES, openlit: true, competitor: false },
        ],
      },
      {
        category: 'Cost and ROI',
        features: [
          { name: 'Cost per request', openlit: true, competitor: true },
          { name: 'Cost per agent run', openlit: true, competitor: 'Per trace' },
          { name: 'ROI per agent (cost against outcome value)', openlit: true, competitor: false },
          {
            name: 'Savings ranked by money saved',
            openlit: 'Cloud and Enterprise',
            competitor: false,
          },
          { name: 'Custom model pricing', openlit: true, competitor: false },
        ],
      },
      {
        category: 'Tracing',
        features: [
          { name: 'Token usage tracking', openlit: true, competitor: true },
          { name: 'Latency / p95 metrics', openlit: true, competitor: true },
          { name: 'Prompt & response logging', openlit: true, competitor: true },
          {
            name: SDK_60,
            openlit: true,
            competitor: 'Limited LLM providers supported natively',
          },
        ],
      },
      {
        category: 'Quality and control',
        features: [
          { name: 'Prompt management (versioning)', openlit: true, competitor: false },
          { name: 'Evaluations', openlit: '42 presets', competitor: 'Basic (LLM-as-judge)' },
          { name: GATEWAY, openlit: true, competitor: false },
          {
            name: 'Out-of-box AI cost dashboards',
            openlit: true,
            competitor: 'Requires setup / add-on',
          },
          {
            name: 'Unified infra + APM + LLM observability',
            openlit: false,
            competitor: true,
          },
        ],
      },
      {
        category: 'Pricing',
        features: [
          { name: 'Free self-hosted', openlit: true, competitor: false },
          { name: 'No per-host agent fees', openlit: true, competitor: false },
          { name: 'No usage-based billing (self-hosted)', openlit: true, competitor: false },
          {
            name: 'LLM Observability cost',
            openlit: '$0 (self-hosted)',
            competitor: 'Usage-based paid add-on on top of Datadog subscription',
          },
        ],
      },
    ],
    summary: {
      chooseOpenlit: [
        'You want AI cost and ROI per agent without paying for a general APM platform',
        'You need to self-host for data privacy, compliance, or to avoid per-host and usage fees',
        'You want prompts, evals, experiments and a gateway in the same product as your cost data',
        'You want an Apache 2.0 platform you can run and keep without a vendor contract',
        'You want to read telemetry already stored in ClickHouse, Tempo, Prometheus or Loki',
      ],
      chooseCompetitor: [
        'You already pay for Datadog and want LLM traces in the same account as your APM, logs and infrastructure',
        'You need a hosted vendor with SOC 2 and HIPAA coverage and a support contract',
        'You want unified alerting across LLM, APM, infrastructure, and logs in one existing platform',
      ],
    },
  },
  {
    slug: 'openlit-vs-arize-phoenix',
    name: 'Arize Phoenix',
    tagline: 'OpenLIT vs Arize Phoenix',
    description:
      'OpenLIT vs Arize Phoenix: an Apache 2.0 Phoenix alternative with self-hosted traces, cost and ROI per agent, evals, prompts, guardrails and a gateway.',
    heroHeadline: 'OpenLIT vs Arize Phoenix: a Phoenix alternative with cost and ROI per agent',
    heroSubheadline:
      'Both trace LLM apps, run evals and self-host. OpenLIT is Apache 2.0, prices every agent run, shows ROI per agent, and adds a gateway, experiments and datasets. Phoenix centres on OpenInference tracing and eval workflows under Elastic License 2.0. Here is a detailed comparison.',
    openSourceUrl: 'https://github.com/Arize-ai/phoenix',
    features: [
      {
        category: 'Deployment',
        features: [
          { name: 'License', openlit: 'Apache 2.0', competitor: 'Elastic License 2.0' },
          { name: 'Self-hostable', openlit: true, competitor: true },
          { name: 'Managed cloud', openlit: 'Waitlist', competitor: true },
          { name: STORES, openlit: true, competitor: false },
        ],
      },
      {
        category: 'Cost and ROI',
        features: [
          { name: 'Cost per request', openlit: true, competitor: true },
          { name: 'Cost per agent run', openlit: true, competitor: 'Per trace' },
          { name: 'ROI per agent (cost against outcome value)', openlit: true, competitor: false },
          {
            name: 'Savings ranked by money saved',
            openlit: 'Cloud and Enterprise',
            competitor: false,
          },
        ],
      },
      {
        category: 'Tracing',
        features: [
          { name: 'Token usage tracking', openlit: true, competitor: true },
          { name: 'Latency / p95 metrics', openlit: true, competitor: true },
          { name: 'Prompt & response logging', openlit: true, competitor: true },
          {
            name: 'Broad LLM / framework auto-instrumentation',
            openlit: true,
            competitor: true,
          },
          { name: 'Agent graph and conversation view', openlit: true, competitor: 'Via traces' },
        ],
      },
      {
        category: 'Quality',
        features: [
          {
            name: 'Prompt management (versioning)',
            openlit: true,
            competitor: 'Eval / playground oriented',
          },
          { name: 'Evaluations (LLM-as-a-judge)', openlit: true, competitor: true },
          { name: 'Experiments and datasets', openlit: true, competitor: true },
          { name: GATEWAY, openlit: true, competitor: false },
        ],
      },
    ],
    summary: {
      chooseOpenlit: [
        'You need Apache 2.0 rather than Elastic License 2.0 for compliance or redistribution',
        'You need cost per agent run and ROI per agent, not only traces and eval scores',
        'You want a gateway with budgets, caching and guardrails in the same product',
        'You want to read telemetry already stored in ClickHouse, Tempo, Prometheus or Loki',
      ],
      chooseCompetitor: [
        'Elastic License 2.0 works for your legal team and you want Phoenix’s tracing and eval tools',
        'Your workflows centre on OpenInference and Phoenix notebooks / eval experiments',
        'You already use Arize for ML model monitoring',
      ],
    },
  },
  {
    slug: 'openlit-vs-comet-opik',
    name: 'Comet Opik',
    tagline: 'OpenLIT vs Comet Opik',
    description:
      'OpenLIT vs Comet Opik: two Apache 2.0 agent platforms compared. OpenLIT adds cost and ROI per agent, with budgets, caching and guardrails in its gateway.',
    heroHeadline: 'OpenLIT vs Comet Opik: an Opik alternative with cost and ROI per agent',
    heroSubheadline:
      'Opik is an Apache 2.0 project for LLM tracing and evaluation from Comet, the ML experiment tracking company. OpenLIT is also Apache 2.0 and self-hostable, and centres on cost per agent run and ROI per agent, with a gateway that enforces budgets, caching and guardrails. Here is a detailed comparison.',
    openSourceUrl: 'https://github.com/comet-ml/opik',
    features: [
      {
        category: 'Deployment',
        features: [
          { name: 'License', openlit: 'Apache 2.0', competitor: 'Apache 2.0' },
          { name: 'Self-hostable', openlit: true, competitor: true },
          { name: 'Managed cloud', openlit: 'Waitlist', competitor: true },
          { name: STORES, openlit: true, competitor: false },
        ],
      },
      {
        category: 'Cost and ROI',
        features: [
          { name: 'Cost per request', openlit: true, competitor: true },
          { name: 'Cost per agent run', openlit: true, competitor: 'Per trace' },
          { name: 'ROI per agent (cost against outcome value)', openlit: true, competitor: false },
          {
            name: 'Savings ranked by money saved',
            openlit: 'Cloud and Enterprise',
            competitor: false,
          },
        ],
      },
      {
        category: 'Tracing',
        features: [
          { name: 'Token usage tracking', openlit: true, competitor: true },
          { name: 'Latency / p95 metrics', openlit: true, competitor: true },
          { name: 'Prompt & response logging', openlit: true, competitor: true },
          {
            name: 'Broad LLM / framework auto-instrumentation',
            openlit: true,
            competitor: true,
          },
          {
            name: 'Agent graph and conversation view',
            openlit: true,
            competitor: 'Via traces / experiments',
          },
        ],
      },
      {
        category: 'Quality',
        features: [
          { name: 'Prompt management (versioning)', openlit: true, competitor: true },
          { name: 'Evaluations (LLM-as-a-judge)', openlit: true, competitor: true },
          { name: 'Experiments and datasets', openlit: true, competitor: true },
        ],
      },
      {
        category: 'Teams',
        features: [{ name: 'Grafana dashboard import', openlit: true, competitor: false }],
      },
    ],
    summary: {
      chooseOpenlit: [
        'You need cost per agent run and ROI per agent next to your traces and evals',
        'You want a gateway with budgets, caching, fallbacks and guardrails in the same product',
        'You want to read telemetry already stored in ClickHouse, Tempo, Prometheus or Loki',
        'You want your Grafana dashboards next to your AI cost data',
      ],
      chooseCompetitor: [
        'You already use Comet ML for experiment tracking and want Opik’s evals in the same account',
        'Your main need is tracing and evaluation, without cost and ROI reporting',
      ],
    },
  },
  {
    slug: 'openlit-vs-braintrust',
    name: 'Braintrust',
    tagline: 'OpenLIT vs Braintrust',
    description:
      'OpenLIT vs Braintrust: a Braintrust alternative for agent evals, experiments and cost tracking, with ROI per agent. Apache 2.0 and free to self-host.',
    heroHeadline: 'OpenLIT vs Braintrust: a self-hosted Braintrust alternative with ROI per agent',
    heroSubheadline:
      'Braintrust is a managed product for prompts, datasets and evaluation experiments. OpenLIT is an Apache 2.0 platform you self-host for free, with evals, experiments, datasets and prompts next to the cost of every agent run and the ROI of each agent. Here is a detailed comparison.',
    features: [
      {
        category: 'Deployment',
        features: [
          { name: 'License', openlit: 'Apache 2.0', competitor: 'Commercial / cloud-first' },
          { name: 'Self-hostable', openlit: true, competitor: 'Limited / commercial' },
          { name: 'Free self-hosted tier', openlit: true, competitor: false },
          { name: STORES, openlit: true, competitor: false },
        ],
      },
      {
        category: 'Cost and ROI',
        features: [
          { name: 'Cost per request', openlit: true, competitor: true },
          { name: 'Cost per agent run', openlit: true, competitor: 'Per trace' },
          { name: 'ROI per agent (cost against outcome value)', openlit: true, competitor: false },
          {
            name: 'Savings ranked by money saved',
            openlit: 'Cloud and Enterprise',
            competitor: false,
          },
        ],
      },
      {
        category: 'Tracing',
        features: [
          { name: 'Token usage tracking', openlit: true, competitor: true },
          { name: 'Latency / p95 metrics', openlit: true, competitor: true },
          { name: 'Prompt & response logging', openlit: true, competitor: true },
          {
            name: 'Broad LLM / framework auto-instrumentation',
            openlit: true,
            competitor: 'Via SDK / integrations',
          },
        ],
      },
      {
        category: 'Quality',
        features: [
          { name: 'Prompt management (versioning)', openlit: true, competitor: true },
          { name: 'Evaluations (LLM-as-a-judge)', openlit: true, competitor: true },
          { name: 'Datasets and experiments', openlit: true, competitor: true },
        ],
      },
      {
        category: 'Pricing & data',
        features: [
          {
            name: 'Free self-hosted',
            openlit: true,
            competitor: false,
          },
          {
            name: 'Data residency on your infra',
            openlit: 'Full (self-hosted)',
            competitor: 'Cloud by default',
          },
        ],
      },
    ],
    summary: {
      chooseOpenlit: [
        'You need an Apache 2.0, self-hosted stack for compliance or cost control',
        'You want evals and experiments next to the cost of each agent run and the ROI of each agent',
        'You want a gateway with budgets, caching and guardrails in the same product',
        'You want unlimited self-hosted usage without per-trace SaaS pricing',
      ],
      chooseCompetitor: [
        'You want a managed cloud product for eval experiments and datasets',
        'Self-hosting and a permissive license are not requirements',
      ],
    },
  },
  {
    slug: 'openlit-vs-openllmetry',
    name: 'OpenLLMetry',
    tagline: 'OpenLIT vs OpenLLMetry',
    description:
      'OpenLIT vs OpenLLMetry: OpenLLMetry is an instrumentation library; OpenLIT is a self-hosted platform with cost and ROI per agent, tracing, evals and guardrails.',
    heroHeadline: 'OpenLIT vs OpenLLMetry: a full platform, not only an instrumentation library',
    heroSubheadline:
      'OpenLLMetry (by Traceloop) is an instrumentation library that sends LLM traces to a backend you run. OpenLIT is a full self-hosted platform: it prices every agent run, shows ROI per agent, and includes a UI, evals, experiments, prompts and a gateway. It also takes the traces OpenLLMetry sends. Here is a detailed comparison.',
    openSourceUrl: 'https://github.com/Traceloop/openllmetry',
    features: [
      {
        category: 'What it is',
        features: [
          {
            name: 'Category',
            openlit: 'AI cost and ROI platform + SDK',
            competitor: 'Instrumentation library',
          },
          { name: 'License', openlit: 'Apache 2.0', competitor: 'Apache 2.0 (SDK)' },
          {
            name: 'Self-hosted product UI',
            openlit: true,
            competitor: false,
          },
          {
            name: 'Requires a separate backend',
            openlit: 'Optional (ships its own store)',
            competitor: true,
          },
        ],
      },
      {
        category: 'Tracing',
        features: [
          { name: 'Auto-instrument LLM calls', openlit: true, competitor: true },
          { name: 'Token / cost attributes on spans', openlit: true, competitor: true },
          { name: 'Built-in traces UI', openlit: true, competitor: false },
          { name: 'Built-in dashboards', openlit: true, competitor: false },
        ],
      },
      {
        category: 'Platform features',
        features: [
          { name: 'Cost per agent run', openlit: true, competitor: false },
          { name: 'ROI per agent (cost against outcome value)', openlit: true, competitor: false },
          { name: 'Evaluations (LLM-as-a-judge)', openlit: true, competitor: false },
          { name: 'Prompt management (versioning)', openlit: true, competitor: false },
          { name: GATEWAY, openlit: true, competitor: false },
        ],
      },
      {
        category: 'Interoperability',
        features: [
          {
            name: 'Can send traces to OpenLIT',
            openlit: 'N/A (is the platform)',
            competitor: true,
          },
          {
            name: STORES,
            openlit: true,
            competitor: 'Sends to your backend',
          },
        ],
      },
    ],
    summary: {
      chooseOpenlit: [
        'You want a self-hosted UI for traces, costs, evals and prompts, not only an SDK',
        'You need cost per agent run and ROI per agent out of the box',
        'You prefer one Apache 2.0 platform that includes instrumentation and the backend',
        'You want to bring traces from OpenLLMetry or other instrumentation into OpenLIT',
      ],
      chooseCompetitor: [
        'You only need an instrumentation library and already have a tracing backend',
        'You are standardising on Traceloop/OpenLLMetry instrumentation across services',
        'You do not need a prompt, eval, or cost product UI',
      ],
    },
  },
]

export default competitors

const sentence = (s: string) => {
  const t = s.trim().replace(/[.…。]+$/, '')
  // "You need …" -> "you need …", but keep acronyms and names ("GPU …", "OpenLIT …").
  return /^[A-Z][a-z]/.test(t) && !/^OpenLIT/.test(t) ? t[0].toLowerCase() + t.slice(1) : t
}
const licenseText = (v: boolean | string) =>
  v === true ? 'permissive license' : v === false ? 'proprietary' : v
const licenseTextZh = (v: boolean | string) =>
  v === true ? '宽松许可证' : v === false ? '商业闭源' : v

/** A competitor with its words in a language (slug, links and facts stay). */
export function competitorIn(slug: string, locale: Locale = 'en'): Competitor | undefined {
  const c = getCompetitor(slug)
  if (!c || locale === 'en') return c
  const zh = COMPETITORS_ZH[slug]
  return zh ? { ...c, ...zh } : c
}

export function competitorsIn(locale: Locale): Competitor[] {
  return competitors.map((c) => competitorIn(c.slug, locale) as Competitor)
}

/**
 * Questions people ask an AI assistant about OpenLIT vs a competitor, answered only from the comparison data
 * above. Shown on the page, in its Markdown, and as FAQPage JSON-LD.
 */
export function compareFaq(
  competitor: Competitor,
  locale: Locale = 'en'
): { question: string; answer: string }[] {
  // The license row is found by its English name, then read in this language.
  const en = getCompetitor(competitor.slug) ?? competitor
  const at = en.features
    .flatMap((c) => c.features)
    .findIndex((f) => f.name.toLowerCase() === 'license')
  const license = at < 0 ? undefined : competitor.features.flatMap((c) => c.features)[at]
  if (locale === 'zh') {
    const name = competitor.name
    const intro = competitor.heroSubheadline.replace(/\s*以下是详细对比。?$/, '').trim()
    const faq = [
      { question: `OpenLIT 和 ${name} 有什么区别？`, answer: intro },
      {
        question: `什么情况下该选 OpenLIT，而不是 ${name}？`,
        answer: `以下情况适合选 OpenLIT：${competitor.summary.chooseOpenlit.map(sentence).join('；')}。`,
      },
      {
        question: `什么情况下该选 ${name}，而不是 OpenLIT？`,
        answer: `以下情况适合选 ${name}：${competitor.summary.chooseCompetitor.map(sentence).join('；')}。`,
      },
    ]
    if (license) {
      faq.push({
        question: `${name} 采用什么许可证？`,
        answer: `${name}：${licenseTextZh(license.competitor)}。${en.openSourceUrl ? `源码：${en.openSourceUrl}。` : ''}OpenLIT：${licenseTextZh(license.openlit)}，可免费自托管。源码：https://github.com/openlit/openlit。`,
      })
    }
    return faq
  }
  const intro = competitor.heroSubheadline
    .replace(/\s*Here is a detailed comparison\.?$/, '')
    .trim()
  const faq = [
    {
      question: `What is the difference between OpenLIT and ${competitor.name}?`,
      answer: intro,
    },
    {
      question: `When should I choose OpenLIT over ${competitor.name}?`,
      answer: `Choose OpenLIT when: ${competitor.summary.chooseOpenlit.map(sentence).join('; ')}.`,
    },
    {
      question: `When should I choose ${competitor.name} over OpenLIT?`,
      answer: `Choose ${competitor.name} when: ${competitor.summary.chooseCompetitor.map(sentence).join('; ')}.`,
    },
  ]
  if (license) {
    faq.push({
      question: `What license does ${competitor.name} use?`,
      answer: `${competitor.name}: ${licenseText(license.competitor)}.${competitor.openSourceUrl ? ` Source: ${competitor.openSourceUrl}.` : ''} OpenLIT: ${licenseText(license.openlit)}, free to self-host. Source: https://github.com/openlit/openlit.`,
    })
  }
  return faq
}

function getCompetitor(slug: string): Competitor | undefined {
  return competitors.find((c) => c.slug === slug)
}
