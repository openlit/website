'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'
import { pixelFont } from '@/components/home/pixel-font'
import { Tabs, TabsList, TabsPanel, TabsTab } from '@/components/ui/tabs'
import { cn } from 'lib/utils'

/*
 * The big two-sided switch on /pricing: Cloud | Self-hosted. The library's
 * Tabs (UI SDK: arrow keys, Home and End, and an agent can choose a side by
 * name), drawn as a chunky pixel toggle whose orange knob slides under the
 * chosen side (transform only, 200ms, the site's ease-out; still under
 * reduced motion). Both panels stay in the server HTML; the other one is
 * hidden. #self-hosted in the address opens that side, and choosing a side
 * keeps the address in step, so a link can point at either.
 */

type Side = 'cloud' | 'self'
const HASH = '#self-hosted'

/** A 10 by 8 pixel cloud and a 10 by 10 server rack, in the current colour. */
function CloudIcon() {
  const rows = ['...####...', '..######..', '.########.', '##########', '##########', '.########.']
  return <Pixels rows={rows} w={10} />
}
function RackIcon() {
  const rows = [
    '##########',
    '#........#',
    '#.##.....#',
    '##########',
    '#........#',
    '#.##.....#',
    '##########',
  ]
  return <Pixels rows={rows} w={10} />
}
function Pixels({ rows, w }: { rows: string[]; w: number }) {
  return (
    <svg
      viewBox={`0 0 ${w} ${rows.length}`}
      aria-hidden="true"
      shapeRendering="crispEdges"
      className="h-4 w-auto shrink-0 sm:h-5"
    >
      {rows.flatMap((r, y) =>
        [...r].map((c, x) =>
          c === '#' ? (
            <rect key={`${x}-${y}`} x={x} y={y} width={1} height={1} fill="currentColor" />
          ) : null
        )
      )}
    </svg>
  )
}

export default function PlanSwitch({
  label,
  cloud,
  self,
  cloudPanel,
  selfPanel,
  latin,
}: {
  label: string
  cloud: { name: string; note: string }
  self: { name: string; note: string }
  cloudPanel: ReactNode
  selfPanel: ReactNode
  /** The names are in the pixel font only in languages it has letters for. */
  latin: boolean
}) {
  const [side, setSide] = useState<Side>('cloud')
  const panels = useRef<HTMLDivElement>(null)
  const first = useRef(true)

  // A panel shown later never scrolled in: its cards appear with it (the panel rises in).
  useEffect(() => {
    if (first.current) {
      first.current = false
      return
    }
    panels.current
      ?.querySelectorAll<HTMLElement>(`[data-plans="${side}"] [data-reveal]`)
      .forEach((el) => {
        el.dataset.shown = ''
      })
  }, [side])

  useEffect(() => {
    const read = () => setSide(window.location.hash === HASH ? 'self' : 'cloud')
    read()
    window.addEventListener('hashchange', read)
    return () => window.removeEventListener('hashchange', read)
  }, [])

  // The compare table below shows the same side's columns (data-compare in tailwind.css).
  useEffect(() => {
    document.documentElement.dataset.planSide = side
    return () => {
      delete document.documentElement.dataset.planSide
    }
  }, [side])

  const choose = (s: Side) => {
    setSide(s)
    const url = `${window.location.pathname}${window.location.search}${s === 'self' ? HASH : ''}`
    window.history.replaceState(window.history.state, '', url)
  }

  const items: { id: Side; text: { name: string; note: string }; icon: ReactNode }[] = [
    { id: 'cloud', text: cloud, icon: <CloudIcon /> },
    { id: 'self', text: self, icon: <RackIcon /> },
  ]

  return (
    <Tabs value={side} onValueChange={(v) => v && choose(v as Side)} loop={false}>
      <div className="px-5">
        <TabsList
          aria-label={label}
          className="relative mx-auto grid w-full max-w-[38rem] grid-cols-2 border-[3px] border-fp-ink bg-fp-surface p-1.5 shadow-[5px_5px_0_rgba(15,15,19,0.22)] dark:border-[#2b2e38] dark:bg-[#0b0b10] dark:shadow-[5px_5px_0_#000]"
        >
          {/* The knob: a pixel block with a lit top edge and a dark lip. */}
          <span
            aria-hidden="true"
            className={cn(
              'ease-(--ease-out) pointer-events-none absolute inset-y-1.5 start-1.5 w-[calc(50%-0.375rem)] bg-[#fa7904] shadow-[inset_0_3px_0_#ff9d2e,inset_0_-5px_0_#c0471c] transition-transform duration-200 motion-reduce:transition-none',
              side === 'self' && 'translate-x-full rtl:-translate-x-full'
            )}
          />
          {items.map(({ id, text, icon }) => {
            const on = side === id
            return (
              <TabsTab
                key={id}
                value={id}
                className={cn(
                  'relative z-10 flex min-h-[4.25rem] flex-col items-center justify-center gap-1.5 px-2 py-3 focus-visible:ring-offset-2 focus-visible:ring-offset-fp-surface sm:min-h-[5.25rem]',
                  on ? 'text-[#120c08]' : 'text-fp-ink2 hover:text-fp-ink'
                )}
              >
                <span className="flex items-center gap-2.5">
                  {icon}
                  <span
                    className={cn(
                      'leading-none',
                      latin
                        ? `${pixelFont.className} text-[13px] uppercase sm:text-[17px]`
                        : 'text-[17px] font-bold sm:text-[20px]'
                    )}
                  >
                    {text.name}
                  </span>
                </span>
                <span
                  className={cn(
                    'text-[12px] leading-none sm:text-[13px]',
                    on ? 'text-[#3d1c00]' : 'text-fp-ink3'
                  )}
                >
                  {text.note}
                </span>
              </TabsTab>
            )
          })}
        </TabsList>
      </div>
      <div ref={panels}>
        <TabsPanel value="cloud" keepMounted data-plans="cloud" className="fp-rise">
          {cloudPanel}
        </TabsPanel>
        <TabsPanel value="self" keepMounted data-plans="self" className="fp-rise">
          {selfPanel}
        </TabsPanel>
      </div>
    </Tabs>
  )
}
