import type { CSSProperties } from 'react'
import { cn } from 'lib/utils'
import { MarkedWord } from '@/components/common/marker-underline'
import AnimateInView from '@/components/common/animate-in-view'

/** Per-element animation delay for the .a-* motion classes. */
const d = (ms: number) => ({ '--d': `${ms}ms` }) as CSSProperties

const mockPanel =
  'rounded-md border border-stone-200 bg-white dark:border-stone-700 dark:bg-stone-950'
const mockChip =
  'rounded bg-stone-200/80 px-1.5 py-0.5 text-[9px] font-medium text-stone-600 dark:bg-stone-800 dark:text-stone-300'

type Feature = {
  title: string
  description: string
  href: string
  visual: 'observe' | 'evals' | 'prompts' | 'openground' | 'agents' | 'vault' | 'cost'
}

const FEATURES: Feature[] = [
  {
    title: 'LLM tracing',
    description:
      'OpenTelemetry LLM tracing for every call, tool, and retrieval. Filter by user, session, cost, latency, or metadata.',
    href: 'https://docs.openlit.io/latest/openlit/observability/telemetry',
    visual: 'observe',
  },
  {
    title: 'LLM evaluation',
    description:
      'LLM evaluation with LLM-as-a-judge, heuristics, or human review on production traffic or experiments.',
    href: 'https://docs.openlit.io/latest/openlit/evaluations/llm-as-a-judge',
    visual: 'evals',
  },
  {
    title: 'Prompt management',
    description:
      'Prompt Hub for prompt management and versioning. Deploy and roll back prompts without shipping app code.',
    href: 'https://docs.openlit.io/latest/openlit/prompts-experiments/prompt-hub/overview',
    visual: 'prompts',
  },
  {
    title: 'Model comparison',
    description:
      'OpenGround model comparison playground. Test prompts on real inputs and compare LLMs side by side.',
    href: 'https://docs.openlit.io/latest/openlit/prompts-experiments/openground/overview',
    visual: 'openground',
  },
  {
    title: 'AI agent monitoring',
    description:
      'AI agent monitoring for coding agents and tool loops. See tools, cost, and outcomes in one view.',
    href: 'https://docs.openlit.io/latest/openlit/coding-agents/setup-and-configure',
    visual: 'agents',
  },
  {
    title: 'API key management',
    description:
      'Vault for LLM API key management. Store and rotate OpenAI, Anthropic, and other secrets outside app code.',
    href: 'https://docs.openlit.io/latest/openlit/developer-resources/vault/overview',
    visual: 'vault',
  },
  {
    title: 'Cost & latency',
    description:
      'Track spend, latency, and quality for AI workloads so you can improve cost and speed with real data.',
    href: 'https://docs.openlit.io/latest/openlit/costs/overview',
    visual: 'cost',
  },
]

function ObserveVisual() {
  return (
    <div className="space-y-1.5">
      <div className="a-fade-up truncate rounded-md bg-stone-900 px-2.5 py-1.5 font-mono text-[10px] text-stone-200 dark:bg-black">
        <span className="text-stone-500">$</span> pip install openlit
        <span className="text-stone-600"> · </span>
        <span className="text-stone-400">openlit.init()</span>
      </div>
      {[
        { label: 'chat.completion', duration: '1.82s' },
        { label: 'tool.retrieve', duration: '0.64s' },
        { label: 'agent.step', duration: '0.41s' },
      ].map((row, i) => (
        <div
          key={row.label}
          className={cn('a-fade-left flex items-center gap-2 px-2 py-1.5', mockPanel)}
          style={d(250 + i * 220)}
        >
          <span className="relative flex h-1.5 w-1.5 shrink-0">
            <span
              className="a-ping absolute inset-0 rounded-full bg-brandPrimary opacity-0"
              style={d(1300 + i * 800)}
            />
            <span className="relative h-1.5 w-1.5 rounded-full bg-brandPrimary" />
          </span>
          <span className="min-w-0 truncate text-[10px] font-medium text-stone-700 dark:text-stone-200">
            {row.label}
          </span>
          <span
            className="a-fade ml-auto shrink-0 text-[9px] tabular-nums text-stone-400"
            style={d(500 + i * 220)}
          >
            {row.duration}
          </span>
        </div>
      ))}
      <div className="flex flex-wrap gap-1">
        {['$0.012', '1.2k tok', 'ok'].map((chip, i) => (
          <span key={chip} className={cn('a-pop', mockChip)} style={d(1000 + i * 90)}>
            {chip}
          </span>
        ))}
      </div>
    </div>
  )
}

function EvalsVisual() {
  return (
    <div className="space-y-1.5">
      <div
        className={cn(
          'a-fade-up',
          mockPanel,
          'px-2 py-1.5 text-center text-[10px] font-medium text-stone-600 dark:text-stone-300'
        )}
      >
        LLM execution
      </div>
      <div className="a-grow-y mx-auto h-3 w-px bg-stone-300 dark:bg-stone-600" style={d(250)} />
      <div className={cn('a-fade-up', mockPanel, 'p-2')} style={d(400)}>
        <p className="mb-1.5 text-[9px] font-semibold uppercase tracking-wide text-stone-500 dark:text-stone-400">
          Evaluators
        </p>
        <div className="space-y-1.5">
          {[
            { label: 'Accuracy', value: '87%', width: '87%' },
            { label: 'Relevance', value: '92%', width: '92%' },
            { label: 'Safety', value: 'pass', width: '100%' },
          ].map((row, i) => (
            <div key={row.label}>
              <div className="mb-0.5 flex items-center justify-between text-[9px] text-stone-600 dark:text-stone-300">
                <span>{row.label}</span>
                <span className="a-fade font-medium" style={d(1100 + i * 180)}>
                  {row.value}
                </span>
              </div>
              <div className="h-1 rounded-full bg-stone-100 dark:bg-stone-800">
                <div
                  className="a-grow-x h-1 rounded-full bg-brandPrimary/50"
                  style={{ width: row.width, ...d(650 + i * 180) }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="flex flex-wrap gap-1">
        {['Latency · 412ms', 'Cost · $0.004'].map((tag, i) => (
          <span key={tag} className={cn('a-pop', mockChip)} style={d(1500 + i * 90)}>
            {tag}
          </span>
        ))}
      </div>
    </div>
  )
}

function PromptsVisual() {
  return (
    <div className="space-y-1.5">
      <div className="a-fade-up rounded-md border border-brandPrimary/30 bg-white p-2 ring-1 ring-brandPrimary/15 dark:bg-stone-950">
        <div className="mb-1 flex items-center justify-between gap-2">
          <p className="text-[9px] font-semibold uppercase tracking-wide text-stone-500 dark:text-stone-400">
            support-agent
          </p>
          <span
            className="a-pop rounded bg-brandPrimary/10 px-1.5 py-0.5 text-[8px] font-medium text-brandPrimary"
            style={d(1200)}
          >
            v3 · prod
          </span>
        </div>
        <p className="font-mono text-[9px] leading-relaxed text-stone-600 dark:text-stone-300">
          You are a helpful support agent. Answer using the docs context:{' '}
          <span className="text-brandPrimary">{'{{context}}'}</span>
        </p>
        <p className="mt-1 font-mono text-[9px] leading-relaxed text-stone-500 dark:text-stone-400">
          Keep answers under 120 words. Cite sources when possible.
        </p>
      </div>
      <div className="grid grid-cols-2 gap-1.5">
        <div className={cn('a-fade-up', mockPanel, 'px-2 py-1.5')} style={d(250)}>
          <p className="text-[8px] uppercase tracking-wide text-stone-400">Variables</p>
          <p className="mt-0.5 font-mono text-[9px] text-stone-600 dark:text-stone-300">
            {'{{context}}'}
          </p>
          <p className="font-mono text-[9px] text-stone-600 dark:text-stone-300">
            {'{{user_name}}'}
          </p>
        </div>
        <div className={cn('a-fade-up', mockPanel, 'px-2 py-1.5')} style={d(350)}>
          <p className="text-[8px] uppercase tracking-wide text-stone-400">Deploy</p>
          <p className="mt-0.5 text-[9px] font-medium text-stone-600 dark:text-stone-300">
            prod · staging
          </p>
          <p className="text-[9px] text-stone-400">rollback ready</p>
        </div>
      </div>
      <div className="flex items-center gap-1.5">
        {['v1', 'v2', 'v3'].map((v, i) => (
          <div
            key={v}
            className={cn(
              'a-pop',
              mockPanel,
              'px-2 py-1 text-center',
              i === 2 && 'border-brandPrimary/40'
            )}
            style={d(550 + i * 200)}
          >
            <p className="text-[9px] font-semibold text-stone-700 dark:text-stone-200">{v}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

function OpengroundVisual() {
  return (
    <div className="space-y-1.5">
      <div className="a-fade-up rounded-md border border-stone-200 bg-stone-100 px-2 py-1 text-[9px] text-stone-500 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-400">
        Prompt: Summarize this support ticket…
      </div>
      <div className="grid grid-cols-2 gap-2">
        {[
          { model: 'fable', latency: '1.1s', cost: '$0.003' },
          { model: 'Sol', latency: '0.8s', cost: '$0.002' },
        ].map((item, i) => {
          // Sol answers faster (0.8s vs 1.1s), so its output lines finish first.
          const lineStep = item.model === 'Sol' ? 160 : 260
          return (
            <div
              key={item.model}
              className={cn('a-fade-up', mockPanel, 'p-2')}
              style={d(200 + i * 100)}
            >
              <p className="mb-1.5 text-[10px] font-semibold text-stone-700 dark:text-stone-200">
                {item.model}
              </p>
              <div className="space-y-1">
                <div
                  className="a-grow-x h-1 rounded bg-stone-200 dark:bg-stone-700"
                  style={d(500)}
                />
                <div
                  className="a-grow-x h-1 w-4/5 rounded bg-stone-200 dark:bg-stone-700"
                  style={d(500 + lineStep)}
                />
                <div
                  className="a-grow-x h-1 w-3/5 rounded bg-stone-100 dark:bg-stone-800"
                  style={d(500 + lineStep * 2)}
                />
              </div>
              <div
                className="a-fade mt-2 flex justify-between text-[8px] text-stone-400"
                style={d(900 + lineStep * 2)}
              >
                <span>{item.latency}</span>
                <span>{item.cost}</span>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

function AgentsVisual() {
  return (
    <div className="space-y-1.5">
      {['planner', 'tool.call', 'writer'].map((step, i) => (
        <div
          key={step}
          className={cn('a-step flex items-center gap-2 px-2 py-1.5', mockPanel)}
          style={{ ...d(i * 200), '--d-loop': `${1600 + i * 1200}ms` } as CSSProperties}
        >
          <span className="flex h-4 w-4 items-center justify-center rounded bg-stone-100 text-[8px] font-bold text-stone-500 dark:bg-stone-800 dark:text-stone-300">
            {i + 1}
          </span>
          <span className="text-[10px] font-medium text-stone-600 dark:text-stone-300">{step}</span>
          <span className="ml-auto h-1.5 w-8 overflow-hidden rounded-full bg-brandPrimary/15">
            <span
              className="a-grow-x block h-full w-full rounded-full bg-brandPrimary/50"
              style={d(500 + i * 500)}
            />
          </span>
        </div>
      ))}
      <div className="flex gap-1.5">
        {['$0.18', '3 tools'].map((chip, i) => (
          <span key={chip} className={cn('a-pop', mockChip)} style={d(1700 + i * 90)}>
            {chip}
          </span>
        ))}
      </div>
    </div>
  )
}

function VaultVisual() {
  return (
    <div className="space-y-1.5">
      {['OPENAI_API_KEY', 'ANTHROPIC_KEY', 'DB_URL'].map((key, i) => (
        <div
          key={key}
          className={cn('a-fade-left flex items-center gap-2 px-2 py-1.5', mockPanel)}
          style={d(i * 180)}
        >
          <span className="flex h-3 w-3 items-center justify-center rounded border border-stone-300 bg-stone-50 dark:border-stone-600 dark:bg-stone-800">
            <span
              className="a-pop block h-1.5 w-1.5 rounded-[1px] bg-brandPrimary/70"
              style={d(700 + i * 180)}
            />
          </span>
          <span className="truncate font-mono text-[9px] text-stone-600 dark:text-stone-300">
            {key}
          </span>
          <span
            className="a-fade ml-auto font-mono text-[9px] tracking-widest text-stone-400"
            style={d(400 + i * 180)}
          >
            ••••
          </span>
        </div>
      ))}
      <div className="flex gap-1.5">
        {['AES-256', 'rotated 2d ago'].map((chip, i) => (
          <span key={chip} className={cn('a-pop', mockChip)} style={d(1300 + i * 90)}>
            {chip}
          </span>
        ))}
      </div>
    </div>
  )
}

function CostVisual() {
  return (
    <div className="space-y-1.5">
      <div className={cn(mockPanel, 'relative min-h-[5rem] p-2')}>
        <svg viewBox="0 0 160 64" className="h-16 w-full" aria-hidden>
          <path
            d="M0 48 C20 46, 30 40, 45 36 C60 32, 70 44, 85 28 C100 12, 115 18, 130 22 C145 26, 155 20, 160 16 L160 64 L0 64 Z"
            fill="rgba(243,108,6,0.12)"
            className="a-fade"
            style={d(1000)}
          />
          <path
            d="M0 48 C20 46, 30 40, 45 36 C60 32, 70 44, 85 28 C100 12, 115 18, 130 22 C145 26, 155 20, 160 16"
            fill="none"
            stroke="rgba(243,108,6,0.55)"
            strokeWidth="1.5"
            pathLength={1}
            className="a-draw"
            style={d(150)}
          />
        </svg>
        <div
          className="a-pop absolute right-2 top-2 rounded-md border border-stone-200 bg-white px-1.5 py-1 dark:border-stone-700 dark:bg-stone-950"
          style={d(1400)}
        >
          <p className="text-[9px] font-semibold text-stone-700 dark:text-stone-200">218 traces</p>
          <p className="text-[8px] text-stone-400">$12.40</p>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-1.5">
        {[
          { label: 'p95 latency', value: '842ms' },
          { label: 'avg cost', value: '$0.057' },
        ].map((stat, i) => (
          <div
            key={stat.label}
            className={cn('a-fade-up', mockPanel, 'px-2 py-1.5')}
            style={d(300 + i * 100)}
          >
            <p className="text-[8px] uppercase tracking-wide text-stone-400">{stat.label}</p>
            <p className="text-[10px] font-semibold text-stone-700 dark:text-stone-200">
              {stat.value}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}

function FeatureVisual({ kind }: { kind: Feature['visual'] }) {
  switch (kind) {
    case 'observe':
      return <ObserveVisual />
    case 'evals':
      return <EvalsVisual />
    case 'prompts':
      return <PromptsVisual />
    case 'openground':
      return <OpengroundVisual />
    case 'agents':
      return <AgentsVisual />
    case 'vault':
      return <VaultVisual />
    case 'cost':
      return <CostVisual />
  }
}

export default function PlatformFeatures() {
  return (
    <section className="w-full bg-white px-4 py-16 dark:bg-stone-950 md:py-20">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-stone-900 dark:text-stone-50 md:text-4xl">
            Agent <MarkedWord>observability</MarkedWord> for every LLM call, tool call, and agent
            step
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-stone-600 dark:text-stone-300 md:text-lg">
            OpenLIT is an open-source agent observability platform that traces every LLM call, tool
            call, MCP request, and agent step with OpenTelemetry. One self-hosted, Apache-2.0
            platform covers LLM tracing, cost and token tracking, agent evals, guardrails, prompt
            management, and model comparison, from prototype to production.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-12">
          {FEATURES.map((feature, index) => (
            <a
              key={feature.title}
              href={feature.href}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                'group relative flex h-full flex-col gap-4 overflow-hidden rounded-xl border border-stone-200 bg-white p-4 transition hover:border-brandPrimary/40 hover:shadow-[0_8px_24px_-16px_rgba(28,25,23,0.35)] dark:border-stone-800 dark:bg-stone-950 dark:hover:border-orange-400/40 sm:p-5',
                index < 3 ? 'lg:col-span-4' : 'lg:col-span-3'
              )}
            >
              <div className="flex items-start justify-between gap-2">
                <h3 className="text-base font-semibold text-stone-900 group-hover:text-brandPrimary dark:text-stone-50 dark:group-hover:text-orange-300">
                  {feature.title}
                </h3>
                <span
                  aria-hidden
                  className="mt-0.5 text-stone-300 transition group-hover:translate-x-0.5 group-hover:text-brandPrimary dark:text-stone-600"
                >
                  ↗
                </span>
              </div>
              <p className="line-clamp-3 text-sm leading-relaxed text-stone-600 dark:text-stone-300">
                {feature.description}
              </p>
              <AnimateInView
                delayMs={(index < 3 ? index : index - 3) * 120}
                className="pointer-events-none mt-auto overflow-hidden rounded-lg border border-stone-100 bg-stone-50 p-3 dark:border-stone-800 dark:bg-stone-900"
              >
                <FeatureVisual kind={feature.visual} />
              </AnimateInView>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
