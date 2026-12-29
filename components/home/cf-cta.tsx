'use client'

import { useRef } from 'react'
import { prefersReducedMotion } from 'lib/motion'
import { BotIcon, CoinsIcon, GaugeIcon, ReceiptIcon, ScaleIcon, TrendingUpIcon } from 'lucide-react'
import { HOME_CTA } from '@/data/home'
import { pageWords } from 'lib/i18n/words'
import type { Locale } from 'lib/i18n/config'
import { ui } from 'lib/i18n/ui'
import { reveal } from '@/components/ui/reveal'
import { WaitlistButton } from '@/components/shell/waitlist'

/*
 * The closing call: a web of grid lines running back to one orange box. The
 * web's margin (--gx, --gy on .cta-web) is also the box's, so its last frame
 * is the box's own edge and its corners lead to the box's corners at every
 * width; both shrink together. The box is dithered orange with a warm glow at
 * its foot, tilted icon tiles in mirrored pairs either side of the words, and
 * a strip of what OpenLIT does scrolling along the bottom. Moving the pointer
 * over the section tilts the box about its centre (no re-render).
 */

const TILES = [
  { Icon: CoinsIcon, cls: 'left-[5cqi] top-[12%] -rotate-12' },
  { Icon: GaugeIcon, cls: 'right-[5cqi] top-[12%] rotate-12' },
  { Icon: ReceiptIcon, cls: 'left-[2cqi] top-[39%] rotate-6 @4xl:left-[7cqi]' },
  { Icon: TrendingUpIcon, cls: 'right-[2cqi] top-[39%] -rotate-6 @4xl:right-[7cqi]' },
  { Icon: ScaleIcon, cls: 'left-[4cqi] top-[66%] rotate-18' },
  { Icon: BotIcon, cls: 'right-[4cqi] top-[66%] -rotate-18' },
]

/** How far in each frame sits: 0 is the section's edge, 1 the box's. */
const FRAMES = [0.25, 0.5, 0.75, 1]

const CORNERS = [
  { at: 'left-0 top-0', d: 'M0 0L100 100' },
  { at: 'right-0 top-0', d: 'M100 0L0 100' },
  { at: 'left-0 bottom-0', d: 'M0 100L100 0' },
  { at: 'right-0 bottom-0', d: 'M100 100L0 0' },
]

/** The web: frames closing in on the box, and lines to its corners and sides. */
function Web() {
  return (
    <div aria-hidden="true" className="absolute inset-0">
      {FRAMES.map((t) => (
        <span
          key={t}
          className="absolute border border-fp-line2"
          style={{ inset: `calc(var(--gy) * ${t}) calc(var(--gx) * ${t})` }}
        />
      ))}
      {CORNERS.map(({ at, d }) => (
        <svg
          key={at}
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className={`h-(--gy) w-(--gx) absolute ${at}`}
        >
          <path d={d} fill="none" stroke="var(--fp-line2)" vectorEffect="non-scaling-stroke" />
        </svg>
      ))}
      <span className="h-(--gy) absolute left-1/2 top-0 w-px -translate-x-1/2 bg-fp-line2" />
      <span className="h-(--gy) absolute bottom-0 left-1/2 w-px -translate-x-1/2 bg-fp-line2" />
      <span className="w-(--gx) absolute left-0 top-1/2 h-px -translate-y-1/2 bg-fp-line2" />
      <span className="w-(--gx) absolute right-0 top-1/2 h-px -translate-y-1/2 bg-fp-line2" />
    </div>
  )
}

export default function CfCta({ locale = 'en' }: { locale?: Locale }) {
  const C = pageWords(locale, 'home', { HOME_CTA }).HOME_CTA
  const STRIP = C.strip
  const box = useRef<HTMLDivElement>(null)
  const lean = (e: React.PointerEvent<HTMLElement>) => {
    const el = box.current
    if (!el || e.pointerType === 'touch') return
    // The lean is motion: none for visitors who ask for less.
    if (prefersReducedMotion()) return
    const r = e.currentTarget.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5
    const y = (e.clientY - r.top) / r.height - 0.5
    // transform on the box itself: a CSS variable here would inherit, and
    // restyle every tile and strip item on each pointer move.
    el.style.transform = `rotateX(${(-y * 5).toFixed(2)}deg) rotateY(${(x * 5).toFixed(2)}deg)`
  }
  const rest = () => {
    const el = box.current
    if (!el) return
    el.style.removeProperty('transform')
  }

  return (
    <section
      aria-labelledby="cta-title"
      data-loop
      onPointerMove={lean}
      onPointerLeave={rest}
      className="@container overflow-hidden bg-fp-bg"
    >
      <div className="cta-web px-(--gx) py-(--gy) relative">
        <Web />
        {/* The box rises in once; the tilt on hover lives on the box itself. */}
        <div className="perspective-distant" {...reveal(0)}>
          <div
            ref={box}
            className="cta-box relative flex flex-col overflow-hidden bg-[#fa7904] text-white shadow-[0_30px_80px_-20px_rgba(250,121,4,0.45)]"
          >
            <div aria-hidden="true" className="cta-dots absolute inset-0" />
            <div aria-hidden="true" className="cta-glow absolute inset-x-0 bottom-0 h-2/3" />
            {TILES.map(({ Icon, cls }, i) => (
              <span
                key={i}
                aria-hidden="true"
                className={`cta-tile @xl:flex absolute hidden size-[clamp(2.25rem,5.5cqi,3.5rem)] items-center justify-center border border-dashed border-white/50 bg-white/10 ${cls}`}
                style={{ animationDelay: `${-i * 1.3}s` }}
              >
                <Icon className="size-[42%]" strokeWidth={1.5} />
              </span>
            ))}

            <div className="@xl:px-22 @4xl:pb-20 @4xl:pt-20 relative flex flex-col items-center px-5 pb-16 pt-14 text-center">
              <h2
                id="cta-title"
                className="max-w-120 text-balance text-[clamp(1.9rem,4.6cqi,3.25rem)] font-medium leading-[1.08] tracking-tight"
              >
                {C.title}
              </h2>
              <p className="max-w-120 mt-4 text-[16px] leading-relaxed text-white/90">{C.body}</p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <WaitlistButton
                  variant="outline"
                  size="lg"
                  ring
                  // Black in both themes, so its hover corners are always light.
                  className="text-white! w-44 bg-black hover:[--mark:rgb(255_255_255/0.7)]"
                >
                  {C.waitlist}
                </WaitlistButton>
              </div>
            </div>

            {/* What it does, scrolling past. */}
            <div className="relative overflow-hidden border-t border-white/30 bg-[#c25400] py-3">
              <ul aria-label={ui(locale).measures} className="cta-strip flex w-max gap-10 pr-10">
                {[...STRIP, ...STRIP].map((s, i) => (
                  <li
                    key={i}
                    aria-hidden={i >= STRIP.length}
                    className="flex items-center gap-2.5 whitespace-nowrap text-[14px] text-white/95"
                  >
                    <span aria-hidden="true" className="size-1.5 bg-white" />
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
