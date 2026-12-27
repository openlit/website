'use client'

import { Badge } from '@/components/ui/badge'
import { Tabs, TabsList, TabsPanel, TabsTab } from '@/components/ui/tabs'
import type { FeatureCopy } from '@/data/features'
import { cn } from 'lib/utils'

/*
 * How the Gateway picks who answers a call: a tab for each way (by
 * complexity, by weight, on failure, on budget), its words on one side and a
 * call going through a route to its targets on the other. Every panel is in
 * the server HTML. The packets on the lines move with transform only
 * (.rt-packet in tailwind.css) and hold still under reduced motion.
 */

type Routing = NonNullable<FeatureCopy['routing']>
type Target = { model: string; provider: string; state: 'answers' | 'out' | 'waits' }

/**
 * The example routes behind the Gateway's routing tabs, in the tabs' order:
 * each target's model, its provider, and whether it answers the call, is
 * passed over (down, or out of budget) or waits.
 */
const FLOWS: Target[][] = [
  [
    { model: 'claude-haiku', provider: 'Anthropic', state: 'answers' },
    { model: 'claude-sonnet', provider: 'Anthropic', state: 'waits' },
    { model: 'claude-opus', provider: 'Anthropic', state: 'waits' },
  ],
  [
    { model: 'gpt-4o', provider: 'OpenAI', state: 'answers' },
    { model: 'claude-sonnet', provider: 'Anthropic', state: 'answers' },
    { model: 'gemini-pro', provider: 'Vertex AI', state: 'waits' },
  ],
  [
    { model: 'claude-sonnet', provider: 'Anthropic', state: 'out' },
    { model: 'claude-sonnet', provider: 'Bedrock', state: 'answers' },
    { model: 'gpt-4o', provider: 'Azure OpenAI', state: 'waits' },
  ],
  [
    { model: 'claude-opus', provider: 'Anthropic', state: 'out' },
    { model: 'claude-haiku', provider: 'Anthropic', state: 'answers' },
  ],
]

/** A route's name is code, the same in every language. */
const ROUTE = 'openlit/support'

const STATE: Record<Target['state'], { row: string; mark: string; note: string }> = {
  answers: {
    row: 'border-[#fa7904] bg-fp-surface',
    mark: 'bg-[#fa7904] shadow-[2px_2px_0_#7a3a02]',
    note: 'font-medium text-fp-ink',
  },
  out: {
    row: 'border-dashed border-fp-line2',
    mark: 'bg-[#ef4444]',
    note: 'text-(--rt-out)',
  },
  waits: { row: 'border-fp-line2', mark: 'bg-fp-line2', note: 'text-fp-ink2' },
}

/** The line between two steps: across on wide screens, down on phones. */
function Line({ on = true }: { on?: boolean }) {
  return (
    <span
      className={cn(
        'relative block h-7 w-px shrink-0 self-center overflow-hidden sm:h-px sm:w-10 lg:w-12',
        on ? 'bg-[#fa7904]' : 'bg-fp-line2'
      )}
    >
      {on ? <span className="rt-packet absolute bg-fp-ink" /> : null}
    </span>
  )
}

function Flow({
  app,
  call,
  notes,
  targets,
}: {
  app: string
  call: string
  notes: string[]
  targets: Target[]
}) {
  return (
    <div
      dir="ltr"
      className="order-first flex w-full flex-col items-stretch sm:flex-row sm:items-center lg:order-none"
    >
      <div className="min-w-0 border border-fp-line2 bg-fp-bg p-3 sm:w-36 sm:shrink-0">
        <p className="text-[12px] text-fp-ink2" dir="auto">
          {app}
        </p>
        <p className="mt-1.5 text-[14px] leading-snug" dir="auto">
          {call}
        </p>
      </div>
      <Line />
      <div className="border border-[#fa7904] bg-fp-bg p-3 text-center sm:w-36 sm:shrink-0">
        <p className="text-[14px] font-medium">OpenLIT</p>
        <p className="mt-1 font-mono text-[12px] text-fp-ink2">{ROUTE}</p>
      </div>
      <Line />
      <ul className="flex min-w-0 flex-1 flex-col gap-2">
        {targets.map((t, i) => (
          <li
            key={`${t.model}-${t.provider}`}
            className={cn('flex items-center gap-3 border px-3 py-2.5', STATE[t.state].row)}
          >
            <span aria-hidden="true" className={cn('size-2.5 shrink-0', STATE[t.state].mark)} />
            <span className="min-w-0 flex-1">
              <span className="block truncate font-mono text-[13px]">{t.model}</span>
              <span className="block text-[12px] text-fp-ink2">{t.provider}</span>
            </span>
            <span
              dir="auto"
              className={cn('max-w-[45%] text-end text-[13px] leading-tight', STATE[t.state].note)}
            >
              {notes[i]}
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function RouteFlow({
  routing,
  className,
}: {
  routing: Routing
  className?: string
}) {
  return (
    <Tabs defaultValue="0" className={cn('border-t border-fp-line', className)}>
      <TabsList
        aria-label={routing.title}
        className="grid grid-cols-2 gap-px border-b border-fp-line bg-fp-line lg:grid-cols-4"
      >
        {routing.modes.map((m, i) => (
          <TabsTab
            key={m.tab}
            value={String(i)}
            className="min-h-12 bg-fp-bg px-3 py-3 text-[15px] text-fp-ink2 hover:text-fp-ink focus-visible:ring-inset aria-selected:bg-fp-surface aria-selected:font-medium aria-selected:text-fp-ink aria-selected:shadow-[inset_0_-2px_0_#fa7904]"
          >
            {m.tab}
          </TabsTab>
        ))}
      </TabsList>
      {/* All in one cell and on the same rows, so neither the box nor the drawing moves between tabs. */}
      <div className="grid grid-rows-[auto_auto] lg:grid-rows-1">
        {routing.modes.map((m, i) => (
          <TabsPanel
            key={m.tab}
            value={String(i)}
            keepSpace
            className="rt-panel grid grid-rows-subgrid items-start gap-8 px-5 py-10 [grid-area:1/1/span_2] sm:px-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-12 lg:py-14 lg:[grid-area:1/1]"
          >
            <div>
              <h3 className="text-balance text-[20px] font-medium leading-snug">{m.title}</h3>
              <p className="mt-3 text-pretty text-[15px] leading-relaxed text-fp-ink2">{m.body}</p>
              {m.plans ? <Badge className="mt-5 inline-block">{m.plans}</Badge> : null}
            </div>
            <Flow app={routing.app} call={m.call} notes={m.targets} targets={FLOWS[i]} />
          </TabsPanel>
        ))}
      </div>
    </Tabs>
  )
}
