'use client'

import { Collapsible, CollapsiblePanel, CollapsibleTrigger } from '@ui-sdk/react/collapsible'
import { cn } from 'lib/utils'
import { pixelFont } from '@/components/home/pixel-font'
import { reveal } from './reveal'
import { stepNumber } from './tiles'
import type { Locale } from 'lib/i18n/config'
import { ui } from 'lib/i18n/ui'

/*
 * Questions as cards (UI SDK's Collapsible), so an agent can open an answer
 * by its question. Each question is an h3, and closed answers stay in the
 * page (hidden until found), so search engines, answer engines and the
 * browser's find in page all read them.
 */

export type FaqItem = { q: string; a: string }

export function FaqGrid({
  items,
  className,
  locale = 'en',
}: {
  items: FaqItem[]
  className?: string
  locale?: Locale
}) {
  const t = ui(locale)
  return (
    <div
      className={cn(
        'grid grid-cols-[minmax(0,1fr)] gap-5 px-5 py-12 sm:grid-cols-2 sm:px-8 lg:grid-cols-3',
        className
      )}
    >
      {items.map(({ q, a }, i) => (
        <div key={q} className="self-start" {...reveal(i)}>
          <Collapsible className="group border border-fp-line2 bg-fp-surface transition-colors hover:border-fp-ink3 data-[open]:border-fp-ink3">
            <h3 className="flex min-h-[calc(2lh+1.25rem)] items-start gap-3 px-5 pt-5 text-[16px] leading-snug">
              <span
                aria-hidden="true"
                className={`${pixelFont.className} text-(--px-orange) mt-1 shrink-0 text-[9px] leading-none`}
              >
                {stepNumber(i + 1)}
              </span>
              <span className="text-[16px] font-normal leading-snug text-fp-ink">{q}</span>
            </h3>
            <div className="p-5">
              <CollapsibleTrigger
                aria-label={`${t.answer}: ${q}`}
                className="hit ease-(--ease-out) relative flex h-10 w-full items-center justify-between border border-dashed border-fp-line2 bg-fp-bg px-3 text-[14px] text-fp-ink2 outline-none transition-[color,transform] duration-150 hover:text-fp-ink focus-visible:ring-2 focus-visible:ring-[#fa7904]/60 active:scale-[0.97]"
              >
                <span className="group-data-[open]:hidden">{t.showAnswer}</span>
                <span className="hidden group-data-[open]:inline">{t.hideAnswer}</span>
                <span
                  aria-hidden="true"
                  className={`${pixelFont.className} text-[10px] leading-none`}
                >
                  <span className="group-data-[open]:hidden">+</span>
                  <span className="hidden group-data-[open]:inline">-</span>
                </span>
              </CollapsibleTrigger>
            </div>
            <CollapsiblePanel hiddenUntilFound>
              <p className="px-5 pb-5 text-[15px] leading-relaxed text-fp-ink2">{a}</p>
            </CollapsiblePanel>
          </Collapsible>
        </div>
      ))}
    </div>
  )
}
