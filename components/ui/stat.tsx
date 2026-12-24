import type { CSSProperties } from 'react'
import { cn } from 'lib/utils'
import { pixelFont } from '@/components/home/pixel-font'

/** The pixel font has no Chinese: such tags are set in bold instead. */
/** Letters the pixel font doesn't have. */
const CJK = /[\u0600-\u06ff\u0750-\u077f\u1e00-\u1eff\u3040-\u30ff\u3400-\u9fff\uac00-\ud7af]/
import { reveal } from './reveal'
import { stepNumber } from './tiles'

/*
 * Big numbers in a row, as retro readouts: a numbered tag, the figure in the
 * pixel font, a segmented meter (for percentages), and what it measures.
 * A description list, so the label and the figure stay paired for screen
 * readers, crawlers and agents (the label comes first in the markup; the
 * figure is drawn first).
 */

export type StatItem = {
  /** The figure as shown: "47%", "3x", "$0". */
  value: string
  /** What the figure measures, in a few words. */
  label: string
  /** A short pixel tag above the figure: "ROI", "Cost". */
  tag?: string
  /** 0 to 100: fills the meter. Leave out for figures that aren't a share. */
  meter?: number
}

const SEGMENTS = 20

export function StatBand({ items, className }: { items: StatItem[]; className?: string }) {
  return (
    <dl
      className={cn(
        'grid grid-cols-[minmax(0,1fr)] divide-y divide-fp-line sm:grid-cols-3 sm:divide-x sm:divide-y-0',
        className
      )}
    >
      {items.map((s, i) => {
        const lit = s.meter === undefined ? 0 : Math.round((s.meter / 100) * SEGMENTS)
        return (
          <div
            key={s.label}
            {...reveal(i)}
            className="flex flex-col-reverse justify-end px-6 py-10 sm:px-10 sm:py-12"
          >
            <dt className="mt-5 max-w-[17rem] text-[15px] leading-snug text-fp-ink2">{s.label}</dt>
            <dd className="flex flex-col">
              <span
                aria-hidden="true"
                className={`${pixelFont.className} text-(--px-orange) flex items-center gap-2 text-[9px] uppercase leading-none`}
              >
                {stepNumber(i + 1)}
                {s.tag && (
                  <span
                    className={`text-fp-ink3 ${CJK.test(s.tag) ? 'font-sans text-[11px] font-bold' : ''}`}
                  >
                    / {s.tag}
                  </span>
                )}
              </span>
              <span
                className={`${CJK.test(s.value) ? 'font-sans font-bold' : pixelFont.className} pixel-shadow mt-5 text-[clamp(2.75rem,5.5cqi,4.5rem)] leading-none tracking-normal text-fp-ink sm:text-[min(clamp(2.75rem,5.5cqi,4.5rem),calc((31cqi-5rem)/var(--letters)))]`}
                // Beside others, a long figure shrinks to its column: a pixel letter is 1em wide.
                style={{ '--letters': s.value.length } as CSSProperties}
              >
                {s.value}
              </span>
              {s.meter !== undefined && (
                <span aria-hidden="true" className="mt-6 flex gap-[3px]">
                  {Array.from({ length: SEGMENTS }, (_, n) => (
                    <span
                      key={n}
                      className={cn(
                        'h-3 flex-1',
                        n < lit ? 'bg-[#fa7904]' : 'border border-dashed border-fp-line2'
                      )}
                    />
                  ))}
                </span>
              )}
            </dd>
          </div>
        )
      })}
    </dl>
  )
}
