/**
 * The words of /pricing: the hero, the Cloud and Self-hosted plans, the
 * comparison table, the FAQ and SEO. Chinese: data/pricing.zh.ts (same shapes).
 *
 * What's in which edition follows openlit-platform: plugins/<id> ship in the
 * free self-hosted edition; plugins/cloud/<id> and each plugin's cloud/
 * overlay are commercial (Cloud, and Enterprise: self-hosted with a license,
 * docs/RULES.md rule 7). Cloud Free, Pro and Max differ in features and
 * limits as openlit-platform's docs/research/pricing.md sets them.
 */

/** A cell of the comparison table: included, not included, or a few words. */
export type Cell = boolean | string

/** The table's columns, in order. */
export const PLAN_COLUMNS = ['self', 'free', 'pro', 'max', 'enterprise'] as const
export type PlanColumn = (typeof PLAN_COLUMNS)[number]

/** Where a plan's button goes. */
export type PlanLink = 'waitlist' | 'contact' | 'github' | 'docs'

export type Plan = {
  id: 'free' | 'pro' | 'max' | 'enterprise' | 'self' | 'self-enterprise'
  name: string
  /** A short pixel tag on the card: its level. */
  tag: string
  /** One line under the name. */
  line: string
  /** A number is a price in dollars (formatted per language); a string is said as is. */
  price: number | string
  /** After a number price, small: "/mo". */
  per?: string
  priceNote?: string
  cta: { label: string; to: PlanLink }
  second?: { label: string; to: PlanLink }
  /** The line before the list: "Everything in Free, plus:". */
  intro: string
  points: string[]
  recommended?: boolean
}

type CompareRow = {
  name: string
  /** The feature page it links to (data/features.ts slug). */
  feature?: string
  /** One cell per column of PLAN_COLUMNS. */
  cells: [Cell, Cell, Cell, Cell, Cell]
}

export type CompareGroup = { group: string; rows: CompareRow[] }

export type PricingFaqItem = { q: string; a: string }

/** The plans' words in the page's JSON-LD (Offers, catalog and Services). */
export const PRICING_SCHEMA = {
  categories: {
    self: 'Self-hosted software',
    selfEnterprise: 'Licensed self-hosted software',
    cloud: 'Hosted software',
  },
  catalog: 'OpenLIT pricing',
  freeOffer:
    'The free self-hosted edition of OpenLIT, the AI cost and ROI platform, on your own servers.',
  selfService: {
    name: 'OpenLIT Self-hosted',
    type: 'Self-hosted AI cost and ROI platform',
    description: 'Run OpenLIT free on your own servers, or license Enterprise for them.',
  },
  cloudService: {
    name: 'OpenLIT Cloud',
    type: 'Hosted AI cost and ROI platform',
    description: 'OpenLIT hosted by OpenLIT: Free, Pro at $49 a month, Max at $199 a month, and Enterprise. Coming soon.',
  },
}

export const PRICING_SEO: { title: string; description: string; keywords: string[] } = {
  title: 'Pricing: Free Self-Hosted, Cloud and Enterprise',
  description:
    'Run OpenLIT free on your own servers, or join the OpenLIT Cloud waitlist: Free at $0, Pro at $49 a month, Max at $199 a month, and Enterprise priced with you.',
  keywords: [
    'OpenLIT pricing',
    'OpenLIT Cloud',
    'OpenLIT Enterprise',
    'AI cost platform pricing',
    'AI ROI platform pricing',
    'self-hosted AI cost monitoring',
    'free self-hosted AI observability',
    'AI gateway pricing',
    'LLM cost tracking pricing',
  ],
}

const T = true
const F = false

export const PRICING = {
  crumbs: { home: 'Home', page: 'Pricing' },
  title: 'Pricing',
  hero: {
    line: 'Start free. Grow when AI pays off.',
    pixel: 'Level up',
    sub: 'Run OpenLIT free on your own servers, or join the waitlist for OpenLIT Cloud: Free, Pro and Max plans, and Enterprise for the whole company.',
    play: 'Climb the plans',
  },
  switch: {
    label: 'How you run OpenLIT',
    cloud: { name: 'Cloud', note: 'We host it' },
    self: { name: 'Self-hosted', note: 'Your servers' },
  },
  plansTitle: 'Pick your plan',
  cloudNote:
    'OpenLIT Cloud is not open yet. Join the waitlist and we’ll tell you the day it opens. Change or cancel your plan anytime; nothing is deleted.',
  selfNote: 'The free self-hosted edition is yours today. Enterprise adds what a company needs.',
  recommended: 'Recommended',
  links: {},
  cloudPlans: [
    {
      id: 'free',
      name: 'Free',
      tag: 'LV 1',
      line: 'Hosted for you, for one engineer to start measuring.',
      price: 0,
      cta: { label: 'Join the waitlist', to: 'waitlist' },
      intro: 'Hosted by OpenLIT, with:',
      points: [
        'Gateway, Explore, Dashboards, Evaluations, Experiments, Datasets and Toolkit',
        'ROI for up to 5 KPIs',
        'AI Assistant (1M tokens a month) and Improvements findings',
        'Tracks up to 50M tokens a month',
        'Data kept 7 days',
        'Community support',
      ],
    },
    {
      id: 'pro',
      name: 'Pro',
      tag: 'LV 2',
      line: 'For teams with agents in production.',
      price: 49,
      per: '/mo',
      cta: { label: 'Join the waitlist', to: 'waitlist' },
      intro: 'Everything in Free, plus:',
      points: [
        '5 seats and 10 projects',
        'Tracks up to 200M tokens a month, then $0.30 per 1M',
        'Data kept 30 days',
        'Autopilot, Topics and unlimited ROI KPIs',
        'Single sign-on (OIDC and SAML)',
        'Slack, Microsoft Teams, alert channels and the GitHub app',
        'Email support',
      ],
      recommended: true,
    },
    {
      id: 'max',
      name: 'Max',
      tag: 'LV 3',
      line: 'For companies running many agents.',
      price: 199,
      per: '/mo',
      cta: { label: 'Join the waitlist', to: 'waitlist' },
      intro: 'Everything in Pro, plus:',
      points: [
        'Unlimited seats and projects',
        'Tracks up to 1B tokens a month, then $0.20 per 1M',
        'Data kept 90 days',
        'SCIM, custom roles and a year of audit log',
        'Org score library, protected baselines and release reviews',
        'Priority support',
      ],
    },
    {
      id: 'enterprise',
      name: 'Enterprise',
      tag: 'BOSS',
      line: 'For the whole company, hosted or on your servers.',
      price: 'Contact us',
      cta: { label: 'Contact sales', to: 'contact' },
      intro: 'Everything in Max, plus:',
      points: [
        'A dedicated deployment, or your own servers with a license key',
        'Seats, data and retention agreed with you',
        'Your own encryption key (KMS) and a HIPAA BAA',
        'Dedicated support with an SLA',
      ],
    },
  ] satisfies Plan[] as Plan[],
  selfPlans: [
    {
      id: 'self',
      name: 'Self-hosted',
      tag: 'HOME',
      line: 'The free self-hosted edition, on your own servers.',
      price: 0,
      priceNote: 'Free on your servers, with no usage limits.',
      cta: { label: 'Deploy from GitHub', to: 'github' },
      second: { label: 'Read the docs', to: 'docs' },
      intro: 'Everything one team needs:',
      points: [
        'Gateway, Explore and Dashboards',
        'Evaluations, Experiments, Datasets and Toolkit',
        'Single sign-on (OIDC and SAML), SCIM, roles and an audit log',
        'Your telemetry stays in your own stores',
        'Community support on GitHub',
      ],
    },
    {
      id: 'self-enterprise',
      name: 'Enterprise',
      tag: 'BOSS',
      line: 'The Cloud features, on your own servers.',
      price: 'Contact us',
      priceNote: 'Licensed per contract.',
      cta: { label: 'Contact sales', to: 'contact' },
      intro: 'Everything in Self-hosted, plus:',
      points: [
        'ROI, with proof from Salesforce, HubSpot, Zendesk, Snowflake and more',
        'AI Assistant on your own AI provider, in Slack and Microsoft Teams',
        'Topics, Improvements, autopilot and Alerts',
        'An org-wide score library, redaction and release reviews',
        'Dedicated support with an SLA',
      ],
    },
  ] satisfies Plan[] as Plan[],
  compare: {
    title: 'Compare plans',
    feature: 'Feature',
    columns: {
      self: 'Self-hosted',
      free: 'Free',
      pro: 'Pro',
      max: 'Max',
      enterprise: 'Enterprise',
    } satisfies Record<PlanColumn, string>,
    yes: 'Included',
    no: 'Not included',
    note: 'Tokens are the input, output and cache-write tokens of your AI calls, counted from your traces in any data source; cached reads don’t count. 50M is about one engineer’s coding agent, three hours a day. Free pauses past its limit after a month’s warning; Pro and Max pay for tokens over theirs, up to a monthly cap you set. Other limits need an upgrade.',
    scroll: 'Scroll for more plans',
  },
  faqTitle: 'Questions',
  questions: 'Questions? Email',
}

export const PRICING_COMPARE: CompareGroup[] = [
  {
    group: 'Cost and value',
    rows: [
      {
        name: 'Gateway: one endpoint, fallbacks, budgets, caching, guardrails',
        feature: 'gateway',
        cells: [T, T, T, T, T],
      },
      { name: 'Semantic cache and automatic routing', cells: [F, F, T, T, T] },
      {
        name: 'ROI per agent: cost, results that held up, value',
        feature: 'roi',
        cells: [F, '5 KPIs', 'Unlimited', 'Unlimited', 'Unlimited'],
      },
      { name: 'ROI across every project', cells: [F, F, T, T, T] },
      {
        name: 'Proof from business systems (Salesforce, HubSpot, Zendesk, warehouses)',
        cells: [F, F, T, T, T],
      },
      {
        name: 'Improvements: savings ranked, tested and verified',
        feature: 'improvements',
        cells: [F, T, T, T, T],
      },
      {
        name: 'Improvements investigations a month',
        cells: [F, '5', '100', 'Unlimited', 'Unlimited'],
      },
      {
        name: 'Topics: what people ask and what each costs',
        feature: 'topics',
        cells: [F, F, T, T, T],
      },
    ],
  },
  {
    group: 'See and explore',
    rows: [
      {
        name: 'Explore: sessions, traces, logs and metrics',
        feature: 'explore',
        cells: [T, T, T, T, T],
      },
      {
        name: 'Dashboards',
        feature: 'dashboards',
        cells: ['Unlimited', '5', 'Unlimited', 'Unlimited', 'Unlimited'],
      },
      {
        name: 'Alerts on cost, errors and quality',
        feature: 'alerts',
        cells: [F, 'Email only', T, T, T],
      },
      {
        name: 'Alerts to Slack, Microsoft Teams, PagerDuty, webhooks and more',
        cells: [F, F, T, T, T],
      },
      {
        name: 'Built-in store, ClickHouse, Prometheus, Loki and Tempo',
        feature: 'data-sources',
        cells: [T, T, T, T, T],
      },
      { name: 'SigNoz, GreptimeDB and PostHog as stores', cells: [F, F, T, T, T] },
    ],
  },
  {
    group: 'Quality',
    rows: [
      {
        name: 'Evaluations: checks, LLM judges, people’s scores',
        feature: 'evaluations',
        cells: [T, T, T, T, T],
      },
      {
        name: 'Live scores on production traffic',
        cells: ['Unlimited', '5', '20', 'Unlimited', 'Unlimited'],
      },
      {
        name: 'Results judged a month',
        cells: ['Unlimited', '10k', '500k', '5M', 'Unlimited'],
      },
      { name: 'Org score library, policies and protected scores', cells: [F, F, F, T, T] },
      {
        name: 'Experiments with CI gates',
        feature: 'experiments',
        cells: [T, T, T, T, T],
      },
      {
        name: 'Experiment runs a month',
        cells: ['Unlimited', '15', '500', 'Unlimited', 'Unlimited'],
      },
      { name: 'Sandboxes for coding-agent experiments (E2B, Vercel)', cells: [F, F, T, T, T] },
      { name: 'Protected baselines', cells: [F, F, F, T, T] },
      {
        name: 'Datasets',
        feature: 'datasets',
        cells: ['Unlimited', '5', '100', 'Unlimited', 'Unlimited'],
      },
      { name: 'Redaction of personal data, protected datasets', cells: [F, F, T, T, T] },
      {
        name: 'Toolkit: skills, prompts, rules and MCP servers',
        feature: 'toolkit',
        cells: ['Unlimited', '25', 'Unlimited', 'Unlimited', 'Unlimited'],
      },
      { name: 'Release reviews for prompts', cells: [F, F, F, T, T] },
      { name: 'Autopilot for datasets, evaluations and experiments', cells: [F, F, T, T, T] },
    ],
  },
  {
    group: 'AI Assistant',
    rows: [
      {
        name: 'AI Assistant: answers from your data, changes only when you approve',
        feature: 'ai-assistant',
        cells: [F, '1M tokens a month', '20M tokens a month', 'Unlimited', 'Unlimited'],
      },
      { name: 'Runs on your own AI provider (OpenAI, Anthropic and more)', cells: [F, T, T, T, T] },
      { name: 'In Slack and Microsoft Teams', cells: [F, F, T, T, T] },
      {
        name: 'GitHub: bring in skills and datasets, open fix pull requests',
        cells: [F, F, T, T, T],
      },
    ],
  },
  {
    group: 'Security and admin',
    rows: [
      { name: 'Roles and teams', cells: [T, T, T, T, T] },
      { name: 'Custom roles', cells: [T, F, F, T, T] },
      { name: 'Single sign-on (OIDC and SAML)', cells: [T, F, T, T, T] },
      { name: 'SCIM', cells: [T, F, F, T, T] },
      { name: 'Two-factor sign-in and passkeys', cells: [T, T, T, T, T] },
      { name: 'Audit log', cells: [T, F, F, '1 year', T] },
      { name: 'Org exports', cells: [T, T, T, T, T] },
      { name: 'Your own encryption key (KMS)', cells: [F, F, F, F, T] },
    ],
  },
  {
    group: 'Plan',
    rows: [
      {
        name: 'Where it runs',
        cells: [
          'Your servers',
          'OpenLIT Cloud (US)',
          'OpenLIT Cloud (US)',
          'OpenLIT Cloud (US)',
          'Cloud or yours',
        ],
      },
      { name: 'Seats', cells: ['Unlimited', '1', '5', 'Unlimited', 'Agreed with you'] },
      { name: 'Projects', cells: ['Unlimited', '2', '10', 'Unlimited', 'Unlimited'] },
      { name: 'Data sources', cells: ['Unlimited', '2', '10', 'Unlimited', 'Unlimited'] },
      {
        name: 'Tokens tracked a month',
        cells: [
          'Unlimited',
          'Up to 50M',
          'Up to 200M, then $0.30 per 1M',
          'Up to 1B, then $0.20 per 1M',
          'Agreed with you',
        ],
      },
      {
        name: 'Data kept',
        cells: ['You choose', '7 days', '30 days', '90 days', 'Agreed with you'],
      },
      {
        name: 'Support',
        cells: ['Community', 'Community', 'Email', 'Priority', 'Dedicated, with an SLA'],
      },
    ],
  },
]

export const PRICING_FAQ: PricingFaqItem[] = [
  {
    q: 'What does OpenLIT cost?',
    a: 'The self-hosted edition is free on your own servers. OpenLIT Cloud is $0 on Free, $49 a month on Pro and $199 a month on Max. Enterprise is priced with you, hosted by OpenLIT or on your own servers.',
  },
  {
    q: 'What’s the difference between Cloud and Self-hosted?',
    a: 'Self-hosted runs on your servers and you operate it. Cloud is run by OpenLIT, and adds ROI, the AI Assistant, Topics, Improvements, Alerts and more. Enterprise brings those features to your own servers with a license key.',
  },
  {
    q: 'Is the free self-hosted edition limited?',
    a: 'It isn’t a trial, and it has no usage limits. It includes Gateway, Explore, Dashboards, Evaluations, Experiments, Datasets and Toolkit, plus single sign-on, SCIM, roles and an audit log.',
  },
  {
    q: 'Which features need Cloud or Enterprise?',
    a: 'ROI, the AI Assistant, Topics, Improvements, Alerts, the GitHub app, SigNoz, GreptimeDB and PostHog stores, and organization controls such as the org score library, redaction, protected baselines and release reviews.',
  },
  {
    q: 'How do Free, Pro and Max differ?',
    a: 'Free is for one engineer: one seat, up to 50M tokens tracked a month, data kept 7 days, and small limits. Pro adds 5 seats, up to 200M tokens, data kept 30 days, autopilot, Topics, single sign-on, and Slack, Microsoft Teams and the GitHub app. Max has unlimited seats, up to 1B tokens, data kept 90 days, SCIM, custom roles, the audit log and the org controls. The table has every limit.',
  },
  {
    q: 'Which tokens count?',
    a: 'The input, output and cache-write tokens of every AI call in your traces, from any data source, whether they’re in OpenLIT’s store or your own. Cached reads don’t count. 50M tokens a month covers one engineer’s coding agent used three hours a day.',
  },
  {
    q: 'What happens when I reach a limit?',
    a: 'On Free, after a month’s warning, OpenLIT pauses processing past 50M tokens until next month or an upgrade; what’s collected stays readable. On Pro and Max, tokens over the plan’s amount are billed at $0.30 or $0.20 per 1M, up to a monthly cap you set: $150 on Pro by default, where Max costs the same and we offer it, and twice the plan price on Max. Other limits, like seats and projects, need an upgrade. Changing plans deletes nothing.',
  },
  {
    q: 'How is the AI Assistant counted?',
    a: 'In tokens, so a long question counts for what it costs: 1M tokens a month on Free, 20M on Pro, and no limit on Max.',
  },
  {
    q: 'When does OpenLIT Cloud open?',
    a: 'Soon. Join the waitlist and we’ll tell you the day it opens.',
  },
  {
    q: 'Do I need my own AI provider for the assistant?',
    a: 'Yes. In Cloud and on your own servers, the assistant runs on the AI provider you connect, so its model calls are billed to your own account. You can also use OpenLIT from the AI tools you already use, through its MCP server.',
  },
  {
    q: 'Where does my data stay?',
    a: 'OpenLIT reads your telemetry where you keep it, through its data sources, and doesn’t copy it out. OpenLIT Cloud runs in the US for now. Self-hosted, everything stays on your servers.',
  },
  {
    q: 'Is single sign-on extra?',
    a: 'In Cloud, single sign-on (OIDC and SAML) comes with Pro, and SCIM, custom roles and the audit log with Max. The free self-hosted edition includes them all.',
  },
]
