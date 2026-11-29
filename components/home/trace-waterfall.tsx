/**
 * A looping agent trace drawn with CSS: the spans OpenLIT records for one
 * agent run, named with OpenTelemetry GenAI span names. Used as the idle state
 * of the hero harness and as the static fallback for its Rive animation.
 */
import type { CSSProperties } from 'react'

const SPANS = [
  { name: 'invoke_agent support-agent', start: 0, width: 100, depth: 0 },
  { name: 'chat gpt-5-mini', start: 4, width: 30, depth: 1 },
  { name: 'execute_tool search_docs', start: 36, width: 18, depth: 1 },
  { name: 'chat gpt-5-mini', start: 56, width: 31, depth: 1 },
  { name: 'evaluation hallucination', start: 89, width: 11, depth: 1 },
]

export function TraceWaterfall({ caption }: { caption?: string }) {
  return (
    <div className="flex h-full w-full flex-col justify-center gap-4 px-4 py-4 sm:px-8">
      <div aria-hidden className="space-y-2">
        {SPANS.map((span, index) => (
          <div key={`${span.name}-${index}`} className="flex items-center gap-3">
            <span
              className="w-36 shrink-0 truncate font-mono text-[10px] text-stone-500 dark:text-stone-400 sm:w-48 sm:text-[11px]"
              style={{ paddingLeft: `${span.depth * 0.75}rem` }}
            >
              {span.name}
            </span>
            <span className="relative h-2.5 flex-1 rounded-sm bg-stone-100 dark:bg-stone-800/70">
              <span
                className={`trace-bar absolute inset-y-0 rounded-sm ${
                  span.depth === 0 ? 'bg-[#F36C06]/80' : 'bg-[#F36C06]/45'
                }`}
                style={
                  {
                    left: `${span.start}%`,
                    width: `${span.width}%`,
                    '--trace-delay': `${(span.start / 100) * 1.8}s`,
                  } as CSSProperties
                }
              />
            </span>
          </div>
        ))}
      </div>
      {caption ? (
        <p className="text-center text-xs text-stone-400 dark:text-stone-500">{caption}</p>
      ) : null}
    </div>
  )
}
