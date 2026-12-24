'use client'

import { useRef } from 'react'
import { BotIcon, CoinsIcon, GaugeIcon, ReceiptIcon, ScaleIcon, TrendingUpIcon } from 'lucide-react'
import { HOME_CTA } from '@/data/home'
import { pageWords } from 'lib/i18n/words'
import type { Locale } from 'lib/i18n/config'
import { ui } from 'lib/i18n/ui'
import { reveal } from '@/components/ui/reveal'
import { WaitlistButton } from '@/components/shell/waitlist'

/*
 * The closing call: a tunnel of grid lines running back to one orange box.
 * The box is dithered orange with a warm glow at its foot, a few tilted
 * icon tiles drifting around it, and a strip of what OpenLIT does scrolling
 * along the bottom. Moving the pointer anywhere over the section leans the
 * box a little towards it (CSS variables, no re-render).
 */

const TILES = [
  { Icon: CoinsIcon, cls: 'left-[7%] top-[14%] -rotate-12 hidden sm:flex' },
  { Icon: ReceiptIcon, cls: 'left-[16%] top-[44%] rotate-6 hidden sm:flex' },
  { Icon: ScaleIcon, cls: 'left-[4%] top-[66%] rotate-18 hidden md:flex' },
  { Icon: GaugeIcon, cls: 'right-[8%] top-[12%] rotate-24 hidden sm:flex' },
  { Icon: TrendingUpIcon, cls: 'right-[17%] top-[46%] -rotate-6 hidden sm:flex' },
  { Icon: BotIcon, cls: 'right-[5%] top-[66%] rotate-[-20deg] hidden md:flex' },
]

/** The tunnel: frames shrinking towards the middle, and lines to the corners. */
function Tunnel() {
  const frames = [0, 1, 2, 3]
  return (
    <svg
      viewBox="0 0 1000 560"
      preserveAspectRatio="none"
      aria-hidden="true"
      className="absolute inset-0 h-full w-full"
    >
      <g fill="none" stroke="var(--fp-line2)" strokeWidth={1} vectorEffect="non-scaling-stroke">
        {frames.map((i) => {
          const t = (i + 1) / 5
          const x = 200 * t
          const y = 120 * t
          return (
            <rect
              key={i}
              x={x}
              y={y}
              width={1000 - 2 * x}
              height={560 - 2 * y}
              vectorEffect="non-scaling-stroke"
            />
          )
        })}
        <path
          d="M0 0 L200 120 M1000 0 L800 120 M0 560 L200 440 M1000 560 L800 440 M500 0 V120 M500 440 V560 M0 280 H200 M800 280 H1000"
          vectorEffect="non-scaling-stroke"
        />
      </g>
    </svg>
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
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const r = e.currentTarget.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5
    const y = (e.clientY - r.top) / r.height - 0.5
    // transform on the box itself: a CSS variable here would inherit, and
    // restyle every tile and strip item on each pointer move.
    el.style.transform = `translate3d(${(x * 18).toFixed(1)}px, ${(y * 12).toFixed(1)}px, 0) rotateX(${(-y * 5).toFixed(2)}deg) rotateY(${(x * 5).toFixed(2)}deg)`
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
      className="relative overflow-hidden bg-fp-bg px-4 py-16 sm:py-24"
    >
      <Tunnel />
      {/* The box rises in once; the tilt on hover lives on the box itself. */}
      <div className="perspective-distant" {...reveal(0)}>
        <div
          ref={box}
          className="cta-box relative mx-auto flex max-w-4xl flex-col overflow-hidden bg-[#fa7904] text-white shadow-[0_30px_80px_-20px_rgba(250,121,4,0.45)]"
        >
          <div aria-hidden="true" className="cta-dots absolute inset-0" />
          <div aria-hidden="true" className="cta-glow absolute inset-x-0 bottom-0 h-2/3" />
          {TILES.map(({ Icon, cls }, i) => (
            <span
              key={i}
              aria-hidden="true"
              className={`cta-tile absolute flex size-12 items-center justify-center border border-dashed border-white/50 bg-white/10 sm:size-14 ${cls}`}
              style={{ animationDelay: `${-i * 1.3}s` }}
            >
              <Icon className="size-5 sm:size-6" strokeWidth={1.5} />
            </span>
          ))}

          <div className="relative flex flex-col items-center px-6 pb-16 pt-14 text-center sm:pb-20 sm:pt-20">
            <h2
              id="cta-title"
              className="max-w-120 text-[clamp(1.9rem,4.6cqi,3.25rem)] font-medium leading-[1.08] tracking-tight"
            >
              {C.title}
            </h2>
            <p className="max-w-120 mt-4 text-[16px] leading-relaxed text-white/90">{C.body}</p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <WaitlistButton
                variant="outline"
                size="lg"
                className="cta-line text-white! w-44 bg-black"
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
    </section>
  )
}
