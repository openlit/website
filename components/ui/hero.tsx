import type { ReactNode } from 'react'
import { cn } from 'lib/utils'
import { NightSky } from '@/components/home/river-scene'
import { pixelFont } from '@/components/home/pixel-font'

/*
 * A page's hero, as the home page draws it: the words and the way in, then
 * the page's own playable pixel scene under them. Day in light mode, night in dark.
 * Used by the feature pages, /pricing and /about-us. The h1 is the page's
 * heading: its line, then a short phrase in the pixel font (bold where the
 * pixel font has no letters, as in Chinese).
 */
export function SceneHero({
  id,
  line,
  pixel,
  sub,
  latin,
  actions,
  scene,
  titleClassName,
}: {
  /** The h1's id; the section is named by it. */
  id: string
  line: ReactNode
  /** The phrase drawn in the pixel font. */
  pixel: ReactNode
  sub: ReactNode
  /** Whether the pixel font has letters for this language. */
  latin: boolean
  /** The way in (HeroCtas). */
  actions: ReactNode
  /** The playable scene; it fills the rest of the screen. */
  scene: ReactNode
  titleClassName?: string
}) {
  return (
    <section
      aria-labelledby={id}
      data-loop
      className="relative isolate flex min-h-[calc(100svh-5.5rem)] flex-col overflow-hidden bg-fp-bg text-fp-ink"
    >
      <NightSky />
      <div className="cv-px mx-auto flex w-full max-w-[1400px] flex-1 flex-col items-center justify-center pt-[clamp(2rem,4.5cqi,4rem)] text-center sm:flex-none sm:justify-start">
        <h1
          id={id}
          className={cn(
            'cv-h1 fp-rise text-[clamp(1.375rem,7.2cqi,2.5rem)]! sm:text-[clamp(2.25rem,4.3cqi,4rem)]!',
            titleClassName
          )}
        >
          <span className="block text-balance">{line}</span>{' '}
          <span
            className={`${latin ? `${pixelFont.className} [word-spacing:-0.4em]` : 'font-bold'} pixel-shadow mt-[0.35em] block whitespace-nowrap text-[0.92em] uppercase leading-none tracking-normal`}
          >
            {pixel}
          </span>
        </h1>
        <p
          className="fp-rise mt-5 max-w-[38rem] text-pretty text-[15px] leading-relaxed text-fp-ink2 sm:text-[17px]"
          style={{ animationDelay: '60ms' }}
        >
          {sub}
        </p>
        <div className="fp-rise mt-7 flex justify-center" style={{ animationDelay: '120ms' }}>
          {actions}
        </div>
      </div>
      <div className="mt-[clamp(1rem,2cqi,2rem)] flex aspect-[5/3] flex-none flex-col sm:aspect-auto sm:min-h-[20rem] sm:flex-1">
        {scene}
      </div>
    </section>
  )
}
