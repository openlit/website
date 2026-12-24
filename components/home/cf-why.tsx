'use client'

import { useEffect, useRef, useState } from 'react'
import { hasPixelFont, type Locale } from 'lib/i18n/config'
import { words } from 'lib/i18n/words'
import en from '@/locales/en/ui/cf-why'
import { numbers } from 'lib/i18n/numbers'
import { pixelFont } from './pixel-font'
import { Sprite } from './pixel-critters'

/*
 * The line under "Why choose OpenLIT": its ending rolls through what OpenLIT
 * is for. Hovering pauses it and shows the next one peeking above. Holds
 * still under reduced motion.
 */

const reduced = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** Run `tick` every `ms` while `el` is on screen. */
function useTicker(
  el: React.RefObject<HTMLElement | null>,
  ms: number,
  tick: () => void,
  paused = false
) {
  const saved = useRef(tick)
  useEffect(() => {
    saved.current = tick
  })
  const [seen, setSeen] = useState(false)
  useEffect(() => {
    const node = el.current
    if (!node) return
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting))
    io.observe(node)
    return () => io.disconnect()
  }, [el])
  useEffect(() => {
    if (!seen || paused || reduced()) return
    const id = window.setInterval(() => saved.current(), ms)
    return () => window.clearInterval(id)
  }, [seen, paused, ms])
}

/* ─── The words, in every language ──────────────────────────────────────── */

export type Alert = { tag: string; title: string; sub: string }
export type Save = { what: string; where: string; amount: string }
export type Win = { lead: string; money: boolean; base: number; step: number; tail: string }

const COPY = words('cf-why', en)

/* ─── The line under the heading ────────────────────────────────────────── */

export function WhyLine({ locale = 'en' }: { locale?: Locale }) {
  const t = COPY[locale]
  const PHRASES = t.phrases
  const box = useRef<HTMLSpanElement>(null)
  const [i, setI] = useState(0)
  const [hover, setHover] = useState(false)
  useTicker(box, 2800, () => setI((n) => (n + 1) % PHRASES.length), hover)
  const next = (i + 1) % PHRASES.length
  return (
    <span className="inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-1">
      <span>{t.lead}</span>
      <span
        ref={box}
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        className="why-phrase relative inline-block"
      >
        {/* Hovering shows what comes next, peeking above. */}
        <span aria-hidden="true" className="why-peek">
          {PHRASES[next]}
        </span>
        <span key={i} className="why-now">
          {PHRASES[i]}
        </span>
      </span>
    </span>
  )
}

/* ─── The two panels ────────────────────────────────────────────────────── */

/** An otter sat on a line; `className` puts the line (its top) and the side. */
function Perched({ name, className }: { name: 'stressed' | 'chill'; className: string }) {
  return (
    <div className={`absolute z-10 w-[clamp(4.5rem,7.5cqi,6.25rem)] ${className}`}>
      <Sprite name={name} className="absolute bottom-0 left-0 w-full" />
    </div>
  )
}

/** A status chip, the pixel heading and one plain line, for each side. */
function PanelHead({
  side,
  tone,
  body,
  font,
}: {
  side: string
  tone: 'bad' | 'good'
  body: string
  /** The pixel font, or a bold one for scripts it lacks. */
  font: string
}) {
  return (
    <div>
      <p
        className={`${font} text-[10px] uppercase leading-none ${
          tone === 'bad' ? 'text-(--px-bad)' : 'text-(--px-good)'
        }`}
      >
        &gt; {side}
        <span aria-hidden="true" className="why-caret" />
      </p>
      <p className="mt-5 max-w-md text-[17px] leading-relaxed text-fp-ink">{body}</p>
    </div>
  )
}

/** An old OS window: striped title bar with a close box, scanlines inside. */
function RetroWindow({
  name,
  tone,
  children,
}: {
  name: string
  tone: 'bad' | 'good'
  children: React.ReactNode
}) {
  return (
    <div className="mt-auto border-2 border-fp-ink bg-fp-bg shadow-[6px_6px_0_var(--fp-line2)] dark:border-fp-ink3 dark:bg-[#0c0c10] dark:shadow-[6px_6px_0_#000]">
      <div className="flex items-center gap-2 border-b-2 border-fp-ink px-2 py-1.5 dark:border-fp-ink3">
        <span
          aria-hidden="true"
          className="size-3 flex-none border-2 border-fp-ink dark:border-fp-ink3"
        />
        <span aria-hidden="true" className="why-stripes h-2.5 flex-1" />
        <span
          className={`${pixelFont.className} flex-none text-[8px] uppercase leading-none ${
            tone === 'bad' ? 'text-(--px-bad)' : 'text-(--px-good)'
          }`}
        >
          {name}
        </span>
        <span aria-hidden="true" className="why-stripes h-2.5 flex-1" />
      </div>
      <div className="why-crt relative">{children}</div>
    </div>
  )
}

export default function CfWhy({ locale = 'en' }: { locale?: Locale }) {
  const t = COPY[locale]
  const plain = !hasPixelFont(locale)
  const font = plain ? 'font-bold' : pixelFont.className
  const { alerts: ALERTS, saves: SAVES, wins: WINS } = t
  const fmt = numbers(locale)
  const box = useRef<HTMLDivElement>(null)
  const [seen, setSeen] = useState(false)
  // The feed: how many alerts have come in so far.
  const [count, setCount] = useState(3)
  // The counter on the right.
  const [w, setW] = useState(0)
  const [n, setN] = useState(WINS[0].base)
  const ticks = useRef(0)
  // Everything here, CSS loops included, runs only while it's on screen.
  useEffect(() => {
    const node = box.current
    if (!node) return
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting))
    io.observe(node)
    return () => io.disconnect()
  }, [])
  useTicker(box, 2600, () => setCount((c) => c + 1))
  useTicker(box, 140, () => {
    ticks.current += 1
    if (ticks.current % 28 === 0) {
      const nx = (w + 1) % WINS.length
      setW(nx)
      setN(WINS[nx].base)
    } else {
      setN((v) => v + Math.ceil(Math.random() * WINS[w].step))
    }
  })
  const win = WINS[w]
  // The newest four, newest first.
  const feed = Array.from({ length: 4 }, (_, i) => {
    const k = count - i
    return { k, ...ALERTS[((k % ALERTS.length) + ALERTS.length) % ALERTS.length] }
  })

  return (
    <div
      ref={box}
      className={`relative grid grid-cols-[minmax(0,1fr)] gap-px bg-fp-line lg:grid-cols-2 ${seen ? '' : 'why-off'}`}
    >
      {/* Without */}
      <div className="relative flex flex-col gap-8 bg-fp-bg px-6 py-10 sm:px-10 sm:py-12">
        <Perched name="stressed" className="start-[4%] top-0" />
        <PanelHead tone="bad" side={t.without} body={t.withoutBody} font={font} />
        <RetroWindow name="ai-budget.log" tone="bad">
          <p className="flex items-center justify-between border-b border-fp-line px-4 py-2 font-mono text-[11px] uppercase tracking-[0.12em] text-fp-ink3">
            <span>{t.channel}</span>
            <span className="text-(--px-bad)">{t.unread(count + 9)}</span>
          </p>
          <ul
            aria-label={t.withoutList}
            className="h-76 sm:h-68 divide-y divide-fp-line overflow-hidden"
          >
            {feed.map((a, i) => (
              <li
                key={a.k}
                className={`flex items-start gap-3 px-4 py-3 ${i === 0 ? 'why-in' : ''}`}
                style={{ opacity: 1 - i * 0.18 }}
              >
                <span
                  className={`${plain ? 'text-[10px] font-bold' : `${pixelFont.className} text-[7px]`} mt-0.5 w-10 flex-none py-1 text-center leading-none ${
                    a.tag.startsWith('P')
                      ? 'bg-[#e5484d] text-white'
                      : 'border border-fp-line2 text-fp-ink2'
                  }`}
                >
                  {a.tag}
                </span>
                <span className="min-w-0">
                  <span className="block text-[14px] font-medium leading-snug text-fp-ink sm:truncate">
                    {a.title}
                  </span>
                  <span className="block text-[13px] text-fp-ink3 sm:truncate">{a.sub}</span>
                </span>
              </li>
            ))}
          </ul>
        </RetroWindow>
      </div>

      {/* With */}
      <div className="relative flex flex-col gap-8 bg-fp-bg px-6 py-10 sm:px-10 sm:py-12">
        <Perched name="chill" className="end-[4%] top-0" />
        <PanelHead tone="good" side={t.withSide} body={t.withBody} font={font} />
        <RetroWindow name="roi.exe" tone="good">
          <p className="flex items-center gap-2 overflow-hidden whitespace-nowrap border-b border-fp-line px-4 py-2 text-[13px] text-fp-ink2">
            <span aria-hidden="true" className="text-(--px-good)">
              ✓
            </span>
            <span key={w} className="why-win inline-flex items-center gap-1.5">
              {win.lead}
              <span
                className={`${pixelFont.className} text-(--px-orange) text-[0.8em] tabular-nums`}
              >
                {win.money ? fmt.usd(n) : fmt.int(n)}
              </span>
              {win.tail}
            </span>
          </p>
          <ul aria-label={t.withList} className="min-h-68 divide-y divide-fp-line">
            {SAVES.map((x) => (
              <li key={x.what} className="flex items-center gap-3 px-4 py-3">
                <span
                  aria-hidden="true"
                  className="flex size-5 flex-none items-center justify-center bg-[#c6f24e] text-[11px] text-[#120c08]"
                >
                  ✓
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[14px] font-medium leading-snug text-fp-ink sm:truncate">
                    {x.what}
                  </span>
                  <span className="block truncate font-mono text-[12px] text-fp-ink3">
                    {x.where}
                  </span>
                </span>
                <span className={`${pixelFont.className} text-(--px-good) flex-none text-[10px]`}>
                  {x.amount}
                </span>
              </li>
            ))}
          </ul>
        </RetroWindow>
      </div>
    </div>
  )
}
