/**
 * One page per OpenLIT Platform feature (/features/<slug>), and the sidebar's
 * product nav. The features, their sections and icons follow the platform's
 * plugins (openlit-platform/plugins/<id>/plugin.yaml): `section` is the
 * plugin's nav section, so the website's sidebar groups them as the app does.
 *
 * Every word on a feature page comes from here (English) and from
 * locales/<code>/pages/features.ts (same shape, keyed by slug). Titles stay
 * short; there are no eyebrows; copy reads like a person wrote it.
 */

import type { StatItem } from '@/components/ui/stat'
import type { Locale } from '../lib/i18n/config'
import { pageWords } from '../lib/i18n/words'

export type FeatureSection = 'main' | 'monitor' | 'evaluate' | 'develop'
type Tone = 'lime' | 'jade' | 'lapis' | 'amethyst' | 'sand' | 'ember'
export type FeatureIcon =
  | 'waypoints'
  | 'sparkles'
  | 'radar'
  | 'layout-chart'
  | 'layers'
  | 'wand-sparkles'
  | 'bell'
  | 'kpi-gauge'
  | 'scale'
  | 'flask-conical'
  | 'table'
  | 'book-open'
  | 'data-source'

/** The words of one feature page, in one language. */
export type FeatureCopy = {
  name: string
  /** The <title>, 30 to 60 characters with " | OpenLIT". */
  title: string
  /** Meta description, 120 to 160 characters. */
  summary: string
  /** One short line for cards and search. */
  line: string
  /** The h1, read as one sentence: a plain line, then a few words in the pixel font. */
  hero: { line: string; pixel: string }
  sub: string
  /** What the hero scene's controls do, in a few words, for screen readers. */
  play: string
  /** The product screenshot block. */
  shot: { title: string; alt: string }
  /** How it works, in three steps. */
  ways: { title: string; body: string }[]
  stats: StatItem[]
  capabilities: { title: string; body: string }[]
  faqs: { q: string; a: string }[]
  /** Optional: how it picks who answers a call, a tab for each way (route-flow.tsx draws them). */
  routing?: {
    title: string
    /** Where the calls come from. */
    app: string
    modes: {
      tab: string
      title: string
      body: string
      /** The plans it comes with, when not all of them. */
      plans?: string
      /** A call, in the words of someone using the app. */
      call: string
      /** What happens at each target of the example route (route-flow.tsx), in its order. */
      targets: string[]
    }[]
  }
  /** Optional: a short drop-in code example (the change a team makes). */
  code?: { title: string; file: string; body: string; note: string }
  /** Optional: what it covers, grouped (providers, presets, alert types). */
  library?: { title: string; groups: { name: string; items: string[] }[] }
}

export type Feature = FeatureCopy & {
  slug: string
  section: FeatureSection
  icon: FeatureIcon
  tone: Tone
  /** Cloud and Enterprise only (the platform's cloud/ plugins). */
  cloud?: boolean
  related: string[]
}

export const FEATURES: Feature[] = [
  {
    slug: 'gateway',
    name: 'Gateway',
    section: 'main',
    icon: 'waypoints',
    tone: 'ember',
    title: 'AI gateway for LLM routing, caching and budgets',
    summary:
      'AI gateway for LLM routing, fallbacks, caching, budgets and guardrails. One OpenAI- and Anthropic-compatible endpoint that cuts AI spend by up to 50%.',
    line: 'One AI gateway for models, tools and agents. Routes, caches and caps calls to cut AI spend by up to 50%.',
    hero: { line: 'Models. Tools. Agents.', pixel: 'One AI gateway' },
    sub: "Send your agents' model calls and MCP tools through one gateway. Routing, caching, budgets and fallbacks cut AI spend by up to 50%.",
    play: 'Send requests and take providers down to watch the Gateway fall back and cache.',
    routing: {
      title: 'LLM routing, by your rules',
      app: 'Your app',
      modes: [
        {
          tab: 'By complexity',
          title: 'Simple calls go to a cheaper model',
          body: 'List your models cheapest first. Short questions start on the cheapest; long prompts, code and reasoning start higher. A non-streamed answer that comes back empty or cut off moves up one model.',
          plans: 'Pro, Max and Enterprise',
          call: 'Where is my order?',
          targets: ['Simple calls', 'Longer calls', 'Code and reasoning'],
        },
        {
          tab: 'By weight',
          title: 'Split traffic between models',
          body: 'Send 80% of calls to one model and 20% to another, and compare what each costs. Give a conversation a session ID and it stays on one model.',
          call: 'Summarize this ticket',
          targets: ['80% of calls', '20% of calls', 'Fallback'],
        },
        {
          tab: 'On failure',
          title: 'The next provider answers',
          body: 'When a provider times out, rate-limits or returns a server error, the call moves down your list. Its record says who answered.',
          call: 'Translate this email',
          targets: ['Rate-limited', 'Answers the call', 'Next in line'],
        },
        {
          tab: 'On budget',
          title: 'Past the cap, calls cost less',
          body: 'Cap spend per key, user, tag or project. Past the cap, calls move to a cheaper model or stop with a clear error.',
          call: 'Draft a reply',
          targets: ['Budget reached', 'Takes over'],
        },
      ],
    },
    shot: {
      title: 'Every call, priced',
      alt: 'OpenLIT Gateway analytics with requests, cost, cost saved by caching and errors over time',
    },
    ways: [
      {
        title: 'Change one URL',
        body: 'Point any OpenAI- or Anthropic-compatible client at OpenLIT with a project key. Provider keys stay sealed inside OpenLIT.',
      },
      {
        title: 'Set the rules',
        body: 'Order providers for each model, cap spend per key or project, and turn on exact or semantic caching.',
      },
      {
        title: 'Watch the bill drop',
        body: 'Every request lands with its tokens, cost and the provider that answered. Cached calls show what they saved.',
      },
    ],
    stats: [
      { value: '50%', tag: 'Up to', label: 'less AI spend with caching and routing', meter: 50 },
      { value: '1', tag: 'URL', label: 'line to change in your app' },
      { value: '100%', tag: 'Priced', label: 'of calls priced as they happen', meter: 100 },
    ],
    capabilities: [
      {
        title: 'Fallbacks',
        body: 'When a provider times out or rate-limits, the next one answers, and the call says which did.',
      },
      {
        title: 'Budgets',
        body: 'Cap spend and requests per key, project and period. Past the cap, calls stop with a clear error or move to a cheaper model.',
      },
      {
        title: 'Caching',
        body: 'Exact and semantic caching answer repeat questions without paying for them twice.',
      },
      {
        title: 'Guardrails',
        body: 'Check prompts and answers on the way through, and block the ones that fail.',
      },
      {
        title: 'Usage tracking',
        body: 'See tokens, cost, latency and the provider behind every request, by key, user and tag.',
      },
      {
        title: 'Prompt compression',
        body: 'Shorten long tool output, files and logs before the model reads them. It can ask for the original back.',
      },
      {
        title: 'MCP gateway',
        body: 'Give agents all your MCP tools at one endpoint, under the same keys, budgets and guardrails.',
      },
      {
        title: 'Sealed keys',
        body: 'Provider keys stay encrypted in OpenLIT. Each app gets a project key you can revoke.',
      },
    ],
    code: {
      title: 'Two lines to switch',
      file: 'app.py',
      body: 'from openai import OpenAI\n\nclient = OpenAI(\n    # The only change: OpenLIT’s address and a project key\n    base_url="https://<your-openlit>/api/v1/gateway/openai/v1",\n    api_key=os.environ["OPENLIT_API_KEY"],\n)\n\nclient.chat.completions.create(\n    model="openlit/support",  # a route: fallbacks, cache and budget\n    messages=[{"role": "user", "content": "Where is my order?"}],\n)',
      note: 'Anthropic and Gemini clients work the same way, at /anthropic and /gemini. Keep your model IDs, or name a route.',
    },
    library: {
      title: 'What runs through it',
      groups: [
        {
          name: 'Providers',
          items: [
            'OpenAI',
            'Anthropic',
            'Google Gemini',
            'Google Vertex AI',
            'Amazon Bedrock',
            'Azure OpenAI',
            'OpenAI-compatible APIs',
            'Your own keys',
          ],
        },
        {
          name: 'APIs',
          items: [
            'Chat completions',
            'Responses',
            'Messages',
            'Embeddings',
            'Images',
            'Audio',
            'Realtime',
            'Batches',
            'Moderations',
          ],
        },
        {
          name: 'Savings',
          items: [
            'Exact cache',
            'Semantic cache',
            'Anthropic prompt cache',
            'OpenAI prompt cache key',
            'Bedrock cache points',
          ],
        },
        {
          name: 'Control',
          items: [
            'Budgets',
            'Rate limits',
            'Fallbacks',
            'Routes',
            'Per key',
            'Per user',
            'Per tag',
          ],
        },
      ],
    },
    faqs: [
      {
        q: 'What is an AI gateway?',
        a: 'One endpoint between your apps and your AI providers. Every call goes through it, so caching, budgets, fallbacks and cost tracking work everywhere without changing each app. Some teams call it an LLM gateway or an LLM proxy.',
      },
      {
        q: 'What is LLM routing?',
        a: 'Choosing which model or provider answers each call. OpenLIT routes by complexity, by weight, when a provider fails and when a budget runs out.',
      },
      {
        q: 'Which models and providers can I use?',
        a: 'OpenAI, Anthropic, Google Gemini, Vertex AI, Amazon Bedrock, Azure OpenAI and any provider with an OpenAI-compatible API.',
      },
      {
        q: 'Which plans include automatic routing?',
        a: 'Routing by complexity and semantic caching come with Pro, Max and Enterprise. Weighted routes, fallbacks, budgets and exact caching are in every plan.',
      },
      {
        q: 'Does the gateway slow calls down?',
        a: 'Barely. Answers stream straight through, and a cache hit skips the provider entirely, so many calls get faster, not slower.',
      },
      {
        q: 'Can I self-host it?',
        a: 'Yes. Run OpenLIT in your own cloud, or use OpenLIT Cloud when it opens.',
      },
      {
        q: 'Do I need to change my code?',
        a: 'Only the base URL. Point your OpenAI- or Anthropic-compatible client at the Gateway and use a project key.',
      },
      {
        q: 'Where are provider keys kept?',
        a: 'In OpenLIT, sealed at rest. Your apps hold an OpenLIT project key, never the provider’s.',
      },
      {
        q: 'Is every call recorded?',
        a: 'Yes. Each request is recorded with its tokens, cost, latency and the provider that answered.',
      },
      {
        q: 'What happens when a budget runs out?',
        a: 'You choose: calls past it move to a cheaper model, or stop with an error that names the budget, so your app can handle it.',
      },
    ],
    related: ['improvements', 'roi', 'explore'],
  },
  {
    slug: 'ai-assistant',
    name: 'AI Assistant',
    section: 'main',
    icon: 'sparkles',
    tone: 'amethyst',
    cloud: true,
    title: 'The AI assistant that runs your whole AI stack',
    summary:
      'Ask anything about your AI apps and let it do the work: debug traces, build dashboards, write evals, run experiments and set alerts, with your approval.',
    line: 'Answers any question about your AI apps, and does the work across OpenLIT with your approval.',
    hero: { line: 'The AI that runs your AI stack.', pixel: 'Just ask' },
    sub: 'A chat beside every page that answers from your traces, costs and dashboards, then does the work across OpenLIT: dashboards, evaluations, datasets, experiments, alerts and budgets. It asks before every change.',
    play: 'Pick a question for the assistant, then approve the change it proposes.',
    shot: {
      title: 'Answers from your data',
      alt: 'OpenLIT AI Assistant answering which agent spent the most this week, with a spend table by agent',
    },
    ways: [
      {
        title: 'Ask anything',
        body: 'Why did spend jump on Tuesday? Which agent fails most? Ask from any page, or from Slack and Microsoft Teams.',
      },
      {
        title: 'It finds the answer',
        body: 'It queries your traces, logs, metrics and dashboards with your permissions, shows where each number came from and draws the chart.',
      },
      {
        title: 'It does the work',
        body: 'It builds the dashboard, writes the score, runs the experiment or sets the alert, once you approve the change.',
      },
    ],
    stats: [
      { value: '1', tag: 'Click', label: 'to approve a change it proposes' },
      { value: 'Yours', tag: 'Model', label: 'runs on your own AI provider' },
      {
        value: '100%',
        tag: 'Traced',
        label: 'of its own runs recorded, cost included',
        meter: 100,
      },
    ],
    capabilities: [
      {
        title: 'Answers from data',
        body: 'Cost, quality, errors and setup, answered from your own data, never guessed.',
      },
      {
        title: 'Works across OpenLIT',
        body: 'Dashboards, evaluations, datasets, experiments, prompts, alerts, and Gateway routes and budgets.',
      },
      {
        title: 'Investigates',
        body: 'Tests likely causes against your traces and writes a report with the evidence.',
      },
      {
        title: 'Approval first',
        body: 'Every change is shown to you before it runs. Ask and Plan modes change nothing.',
      },
    ],
    library: {
      title: 'What it can do for you',
      groups: [
        {
          name: 'Answer',
          items: [
            'Spend by agent or model',
            'Why a cost jumped',
            'Errors and slow traces',
            'Which agents pay off',
            'What a dashboard shows',
            'How the project is set up',
          ],
        },
        {
          name: 'Build',
          items: [
            'Dashboards and panels',
            'Evaluation scores',
            'Datasets from traces',
            'Experiments',
            'Charts in the chat',
          ],
        },
        {
          name: 'Control',
          items: [
            'Alert rules',
            'Gateway budgets',
            'Gateway routes',
            'Prompt and skill versions',
            'Agent rules',
            'MCP servers',
          ],
        },
        {
          name: 'Save',
          items: ['Savings findings', 'Model switch estimates', 'Cost reviews', 'Topic reviews'],
        },
        {
          name: 'Modes',
          items: [
            'Ask: reads only',
            'Plan: proposes changes',
            'Agent: changes on approval',
            'Investigate: writes a report',
          ],
        },
        {
          name: 'Where it works',
          items: ['Beside every page', 'Slack', 'Microsoft Teams', 'Scheduled reports', 'Watches'],
        },
      ],
    },
    faqs: [
      {
        q: 'What can the AI assistant do?',
        a: 'Answer any question about your AI apps from your own data, and do the work across OpenLIT: build dashboards, write scores, create datasets, run experiments, set alerts and budgets, and manage prompts.',
      },
      {
        q: 'How do I find out why AI spend jumped?',
        a: 'Ask the assistant in plain words. It queries your traces and costs, breaks spend down by model and agent, and draws the chart in the chat.',
      },
      {
        q: 'Can it change things on its own?',
        a: 'No. In Agent mode every change waits for your approval, and Ask and Plan modes change nothing. Auto mode, if you pick it, still asks before deletions, keys, access and settings.',
      },
      {
        q: 'Can it send me a regular report?',
        a: 'Yes. Schedule a prompt every hour, day or week, or set a watch that speaks up only when a condition holds. Schedules only read, they never change anything.',
      },
      {
        q: 'Which model does it use?',
        a: 'Your own AI provider connection, so usage is on your account and under your data terms.',
      },
      {
        q: 'Does it see data I can’t?',
        a: 'No. It works with your permissions, through the same API the app uses.',
      },
      {
        q: 'Where is it available?',
        a: 'In OpenLIT Cloud and Enterprise. Join the waitlist to hear when Cloud opens.',
      },
    ],
    related: ['dashboards', 'alerts', 'improvements'],
  },
  {
    slug: 'explore',
    name: 'Explore',
    section: 'monitor',
    icon: 'radar',
    tone: 'lapis',
    title: 'The fastest way to debug every AI agent run',
    summary:
      'The fastest way to find what an agent run cost and why: sessions, traces, logs and metrics linked, with the tokens and cost of every model and tool call.',
    line: 'Find the costly step in any agent run in seconds.',
    hero: { line: 'Every agent run. Every cent.', pixel: 'Find it fast' },
    sub: 'Sessions, traces, logs and metrics, linked to each other, with the tokens and cost of every step. Go from a spike to its cause in seconds.',
    play: 'Walk through an agent run room by room and find where the money went.',
    shot: {
      title: 'Every step, priced',
      alt: 'OpenLIT Explore listing traces with model, service, input and output, and a traffic histogram',
    },
    ways: [
      {
        title: 'Read it where it lives',
        body: 'OpenLIT queries the stores you already run, so nothing is copied or moved.',
      },
      {
        title: 'Follow the run',
        body: 'Go from a conversation to each model call, tool call and retrieval, with tokens and cost on every step.',
      },
      {
        title: 'Save the view',
        body: 'Keep the filters, columns and time range you need, and share them with your team.',
      },
    ],
    stats: [
      { value: '5', tag: 'Linked', label: 'signals: sessions, traces, spans, logs and metrics' },
      { value: '0', tag: 'Copies', label: 'of your data made to read it' },
      { value: '1', tag: 'Click', label: 'from a slow step to its logs' },
    ],
    capabilities: [
      {
        title: 'Sessions',
        body: 'Follow a conversation or an agent run across every trace it made.',
      },
      {
        title: 'Traces',
        body: 'A waterfall of agent, model, tool and retrieval steps, each with its cost.',
      },
      {
        title: 'Logs and metrics',
        body: 'Jump from a step to its logs and the metrics around it.',
      },
      {
        title: 'Saved views',
        body: 'Filters, columns and time ranges, kept and shared with the team.',
      },
    ],
    library: {
      title: 'Everything linked, every step priced',
      groups: [
        { name: 'Signals', items: ['Sessions', 'Traces', 'Spans', 'Logs', 'Metrics'] },
        {
          name: 'Each step shows',
          items: [
            'Input and output',
            'System instructions',
            'Tool calls and results',
            'Tokens in and out',
            'Cost',
            'Latency',
            'Time to first token',
            'Evaluation results',
            'Its logs',
          ],
        },
        { name: 'See a run as', items: ['Timeline', 'Graph', 'Chat'] },
        {
          name: 'Filter by',
          items: [
            'Model',
            'Provider',
            'Service',
            'Environment',
            'User',
            'Tool',
            'Prompt version',
            'Finish reason',
            'Error type',
          ],
        },
        {
          name: 'Quick filters',
          items: ['Errors', 'LLM calls', 'Tool calls', 'Agents', 'Slower than 5s', 'Over 1¢'],
        },
        {
          name: 'Sessions show',
          items: ['Turns', 'Duration', 'Errors', 'Tokens', 'Cost', 'Users', 'Models'],
        },
      ],
    },
    faqs: [
      {
        q: 'How do I debug an AI agent run?',
        a: 'Open the run in Explore. Every model call, tool call and retrieval sits in one waterfall with its input, output, tokens and cost, and one click opens its logs.',
      },
      {
        q: 'How do I find my most expensive LLM calls?',
        a: 'Use the Over 1¢ quick filter, or sort traces and sessions by cost. Each row shows its model, tokens and cost.',
      },
      {
        q: 'Do I have to use OpenLIT’s SDK?',
        a: 'No. Standard tracing from any SDK works. OpenLIT’s SDKs add AI-specific steps and costs.',
      },
      {
        q: 'Does OpenLIT copy my data?',
        a: 'No. It reads ClickHouse, Tempo, Prometheus and Loki where they are.',
      },
      {
        q: 'Can I see prompts and outputs?',
        a: 'Yes, if you have permission to read them in that project.',
      },
      {
        q: 'Can I share a view?',
        a: 'Yes. Saved views keep the filters, columns and time range for the whole project.',
      },
    ],
    related: ['dashboards', 'topics', 'data-sources'],
  },
  {
    slug: 'dashboards',
    name: 'Dashboards',
    section: 'monitor',
    icon: 'layout-chart',
    tone: 'jade',
    title: 'The clearest AI cost dashboards for every team',
    summary:
      'The clearest view of AI cost, tokens, latency and quality, filtered by agent or model, for one project or the whole organization, ready in minutes.',
    line: 'The clearest view of AI cost and quality, ready in minutes.',
    hero: { line: 'Every AI dollar, one screen.', pixel: 'In minutes' },
    sub: 'Cost, tokens, latency and quality, filtered by agent or model, for one project or the whole org. Ready-made boards, set up in minutes.',
    play: 'Pick an agent and watch a fairground of charts rebuild itself.',
    shot: {
      title: 'Spend by agent, live',
      alt: 'OpenLIT dashboard Shop AI executive overview with agent runs, AI spend and spend by agent and model',
    },
    ways: [
      {
        title: 'Start from the built-ins',
        body: 'Cost, tokens, latency and errors are ready on day one, by model, provider and app.',
      },
      {
        title: 'Filter by anything',
        body: 'One set of filters for the whole board: agent, model, environment or customer.',
      },
      {
        title: 'Share across the org',
        body: 'Put one board in every project, each showing that project’s own numbers.',
      },
    ],
    stats: [
      { value: '1', tag: 'Board', label: 'for every project in the org' },
      { value: 'JSON', tag: 'Export', label: 'boards you can version and move' },
      { value: 'API', tag: 'Agents', label: 'panels your agents can read too' },
    ],
    capabilities: [
      {
        title: 'Panels',
        body: 'Time series, numbers, tables and bars over traces, metrics and logs.',
      },
      { title: 'Variables', body: 'Filter a whole board by model, agent, environment or user.' },
      { title: 'Folders', body: 'Boards organized by team, per project or for the whole org.' },
      { title: 'Import', body: 'Bring boards in from Perses or Grafana-style JSON.' },
    ],
    code: {
      title: 'Bring your Grafana boards',
      file: 'terminal',
      body: '# Check what carries over first, then drop dry_run to import\ncurl -X POST https://<your-openlit>/api/v1/orgs/$ORG/projects/$PROJECT/dashboards/import \\\n  -H "Authorization: Bearer $OPENLIT_API_KEY" \\\n  -d "{\\"source\\": $(cat llm-cost.json), \\"dry_run\\": true}"\n\n# Export any board as Perses JSON\ncurl https://<your-openlit>/api/v1/orgs/$ORG/projects/$PROJECT/dashboards/$ID/export \\\n  -H "Authorization: Bearer $OPENLIT_API_KEY" -o llm-cost.perses.json',
      note: 'Grafana (classic and schema v2) and Perses dashboards import with a report of anything that didn’t carry over. Exports are plain Perses JSON you can keep in Git.',
    },
    library: {
      title: 'Panels, queries and boards',
      groups: [
        {
          name: 'Panels',
          items: [
            'Time series',
            'Bar chart',
            'Stat',
            'Gauge',
            'Table',
            'Pie chart',
            'Heatmap',
            'Histogram',
            'State timeline',
            'Scatter',
            'Trace waterfall',
            'Flame graph',
            'Node graph',
            'Logs',
            'Text',
          ],
        },
        { name: 'Queries', items: ['OpenLIT query', 'SQL', 'PromQL', 'LogQL', 'TraceQL'] },
        { name: 'Ready-made', items: ['AI overview', 'LLM cost', 'App performance'] },
        {
          name: 'Share and keep',
          items: [
            'Org boards in every project',
            'Folders',
            'Version history',
            'Restore a version',
            'Grafana and Perses import',
            'Perses JSON export',
          ],
        },
      ],
    },
    faqs: [
      {
        q: 'What AI metrics can I track on a dashboard?',
        a: 'Cost, tokens, latency, errors and quality, by model, provider, agent or app. Panels read traces, metrics and logs, with SQL, PromQL, LogQL or TraceQL when you need them.',
      },
      {
        q: 'How do I build an LLM cost dashboard?',
        a: 'Start from the built-in LLM cost board, then filter it by model, agent or environment and add panels. It works on day one, with no queries to write.',
      },
      {
        q: 'What format are dashboards kept in?',
        a: 'Perses JSON with OpenLIT’s extensions, the same format exports use.',
      },
      {
        q: 'Can one dashboard cover every project?',
        a: 'Yes. Org dashboards appear in every project, over that project’s own data.',
      },
      { q: 'Can I import dashboards I already have?', a: 'Yes, from Perses and compatible JSON.' },
      {
        q: 'Can agents read dashboards?',
        a: 'Yes. Dashboards and panels are available over the API and MCP.',
      },
    ],
    related: ['roi', 'alerts', 'explore'],
  },
  {
    slug: 'topics',
    name: 'Topics',
    section: 'monitor',
    icon: 'layers',
    tone: 'sand',
    cloud: true,
    title: 'Topics: see what users ask your AI, and its cost',
    summary:
      'The fastest way to learn what people ask your AI: requests grouped into topics on their own, each with its share of traffic, cost, failures and quality.',
    line: 'What people ask your AI and what each kind of ask costs, with no setup.',
    hero: { line: 'Know what people ask.', pixel: 'And its cost' },
    sub: 'Requests grouped into topics on their own, each with its share of traffic, cost, failures and quality. No tagging, no setup.',
    play: 'See questions stack up by topic, then play Topic Slash.',
    shot: {
      title: 'Cost by topic',
      alt: 'OpenLIT Topics table with each request topic’s share of traffic, failures and cost',
    },
    ways: [
      {
        title: 'No labels to write',
        body: 'Topics are found from real requests and named in plain words.',
      },
      {
        title: 'Price each topic',
        body: 'See which kinds of request cost the most to serve, and how that changes week to week.',
      },
      {
        title: 'Find the hot spots',
        body: 'Topics where failures or low scores run above average rise to the top.',
      },
    ],
    stats: [
      { value: '0', tag: 'Labels', label: 'taxonomies to write first' },
      { value: '4', tag: 'Per topic', label: 'figures: traffic, cost, failures, quality' },
      { value: 'Org', tag: 'Roll-up', label: 'topics compared across every project' },
    ],
    capabilities: [
      { title: 'Grouping', body: 'Requests grouped by what they ask, named in plain words.' },
      { title: 'Cost per topic', body: 'Which kinds of request cost the most to serve.' },
      { title: 'Hot spots', body: 'Topics where errors or low scores run above average.' },
      { title: 'Org view', body: 'Topics from every project, side by side.' },
    ],
    library: {
      title: 'What each topic tells you',
      groups: [
        {
          name: 'Per topic',
          items: [
            'Share of requests',
            'Trend',
            'Requests',
            'Estimated cost',
            'Cost per request',
            'Failure rate',
            'Typical time',
            'Slowest 5%',
            'Eval pass rate vs. average',
          ],
        },
        {
          name: 'Outcomes',
          items: ['Resolved', 'Partly resolved', 'Not resolved', 'Handed to a person'],
        },
        { name: 'Highlights', items: ['New', 'Growing', 'Fails more', 'Unusual requests'] },
        {
          name: 'Why it fails',
          items: [
            'Kinds of failure',
            'Failure reasons in plain words',
            'Prompt versions',
            'Keywords',
            'Example requests',
          ],
        },
        { name: 'Your say', items: ['Rename', 'Merge', 'Hide', '7, 30 or 90 days'] },
        { name: 'Feeds into', items: ['Topic datasets', 'Improvements findings', 'Alerts'] },
      ],
    },
    faqs: [
      {
        q: 'How do I see what users ask my AI?',
        a: 'Turn on Topics. It samples your production requests every hour and groups them into named topics, each with its share of traffic, cost, failures and quality.',
      },
      {
        q: 'Why does one kind of request fail more than others?',
        a: 'Open the topic’s failures. Topics sorts them by kind, and a model can explain the reasons in plain words from the failed requests.',
      },
      {
        q: 'Do I have to define topics?',
        a: 'No. Topics are found on their own from production requests.',
      },
      {
        q: 'What does each topic show?',
        a: 'Its share of traffic, trend, estimated cost, failures and quality against the average.',
      },
      {
        q: 'Can I see topics across projects?',
        a: 'Yes. People with org access see every project’s topics together.',
      },
      {
        q: 'Where is it available?',
        a: 'In OpenLIT Cloud and Enterprise. Join the waitlist to hear when Cloud opens.',
      },
    ],
    related: ['improvements', 'datasets', 'explore'],
  },
  {
    slug: 'improvements',
    name: 'Improvements',
    section: 'monitor',
    icon: 'wand-sparkles',
    tone: 'lime',
    cloud: true,
    title: 'Cut AI spend fast with ranked, tested fixes',
    summary:
      'The quickest way to cut AI spend: OpenLIT finds the waste in your traces, ranks each fix by what it saves a month, tests it, then checks the savings.',
    line: 'The biggest AI savings first, ranked by what each fix saves a month.',
    hero: { line: 'Find the waste.', pixel: 'Cut it fast' },
    sub: 'Each finding names the change, the traces behind it and what it saves a month. OpenLIT tests it, then checks the savings.',
    play: 'Watch the otter patch leaks of wasted spend, costliest first, then play Leak Patrol.',
    shot: {
      title: 'Savings, ranked',
      alt: 'OpenLIT Improvements findings such as prompt caching and model swaps, with monthly savings and confidence',
    },
    ways: [
      {
        title: 'Find the waste',
        body: 'Missing caches, oversized models, long prompts and retries, found in your own traffic.',
      },
      {
        title: 'Test the change',
        body: 'Each fix is checked against your traces and scores before it is suggested.',
      },
      {
        title: 'Check what it saved',
        body: 'Apply Gateway changes in a click, and OpenLIT measures the savings once they are live.',
      },
    ],
    stats: [
      { value: '$/mo', tag: 'Priced', label: 'what each finding saves, with a range' },
      { value: '1', tag: 'Click', label: 'to apply a Gateway change' },
      { value: 'PR', tag: 'Code', label: 'code changes sent as a pull request or a prompt' },
    ],
    capabilities: [
      {
        title: 'Findings',
        body: 'Model swaps, caching, prompt trims and retries, from real traffic.',
      },
      { title: 'Evidence', body: 'Every finding links to the traces it was found in.' },
      {
        title: 'Apply',
        body: 'Gateway changes in a click; code changes as a prompt or a pull request.',
      },
      { title: 'Verify', body: 'OpenLIT measures what each change actually saved.' },
    ],
    library: {
      title: 'What it finds',
      groups: [
        {
          name: 'Spend',
          items: [
            'Model swaps',
            'Prompt caching',
            'Gateway cache',
            'Semantic cache',
            'Retries',
            'Judge cost',
            'Spend jumps',
          ],
        },
        {
          name: 'Failures',
          items: [
            'Tool loops',
            'Tool failures',
            'Failed calls',
            'Failed runs',
            'Error rates',
            'Failing topics',
            'No successes',
          ],
        },
        {
          name: 'Quality and speed',
          items: [
            'Failing scores',
            'Quality drops',
            'Prompt versions',
            'Skill versions',
            'Slower calls',
          ],
        },
        {
          name: 'Blind spots',
          items: [
            'Agents nothing judges',
            'Agents with no baseline',
            'Agents no KPI measures',
            'Missing token usage',
          ],
        },
      ],
    },
    faqs: [
      {
        q: 'How do I reduce LLM costs?',
        a: 'Start with Improvements. It finds model swaps, missing caches, retries and loops in your own traffic, ranks them by what they save a month, and tests each before you apply it.',
      },
      {
        q: 'Does it find problems beyond cost?',
        a: 'Yes. Tool loops, failing tools, quality drops after a change, and prompt or skill versions that do worse all show up as findings.',
      },
      {
        q: 'How are savings worked out?',
        a: 'From your own traces. Each finding gives what it saves a month, with a range and its risk.',
      },
      {
        q: 'Will a change hurt quality?',
        a: 'Findings are tested against your traces with your evaluation scores before they are suggested.',
      },
      {
        q: 'How are code changes made?',
        a: 'As a prompt for your coding agent, or as a pull request or issue through the GitHub app.',
      },
      {
        q: 'Where is it available?',
        a: 'In OpenLIT Cloud and Enterprise. Join the waitlist to hear when Cloud opens.',
      },
    ],
    related: ['gateway', 'roi', 'topics'],
  },
  {
    slug: 'alerts',
    name: 'Alerts',
    section: 'monitor',
    icon: 'bell',
    tone: 'ember',
    cloud: true,
    title: 'The fastest AI cost alerts for Slack and Teams',
    summary:
      'The fastest way to hear about an AI cost spike: alerts on spend, errors and quality, one message per problem, sent to Slack, Teams, PagerDuty or email.',
    line: 'Hear about a spend spike in seconds, not on the monthly bill.',
    hero: { line: 'Know when spend jumps.', pixel: 'In seconds' },
    sub: 'Rules on cost, errors and quality. One message per problem, in seconds, sent to Slack, Teams, PagerDuty, email and more.',
    play: 'Watch spend cross the alert line and one message go out, then play Whack-a-Spike.',
    shot: {
      title: 'One page per problem',
      alt: 'OpenLIT Alerts list with firing cost, error and latency alerts by severity',
    },
    ways: [
      {
        title: 'Pick what matters',
        body: 'Spend per agent, model or key; error rates by provider; quality scores falling.',
      },
      {
        title: 'Draw the line',
        body: 'A fixed threshold, or a jump against the usual for that hour.',
      },
      {
        title: 'Send it to the right place',
        body: 'Grouped and deduplicated, then routed to the channel the team already watches.',
      },
    ],
    stats: [
      { value: '8+', tag: 'Channels', label: 'from Slack to webhooks' },
      { value: '1', tag: 'Message', label: 'per problem, not fifty' },
      { value: '24/7', tag: 'Watch', label: 'on cost, quality and budgets' },
    ],
    capabilities: [
      { title: 'Cost alerts', body: 'Spend per agent, model or key past a line or a trend.' },
      { title: 'Quality alerts', body: 'Evaluation scores falling below where they should be.' },
      { title: 'Error alerts', body: 'Failure rates by provider, tool or topic.' },
      { title: 'Routing', body: 'Grouped, deduplicated and sent to the right channel.' },
    ],
    library: {
      title: 'What to watch, where to hear',
      groups: [
        {
          name: 'Rules on',
          items: [
            'Spend per agent',
            'Spend per model',
            'Spend per key',
            'Budget reached',
            'Error rate',
            'Latency',
            'Quality scores',
          ],
        },
        {
          name: 'Sent to',
          items: ['Slack', 'Microsoft Teams', 'PagerDuty', 'Email', 'Webhook'],
        },
        {
          name: 'Less noise',
          items: ['One message per problem', 'Grouped repeats', 'Resolved notices'],
        },
      ],
    },
    faqs: [
      {
        q: 'How do I get alerted on an AI cost spike?',
        a: 'Set a rule on spend per agent, model or key. When spend crosses the line you get one message in Slack, Teams, PagerDuty or email, and another when it’s back to normal.',
      },
      {
        q: 'What can I alert on?',
        a: 'Cost, errors, latency and quality, plus OpenLIT’s own signals such as budgets.',
      },
      {
        q: 'Where do alerts go?',
        a: 'Slack, Microsoft Teams, PagerDuty, Opsgenie, Grafana, email, webhooks and more.',
      },
      {
        q: 'Will I get flooded?',
        a: 'No. Alerts are grouped and deduplicated before they are sent.',
      },
      {
        q: 'Where is it available?',
        a: 'In OpenLIT Cloud and Enterprise. Join the waitlist to hear when Cloud opens.',
      },
    ],
    related: ['dashboards', 'roi', 'ai-assistant'],
  },
  {
    slug: 'roi',
    name: 'ROI',
    section: 'monitor',
    icon: 'kpi-gauge',
    tone: 'lime',
    title: 'The clearest AI ROI per agent: cost and value',
    summary:
      'The clearest answer to whether your AI pays off: what each agent costs, how many of its results held up and what they are worth, in one table finance can read.',
    line: 'The clearest ROI for every agent: its cost, the results that held up and their value.',
    hero: { line: 'What each agent earns.', pixel: 'Real ROI' },
    sub: 'Cost, the results that held up, what they are worth and the return of every AI agent, from your own data.',
    play: 'Watch agents land on the balance beam, cost against value, then play Tipping Point.',
    shot: {
      title: 'Return per agent',
      alt: 'OpenLIT ROI agents table with AI spend, runs, good results, cost per good result and net value',
    },
    ways: [
      {
        title: 'Price every run',
        body: 'Model, tool and infrastructure cost, added up for each agent.',
      },
      {
        title: 'Count what held up',
        body: 'A ticket not reopened, an order placed: you choose what a good result is.',
      },
      {
        title: 'Put a value on it',
        body: 'The people who know set what a result is worth. OpenLIT does the maths.',
      },
    ],
    stats: [
      { value: '3', tag: 'Inputs', label: 'cost, results that held up, their value' },
      { value: '1', tag: 'Table', label: 'every agent’s return, for finance' },
      { value: 'Daily', tag: 'Trend', label: 'return over time, agent by agent' },
    ],
    capabilities: [
      { title: 'Cost', body: 'Model, tool and infrastructure spend for each agent.' },
      { title: 'Results', body: 'How many results held up, not just how many runs.' },
      { title: 'Value', body: 'What a result is worth, set by the people who know.' },
      { title: 'Return', body: 'Value over cost, per agent, over time.' },
    ],
    library: {
      title: 'What goes into the return',
      groups: [
        {
          name: 'Cost',
          items: [
            'Model spend from traces',
            'Tools',
            'Provider bills (FOCUS)',
            'People',
            'Licences',
            'Platform',
            'Evals and experiments',
          ],
        },
        {
          name: 'Results counted from',
          items: [
            'Tool calls',
            'Span attributes',
            'Logged events',
            'Metrics',
            'Evaluation results',
            'Your business records',
          ],
        },
        {
          name: 'Value',
          items: ['Time saved', 'Money per result', 'Hourly rate', 'Booked by finance'],
        },
        {
          name: 'Per agent',
          items: [
            'AI spend',
            'Runs',
            'Good results',
            'Cost per good result',
            'Net value',
            'Return',
            'Scale, fix, stop or watch',
          ],
        },
      ],
    },
    faqs: [
      {
        q: 'How do I measure AI ROI?',
        a: 'Set what a good result is for each agent, such as a ticket not reopened, and what it is worth. OpenLIT counts those results from your traces, weighs them against the agent’s cost and gives its return.',
      },
      {
        q: 'How do I allocate LLM spend to teams?',
        a: 'ROI adds up AI spend per agent, and each agent has an owner, a person or a team. Import your providers’ FOCUS bill and each agent is costed by its share of it.',
      },
      {
        q: 'Where does the cost come from?',
        a: 'From your own data: tokens priced per model, plus the tool and infrastructure costs you record.',
      },
      {
        q: 'What does “held up” mean?',
        a: 'A result that stuck by the measure you choose, such as a ticket that was not reopened.',
      },
      {
        q: 'Who sets the value of a result?',
        a: 'You do, per agent. OpenLIT can suggest values and keeps their history.',
      },
      {
        q: 'Can finance read it?',
        a: 'Yes. Each agent’s cost, results, value and return sit in one table you can export.',
      },
    ],
    related: ['improvements', 'gateway', 'dashboards'],
  },
  {
    slug: 'evaluations',
    name: 'Evaluations',
    section: 'evaluate',
    icon: 'scale',
    tone: 'jade',
    title: 'Fast, low-cost LLM evaluations with 42 presets',
    summary:
      'The fastest way to score AI answers at low cost: checks, LLM judges, tool-call matching, code and people’s reviews, from 42 presets, saved as versions.',
    line: 'Score every answer fast and cheaply, with checks, judges and people.',
    hero: { line: 'Score every answer.', pixel: 'Fast + cheap' },
    sub: 'Checks, LLM judges, tool-call matching, code and people’s scores, from 42 presets, saved as versions.',
    play: 'Set how strict the judge is, watch answers get stamped, then play You Be the Judge.',
    shot: {
      title: 'Scores you can trust',
      alt: 'OpenLIT Evaluations with scores such as answer relevance, correctness and faithfulness',
    },
    ways: [
      {
        title: 'Start from a preset',
        body: 'Pick from 42 presets, or write a check, a rubric or a bit of code.',
      },
      {
        title: 'Try it first',
        body: 'Run a score on a real answer or trace and read the reasoning before you save it.',
      },
      {
        title: 'Score live traffic',
        body: 'Saved scores run on production as it lands, and on every experiment.',
      },
    ],
    stats: [
      { value: '42', tag: 'Presets', label: 'scores to start from' },
      { value: '7', tag: 'Kinds', label: 'from simple checks to people' },
      { value: 'Live', tag: 'Traffic', label: 'scored as it lands' },
    ],
    capabilities: [
      {
        title: 'LLM judges',
        body: 'Rubrics run by the model you pick, calibrated against people.',
      },
      { title: 'Checks and code', body: 'Regex, JSON schema, exact checks and your own code.' },
      { title: 'Tool calls', body: 'Did the agent call the right tool with the right arguments?' },
      {
        title: 'Human review',
        body: 'Queues for people to score, and how often they agree with the judges.',
      },
    ],
    library: {
      title: '42 presets, ready to use',
      groups: [
        {
          name: 'Answer quality',
          items: [
            'Correctness',
            'Factuality',
            'Closed QA',
            'Helpfulness',
            'Answer relevance',
            'Instruction following',
            'Summarization',
            'Tone',
            'Refusal',
            'SQL equivalence',
            'Language match',
          ],
        },
        {
          name: 'RAG',
          items: [
            'Faithfulness',
            'Hallucination',
            'Context precision',
            'Context recall',
            'Context relevance',
          ],
        },
        {
          name: 'Agents',
          items: [
            'Tool selection',
            'Tool arguments',
            'Tool results used',
            'Task completion',
            'Step efficiency',
            'Plan quality',
            'Trajectory',
          ],
        },
        {
          name: 'Conversations',
          items: [
            'Goal completion',
            'Conversation quality',
            'Knowledge retention',
            'Role adherence',
            'Conversation relevancy',
            'Conversation completeness',
            'User frustration',
          ],
        },
        {
          name: 'Safety',
          items: ['Toxicity', 'Bias', 'Harmfulness', 'Prompt injection', 'Jailbreak'],
        },
        {
          name: 'Decision models',
          items: [
            'Toxicity',
            'Prompt injection',
            'Refusal',
            'User frustration',
            'Answer relevance',
            'Language match',
            'Tone',
          ],
        },
      ],
    },
    faqs: [
      {
        q: 'How do I evaluate a RAG app?',
        a: 'Use the RAG presets: faithfulness, hallucination and context precision, recall and relevance. Run them on live traffic or on a dataset.',
      },
      {
        q: 'Can I trust LLM judges?',
        a: 'OpenLIT tracks how often each judge agrees with people’s scores, so you can see which judges to trust and tune the rest.',
      },
      {
        q: 'Can evaluations run in CI?',
        a: 'Yes. Run them in an experiment and fail the build when scores drop below your baseline.',
      },
      {
        q: 'What kinds of score are there?',
        a: 'Checks, tool-call matching, LLM judges, decision models, HTTP scores, code scores and people’s scores.',
      },
      {
        q: 'Are scores versioned?',
        a: 'Yes. Every save is a new version, and each result records which version produced it.',
      },
      {
        q: 'Who pays for LLM judges?',
        a: 'They run on your own AI provider, within budgets you set.',
      },
      {
        q: 'Can Experiments use the same scores?',
        a: 'Yes, so test results and live results compare directly.',
      },
    ],
    related: ['experiments', 'datasets', 'topics'],
  },
  {
    slug: 'experiments',
    name: 'Experiments',
    section: 'evaluate',
    icon: 'flask-conical',
    tone: 'lapis',
    title: 'AI experiments: find the best model for the price',
    summary:
      'Find the best model, prompt or agent for the price: run it on a pinned dataset, score it and its cost against your baseline, and fail builds when quality drops.',
    line: 'Find the best model for the price before it ships.',
    hero: { line: 'Test changes first.', pixel: 'Ship the best' },
    sub: 'Run a prompt, app or agent over a pinned dataset, score it against your baseline with its cost beside it, and gate CI on it.',
    play: 'Race four models over a dataset to see which wins on quality for the money, then play Model Race.',
    shot: {
      title: 'Runs side by side',
      alt: 'OpenLIT Experiments runs with dataset, status, pass rate and cost',
    },
    ways: [
      {
        title: 'Pin a dataset',
        body: 'Pick the dataset version to test on, so every run is repeatable.',
      },
      {
        title: 'Run and score',
        body: 'A prompt, app or agent, on up to four models, scored with your evaluations.',
      },
      {
        title: 'Gate the merge',
        body: 'Run it in CI and fail the check when scores drop below the baseline.',
      },
    ],
    stats: [
      { value: '4', tag: 'Models', label: 'side by side in the playground' },
      { value: '1', tag: 'Baseline', label: 'every run compared to, cost included' },
      { value: 'CI', tag: 'Gate', label: 'fail the build on a regression' },
    ],
    capabilities: [
      {
        title: 'Playground',
        body: 'One prompt, up to four models, outputs and cost side by side.',
      },
      { title: 'Runs', body: 'Prompts, apps or agents over a dataset, with repetitions.' },
      {
        title: 'Baselines',
        body: 'Every run compared to the one you trust, with its cost beside it.',
      },
      { title: 'CI gates', body: 'Block a merge when scores drop below the baseline.' },
    ],
    code: {
      title: 'Run it, then gate it',
      file: 'terminal',
      body: '# Two models over version 3 of a dataset, scored by your evaluations\ncurl -X POST https://<your-openlit>/api/v1/orgs/$ORG/projects/$PROJECT/experiments/runs \\\n  -H "Authorization: Bearer $OPENLIT_API_KEY" \\\n  -d \'{"dataset_id": "<dataset-id>", "dataset_version": 3,\n       "targets": [{"kind": "model", "connection": "openai", "model": "gpt-4o"},\n                   {"kind": "model", "connection": "openai", "model": "gpt-4o-mini"}],\n       "score_ids": ["<score-id>"], "repetitions": 3, "cost_cap": 20,\n       "metadata": {"git_branch": "main"}}\'\n\n# In CI: fail the build when it regresses against the baseline\ncurl -X POST https://<your-openlit>/api/v1/orgs/$ORG/projects/$PROJECT/experiments/runs/$RUN/gate \\\n  -H "Authorization: Bearer $OPENLIT_API_KEY" \\\n  -d \'{"no_new_failures": true, "min_pass_rate": 0.9}\'',
      note: 'The gate answers passed or not, with every reason: new failures, pass rate, and cost or latency growth. The run stops at its cost cap, in US dollars.',
    },
    library: {
      title: 'What you can test, and how it’s judged',
      groups: [
        {
          name: 'Targets',
          items: [
            'A model',
            'A Gateway route',
            'An agent with its Toolkit kit',
            'Your own app over HTTP',
            'Results you post',
          ],
        },
        {
          name: 'Scored by',
          items: ['Checks', 'Tool-call matching', 'LLM judges', 'People', 'Up to 10 scores a run'],
        },
        {
          name: 'Run options',
          items: [
            '1 to 4 targets',
            '1 to 10 repetitions',
            'Pass@k',
            'Cost cap',
            'Simulated users',
            'Batch pricing',
          ],
        },
        { name: 'Verdicts', items: ['Improvement', 'Regression', 'Tradeoff', 'Tie', 'CI gate'] },
      ],
    },
    faqs: [
      {
        q: 'How do I benchmark prompts or models?',
        a: 'Run them over the same pinned dataset in one experiment, up to four at a time. Each gets its scores, cost and latency, graded against a baseline as an improvement, regression, tradeoff or tie.',
      },
      {
        q: 'How do I test an AI agent before it ships?',
        a: 'Run it as a target with its Toolkit prompt, skills and MCP servers, or call your own app over HTTP. Simulated users can hold multi-turn conversations with it.',
      },
      {
        q: 'What can I run in an experiment?',
        a: 'A prompt, an app or an agent, over a pinned dataset version, with repetitions.',
      },
      {
        q: 'How are outputs scored?',
        a: 'With your evaluations: checks, tool-call matching, LLM judges or people.',
      },
      {
        q: 'Can it block a merge?',
        a: 'Yes. Run it in CI and fail the check when scores drop below the baseline.',
      },
      { q: 'How many models can I compare?', a: 'Up to four side by side in the playground.' },
    ],
    related: ['evaluations', 'datasets', 'toolkit'],
  },
  {
    slug: 'datasets',
    name: 'Datasets',
    section: 'evaluate',
    icon: 'table',
    tone: 'amethyst',
    title: 'The fastest way to build AI test sets from traffic',
    summary:
      'The fastest way to build test datasets: from real production traffic in one click, from files or by hand, saved as versions your experiments can pin.',
    line: 'Test sets from real traffic in one click, saved as versions.',
    hero: { line: 'Real traffic, saved.', pixel: 'In one click' },
    sub: 'Inputs, expected outputs and metadata from production, files or by hand, kept as versions.',
    play: 'See production examples packed into a crate, then play Pack It.',
    shot: {
      title: 'Versioned datasets',
      alt: 'OpenLIT Datasets list with each dataset’s items, versions and who created it',
    },
    ways: [
      {
        title: 'Pull from production',
        body: 'Search real traffic and add what you find, up to 500 at a time.',
      },
      {
        title: 'Import or sync',
        body: 'CSV or JSONL files, or sync with Langfuse, LangSmith, Braintrust and Phoenix.',
      },
      {
        title: 'Pin a version',
        body: 'Every change is a new version. Experiments pin one, so results repeat.',
      },
    ],
    stats: [
      { value: '500', tag: 'Per search', label: 'traces added at a time' },
      { value: '4', tag: 'Sync', label: 'tools to pull from and write back to' },
      { value: 'CSV', tag: 'Files', label: 'and JSONL, in and out' },
    ],
    capabilities: [
      { title: 'From traffic', body: 'Search production and add what you find.' },
      { title: 'From files', body: 'CSV or JSONL, mapped to inputs and expected outputs.' },
      {
        title: 'Synced',
        body: 'Pull from Langfuse, LangSmith, Braintrust or Phoenix, and write back.',
      },
      { title: 'Versions', body: 'Pin a version for experiments, so results repeat.' },
    ],
    code: {
      title: 'Turn production traces into test items',
      file: 'terminal',
      body: '# Last week\'s failed support runs, one item per question\ncurl -X POST https://<your-openlit>/api/v1/orgs/$ORG/projects/$PROJECT/datasets/$DATASET/traces \\\n  -H "Authorization: Bearer $OPENLIT_API_KEY" \\\n  -d \'{"from": "2026-12-01T00:00:00Z", "to": "2026-12-08T00:00:00Z",\n       "filters": [{"target": "service", "op": "eq", "value": "support-agent"},\n                   {"target": "status", "op": "eq", "value": "error"}],\n       "limit": 500, "per": "question"}\'',
      note: 'Up to 500 traces a call, added as one new version. Each item links back to its trace, and adding the same trace again changes nothing.',
    },
    library: {
      title: 'Where items come from, and what they hold',
      groups: [
        {
          name: 'Sources',
          items: [
            'Production traces',
            'Sessions',
            'CSV',
            'JSONL',
            'By hand',
            'Langfuse',
            'LangSmith',
            'Braintrust',
            'Phoenix',
          ],
        },
        {
          name: 'Each item',
          items: [
            'Input',
            'Expected output',
            'Metadata',
            'Images and attachments',
            'Link to its trace',
          ],
        },
        {
          name: 'Shapes',
          items: ['Single question', 'Whole conversation', 'Scenario and persona'],
        },
        {
          name: 'Versions',
          items: [
            'Every change a version',
            'Added, changed, removed',
            'Pinned by experiments',
            'JSONL, CSV or Croissant export',
          ],
        },
      ],
    },
    faqs: [
      {
        q: 'How do I build an eval dataset from production traces?',
        a: 'Search your traces in Explore or over the API and add what you find, up to 500 at a time. Each question becomes an item with the conversation before it, linked back to its trace.',
      },
      {
        q: 'How do I version a test dataset?',
        a: 'You don’t have to. Every change makes a new version that lists what was added, changed or removed, and experiments pin the version they ran on.',
      },
      {
        q: 'What is in a dataset item?',
        a: 'Inputs, expected outputs and metadata, plus attachments when you need them.',
      },
      {
        q: 'Can I build datasets from production?',
        a: 'Yes. Add requests from a search, up to 500 at a time.',
      },
      {
        q: 'Which tools can I sync with?',
        a: 'Langfuse, LangSmith, Braintrust and Phoenix, both ways.',
      },
      { q: 'What formats can I import?', a: 'CSV and JSONL, in and out.' },
    ],
    related: ['experiments', 'evaluations', 'topics'],
  },
  {
    slug: 'toolkit',
    name: 'Toolkit',
    section: 'develop',
    icon: 'book-open',
    tone: 'sand',
    title: 'Toolkit: update every AI agent’s skills at once',
    summary:
      'The simplest way to share skills, prompts, rules and MCP servers across all your AI agents: one place, with versions and labels, served to every agent over MCP.',
    line: 'Update every agent’s skills, prompts and rules at once, versioned.',
    hero: { line: 'One kit for every agent.', pixel: 'Ship at once' },
    sub: 'Skills, prompts, rules and MCP servers your agents share, each with versions and labels, served over MCP.',
    play: 'See the same tool reach every agent, then play Tool Toss.',
    shot: {
      title: 'Skills in one place',
      alt: 'OpenLIT Toolkit listing agent skills such as cost review, gateway and evaluations',
    },
    ways: [
      {
        title: 'Write it once',
        body: 'Skills, prompt templates with their model settings, and rules every agent follows.',
      },
      {
        title: 'Version it',
        body: 'Every save is a version. Labels such as production say which one is live.',
      },
      {
        title: 'Serve it',
        body: 'Agents fetch them over MCP with the project’s permissions; apps fetch prompts by name.',
      },
    ],
    stats: [
      { value: 'MCP', tag: 'Served', label: 'to any agent you run' },
      { value: '4', tag: 'Kinds', label: 'skills, prompts, rules, MCP servers' },
      { value: '1', tag: 'Source', label: 'every agent reads from' },
    ],
    capabilities: [
      { title: 'Skills', body: 'SKILL.md and the files it refers to, versioned and shared.' },
      { title: 'Prompts', body: 'Text or chat templates with model settings, fetched by apps.' },
      { title: 'Rules', body: 'What every agent in the project must follow.' },
      { title: 'MCP servers', body: 'The tools agents may use, in one place.' },
    ],
    code: {
      title: 'Call a prompt by name',
      file: 'terminal',
      body: '# The version labeled production answers\ncurl https://<your-openlit>/api/v1/gateway/prompts/refund-reply/chat/completions \\\n  -H "Authorization: Bearer $OPENLIT_API_KEY" \\\n  -d \'{"label": "production", "variables": {"order_id": "A-1042"}}\'',
      note: 'Change the prompt in OpenLIT and every app gets the new version, with no deploy. Labels can split traffic for A/B tests.',
    },
    faqs: [
      {
        q: 'How do I version prompts?',
        a: 'Every save is a new version. Point a label such as production at a version, and move it back to roll back.',
      },
      {
        q: 'What does Toolkit hold?',
        a: 'Skills, prompts, rules and MCP servers, each with versions, labels and tags.',
      },
      { q: 'How do agents get them?', a: 'Over MCP, with the project’s permissions.' },
      { q: 'Can apps fetch prompts?', a: 'Yes, by name and label, with their model settings.' },
      {
        q: 'Can I bring skills from GitHub?',
        a: 'Yes. Pick repositories, branches and files through the GitHub app.',
      },
    ],
    related: ['ai-assistant', 'experiments', 'gateway'],
  },
  {
    slug: 'data-sources',
    name: 'Data sources',
    section: 'develop',
    icon: 'data-source',
    tone: 'lapis',
    title: 'Data sources: AI cost data with zero copies',
    summary:
      'The cheapest way to see AI cost and quality: OpenLIT reads ClickHouse, Grafana Tempo, Prometheus and Loki in place: no copies, no extra storage bill.',
    line: 'Read AI cost and quality where it lives. No copies, no extra storage bill.',
    hero: { line: 'Your data stays put.', pixel: 'Zero copies' },
    sub: 'OpenLIT reads ClickHouse, Tempo, Prometheus and Loki where they are, so nothing is copied or moved.',
    play: 'Watch the pipes lead each store to OpenLIT, then play Hook-Up.',
    shot: {
      title: 'Connect a store',
      alt: 'OpenLIT Data sources with ClickHouse, Loki, Tempo, Prometheus and Phoenix connections',
    },
    ways: [
      {
        title: 'Connect a store',
        body: 'Add ClickHouse, Tempo, Prometheus or Loki with an address and a key.',
      },
      {
        title: 'Query in place',
        body: 'Each question runs as SQL, PromQL, TraceQL or LogQL on the store itself.',
      },
      {
        title: 'Use every feature',
        body: 'Cost, ROI, dashboards and alerts work on every store that can answer them.',
      },
    ],
    stats: [
      { value: '7', tag: 'Stores', label: 'from ClickHouse to PostHog' },
      { value: '0', tag: 'Copies', label: 'of your data made' },
      { value: '4', tag: 'Languages', label: 'SQL, PromQL, TraceQL and LogQL' },
    ],
    capabilities: [
      {
        title: 'ClickHouse',
        body: 'Traces, metrics and logs in SQL, and OpenLIT’s own store too.',
      },
      { title: 'Tempo and Loki', body: 'Traces in TraceQL and logs in LogQL, where they are.' },
      {
        title: 'Prometheus',
        body: 'Metrics from Prometheus, Mimir, Thanos and VictoriaMetrics.',
      },
      {
        title: 'More in Cloud',
        body: 'SigNoz, GreptimeDB and PostHog in Cloud and Enterprise.',
      },
    ],
    library: {
      title: 'Each store, and what it holds',
      groups: [
        { name: 'ClickHouse', items: ['Traces', 'Metrics', 'Logs', 'SQL'] },
        { name: 'Grafana Tempo', items: ['Traces', 'TraceQL'] },
        { name: 'Prometheus', items: ['Metrics', 'PromQL', 'Mimir', 'Thanos', 'VictoriaMetrics'] },
        { name: 'Loki', items: ['Logs', 'LogQL'] },
        {
          name: 'Cloud and Enterprise',
          items: [
            'SigNoz: traces, metrics, logs',
            'GreptimeDB: traces, metrics, logs',
            'PostHog: AI events',
          ],
        },
        {
          name: 'Safe by default',
          items: [
            'Read-only access',
            'Scope on every query',
            'A query queue per store',
            'Short answer cache',
          ],
        },
      ],
    },
    faqs: [
      {
        q: 'Can I use my existing ClickHouse or Prometheus for AI observability?',
        a: 'Yes. Connect it with an address and a read-only key, and OpenLIT queries it in place. Cost, ROI, dashboards and alerts all work on it.',
      },
      {
        q: 'Will OpenLIT overload my store?',
        a: 'No. It queues its own queries, runs at most 8 at once against a store by default, backs off when the store is busy, and caches answers briefly.',
      },
      { q: 'Does OpenLIT copy my data?', a: 'No. It queries your stores where they are.' },
      {
        q: 'What if I don’t run a store?',
        a: 'OpenLIT keeps your data for you in its own ClickHouse.',
      },
      {
        q: 'Which stores are supported?',
        a: 'ClickHouse, Grafana Tempo, Prometheus (with Mimir, Thanos and VictoriaMetrics) and Loki; SigNoz, GreptimeDB and PostHog in Cloud and Enterprise.',
      },
      {
        q: 'What if a store can’t answer a question?',
        a: 'OpenLIT says so plainly. It never quietly asks a different store instead.',
      },
    ],
    related: ['explore', 'dashboards', 'gateway'],
  },
]

export const FEATURE_SECTIONS: { key: Exclude<FeatureSection, 'main'>; label: string }[] = [
  { key: 'monitor', label: 'Monitor' },
  { key: 'evaluate', label: 'Evaluate' },
  { key: 'develop', label: 'Develop' },
]

/** The features' words in a language, by slug (locales/<code>/pages/features.ts); none for English. */
export function featureWords(locale: Locale) {
  return pageWords(locale, 'features', { FEATURE_WORDS: {} as Record<string, FeatureCopy> })
    .FEATURE_WORDS
}

export function getFeature(slug: string) {
  return FEATURES.find((f) => f.slug === slug)
}

/** Each feature's close-up: the one panel that shows its value, cropped from a 2x capture (px). */
const SHOT_SIZE: Record<string, [number, number]> = {
  gateway: [2400, 850],
  'ai-assistant': [856, 1030],
  explore: [956, 1160],
  dashboards: [2370, 1150],
  topics: [1920, 780],
  improvements: [1940, 870],
  alerts: [1920, 880],
  roi: [1920, 1000],
  evaluations: [980, 960],
  experiments: [1920, 1000],
  datasets: [1920, 910],
  toolkit: [2380, 690],
  'data-sources': [1940, 620],
}

/** The close-up of a feature, at two widths, per theme. */
export function featureShot(slug: string, theme: 'dark' | 'light') {
  const base = `/static/images/features/screens/${slug}-${theme}`
  const [w, h] = SHOT_SIZE[slug] ?? [1600, 1000]
  const big = Math.min(w, 1600)
  return {
    src: `${base}-1600.webp`,
    srcSet: `${base}-960.webp ${Math.min(w, 960)}w, ${base}-1600.webp ${big}w`,
    width: big,
    height: Math.round((h * big) / w),
    /** Shown at its own size (half its pixels) at most, so narrow panels don't blow up. */
    maxWidth: Math.round(w / 2),
  }
}

export const FEATURES_UPDATED = '2026-12-24'

/** The /features page's own words. */
export const FEATURES_INDEX = {
  title: 'Features: AI cost, ROI and quality in one place',
  description:
    'Every part of OpenLIT: a gateway for every model, cost and ROI per agent, savings ranked by size, alerts, dashboards, evaluations and experiments.',
  hero: { line: 'See what your AI costs.', pixel: 'Then cut it' },
  sub: 'Thirteen tools that price every AI call, show what it earned and find what to cut.',
  groups: {
    main: 'Start here',
    monitor: 'Monitor',
    evaluate: 'Evaluate',
    develop: 'Develop',
  },
}
