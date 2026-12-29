import type { ReactNode } from 'react'
import { NightSky } from '@/components/home/river-scene'
import { pixelFont } from '@/components/home/pixel-font'
import { hasPixelFont, type Locale } from 'lib/i18n/config'

/* Pieces the compare index and the comparison pages share. */

/** The home page's hero: night sky, a big title with a pixel line, a sub, and actions. */
export function CompareHero({
  id,
  title,
  pixel,
  sub,
  locale,
  long,
  children,
}: {
  id: string
  /** A long, search-shaped title: set smaller so it holds to two lines. */
  long?: boolean
  title: ReactNode
  pixel: string
  sub: ReactNode
  locale: Locale
  children?: ReactNode
}) {
  return (
    <section
      aria-labelledby={id}
      className="relative isolate overflow-hidden bg-fp-bg pb-[clamp(3rem,6cqi,5rem)] text-fp-ink"
    >
      <NightSky />
      <div className="cv-px mx-auto flex w-full max-w-[1400px] flex-col items-center pt-[clamp(2rem,4.5cqi,4rem)] text-center">
        <h1
          id={id}
          className="cv-h1 fp-rise text-[clamp(1.375rem,7.2cqi,2.5rem)]! sm:text-[clamp(2.25rem,4.3cqi,4rem)]!"
        >
          <span
            className={
              long
                ? 'mx-auto block max-w-[24em] text-balance text-[0.6em] leading-[1.15]'
                : 'block text-balance'
            }
          >
            {title}
          </span>{' '}
          <span
            className={`${hasPixelFont(locale) ? `${pixelFont.className} [word-spacing:-0.4em]` : 'font-bold'} pixel-shadow mt-[0.35em] block whitespace-nowrap text-[0.92em] uppercase leading-none tracking-normal`}
          >
            {pixel}
          </span>
        </h1>
        <p
          className="fp-rise mt-5 max-w-[44rem] text-pretty text-[15px] leading-relaxed text-fp-ink2 sm:text-[17px]"
          style={{ animationDelay: '60ms' }}
        >
          {sub}
        </p>
        {children ? (
          <div
            className="fp-rise mt-8 flex flex-wrap justify-center gap-3"
            style={{ animationDelay: '120ms' }}
          >
            {children}
          </div>
        ) : null}
      </div>
    </section>
  )
}
