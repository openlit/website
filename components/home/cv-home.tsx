import type { ReactNode } from 'react'
import { Block, Frame, SectionHead } from '@/components/ui/section'
import { StatBand } from '@/components/ui/stat'
import { reveal } from '@/components/ui/reveal'
import { FaqGrid } from '@/components/ui/faq'
import { Cube, D1, D2, D3, DitherDefs, DitherIcon, flow, INK } from '@/components/ui/dither'
import { HOME_FAQ, HOME_HERO, HOME_PILLARS, HOME_SECTIONS, HOME_STATS } from '@/data/home'
import { pageWords } from 'lib/i18n/words'
import { hasPixelFont, type Locale } from 'lib/i18n/config'
import { words } from 'lib/i18n/words'
import en from '@/locales/en/ui/cv-home'
import { ui } from 'lib/i18n/ui'
import RiverScene, { NightSky } from './river-scene'
import { HeroCtas, HeroStars, OnboardPill } from './cv-hero-bits'
import { pixelFont } from './pixel-font'
import TrustedRetro from './trusted-retro'
import CfWhy, { WhyLine } from './cf-why'
import RoiMonitor from './roi-monitor'
import CfTeam from './cf-team'
import CfCta from './cf-cta'

/*
 * The home page: the river hero and the trusted-by board, then one framed
 * column of blocks from the UI library (components/ui). Every word comes
 * from data/home.ts (locales/<code>/pages/home.ts for the other languages), which also feeds the metadata,
 * JSON-LD and /index.md.
 */

const DATA = { HOME_HERO, HOME_SECTIONS, HOME_STATS, HOME_PILLARS, HOME_FAQ }

const COPY = words('cv-home', en)

// The three ways in, drawn in the team section's dithered style.
const PILLAR_ICONS: ReactNode[] = [
  // Bring your data: the store you already have, calls flowing in.
  <DitherIcon key="data">
    <path d="M8 40 H42" {...flow} />
    <Cube x={78} y={46} w={44} h={12} />
    <Cube x={78} y={28} w={44} h={12} />
    <Cube x={78} y={10} w={44} h={12} />
    <path d="M114 40 H136" {...flow} />
  </DitherIcon>,
  // Or instrument in minutes: one line in a code window.
  <DitherIcon key="sdk">
    <rect x={20} y={8} width={100} height={64} fill={D3} />
    <rect x={20} y={8} width={100} height={64} fill="none" stroke={INK} strokeWidth={1.5} />
    <rect x={20} y={8} width={100} height={10} fill={D1} />
    <path d="M32 34 L40 40 L32 46" stroke={INK} strokeWidth={2} fill="none" />
    <rect x={46} y={38} width={44} height={4} fill={D1} />
    <rect x={94} y={36} width={4} height={8} fill={INK} />
    <rect x={32} y={54} width={28} height={4} fill={D2} />
  </DitherIcon>,
  // We measure the value: bars climbing to an ROI mark.
  <DitherIcon key="value">
    <path d="M14 74 H126" stroke={INK} strokeWidth={1.5} />
    {[
      [22, 56, D3],
      [44, 46, D3],
      [66, 34, D2],
      [88, 22, D2],
    ].map(([x, y, f]) => (
      <rect
        key={x as number}
        x={x as number}
        y={y as number}
        width={14}
        height={74 - (y as number)}
        fill={f as string}
      />
    ))}
    <rect x={110} y={8} width={14} height={66} fill={D1} />
    <path d="M24 46 L50 36 L72 24 L94 12 L114 2" {...flow} />
  </DitherIcon>,
]
const GAP = 'pt-[clamp(3.5rem,7cqi,6.5rem)]'

export default function CvHome({ locale = 'en' }: { locale?: Locale }) {
  const {
    HOME_HERO: HERO,
    HOME_SECTIONS: S,
    HOME_STATS: STATS,
    HOME_PILLARS: PILLARS,
    HOME_FAQ: FAQ,
  } = pageWords(locale, 'home', DATA)
  const C = COPY[locale]
  return (
    <div className="cv bg-fp-bg text-fp-ink">
      {/* Hero: onboarding pill, the words, the way in; the river under them, to play with.
          On a landscape screen, one screen tall (under the 48px top bar): the words take what
          they need, the river the rest. Portrait, the river keeps its own shape under the words. */}
      <section
        aria-labelledby="home-title"
        data-loop
        className="landscape:max-h-256 landscape:min-h-152 relative isolate flex flex-col overflow-hidden landscape:h-[calc(100svh-3rem)]"
      >
        <NightSky />
        <div className="cv-px mx-auto flex w-full max-w-[1400px] flex-col items-center pt-[clamp(1.5rem,3.5cqi,3.25rem)] text-center">
          <div className="fp-rise">
            <OnboardPill locale={locale} />
          </div>
          <h1
            id="home-title"
            className="cv-h1 fp-rise text-[clamp(1.375rem,var(--fit),2.5rem)]! sm:text-[clamp(2.25rem,4.3cqi,4rem)]! mt-5 w-full"
            style={
              {
                animationDelay: '50ms',
                // English is 25 letters; a longer line in another language gets smaller type.
                '--fit': `${Math.min(7.6, 190 / HERO.line.length).toFixed(2)}cqi`,
              } as React.CSSProperties
            }
          >
            {/* Each line on one line, a phone's included: the size follows the width there. */}
            <span className="block whitespace-nowrap">{HERO.line}</span>{' '}
            <span
              className={`${hasPixelFont(locale) ? `${pixelFont.className} [word-spacing:-0.4em]` : 'font-bold'} pixel-shadow mt-[0.35em] block whitespace-nowrap text-[0.92em] uppercase leading-none tracking-normal`}
            >
              {HERO.pixel}
            </span>
          </h1>
          <p
            className="fp-rise mt-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-[13px] leading-6 text-fp-ink2 sm:text-[16px]"
            style={{ animationDelay: '100ms' }}
          >
            <HeroStars locale={locale} />
          </p>
          <div className="fp-rise mt-6 flex justify-center" style={{ animationDelay: '150ms' }}>
            <HeroCtas locale={locale} />
          </div>
        </div>
        <div className="mt-[clamp(1rem,2cqi,1.75rem)] min-h-0 flex-1">
          <RiverScene locale={locale} />
        </div>
      </section>

      <TrustedRetro locale={locale} />

      <DitherDefs />
      <Frame>
        {/* Cost per agent run: the definition, then a run priced on the monitor */}
        <Block className={GAP} labelledBy="cost-per-run">
          <SectionHead id="cost-per-run" {...S.monitor} />
          <div className="mx-auto mt-10 max-w-6xl px-5 pb-14 sm:px-8" {...reveal(3)}>
            <RoiMonitor locale={locale} />
          </div>
        </Block>

        {/* Three ways in */}
        <Block label={C.pillars}>
          <ul className="grid gap-px bg-fp-line md:grid-cols-3">
            {PILLARS.map((p, i) => {
              return (
                <li key={p.title} className="bg-fp-bg px-6 py-8 sm:px-8">
                  <div className="flex flex-col" {...reveal(i)}>
                    {PILLAR_ICONS[i]}
                    <h3 className="mt-6 text-[17px] font-medium">{p.title}</h3>
                    <p className="mt-1.5 text-[15px] leading-relaxed text-fp-ink2">{p.body}</p>
                  </div>
                </li>
              )
            })}
          </ul>
        </Block>

        {/* The numbers, large */}
        <Block className={GAP} labelledBy="by-the-numbers">
          <SectionHead id="by-the-numbers" {...S.stats} />
          <StatBand items={STATS} className="mt-12 border-t border-fp-line" />
        </Block>

        {/* Why */}
        <Block className={GAP} labelledBy="why-openlit">
          <SectionHead id="why-openlit" {...S.why} sub={<WhyLine locale={locale} />} />
          <div className="mt-12 border-t border-fp-line" {...reveal(3)}>
            <CfWhy locale={locale} />
          </div>
        </Block>

        {/* For every team */}
        <Block className={GAP} labelledBy="for-every-team">
          <SectionHead id="for-every-team" {...S.team} />
          <div className="mt-12 border-t border-fp-line">
            <CfTeam locale={locale} />
          </div>
        </Block>

        {/* Questions */}
        <Block className={GAP} id="faq" labelledBy="faq-title">
          <SectionHead id="faq-title" {...S.faq} />
          <FaqGrid items={FAQ} className="mt-12 border-t border-fp-line" locale={locale} />
        </Block>

        {/* The closing call */}
        <Block closed label={ui(locale).waitlistBlock}>
          <CfCta locale={locale} />
        </Block>
      </Frame>
    </div>
  )
}
