import Link from 'next/link'
import { ArrowRightIcon, ArrowUpRightIcon } from 'lucide-react'
import type { ReactNode } from 'react'
import { type Feature, featureShot } from '@/data/features'
import { PageHeader } from '@/components/shell/page-header'
import { FeatureIcon } from '@/components/shell/openlit-icons'
import { DOCS_URL } from '@/components/shell/links'
import { Block, Frame, SectionHead } from '@/components/ui/section'
import { StatBand } from '@/components/ui/stat'
import { FaqGrid } from '@/components/ui/faq'
import { reveal } from '@/components/ui/reveal'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { CardLink } from '@/components/ui/card-link'
import { CodeBlock } from '@/components/ui/code-block'
import { SceneHero } from '@/components/ui/hero'
import { stepNumber, Tile, TileBody, TileGrid, TileTitle } from '@/components/ui/tiles'
import { Cube, D1, D2, D3, DitherDefs, DitherIcon, flow, INK } from '@/components/ui/dither'
import { HeroCtas } from '@/components/home/cv-hero-bits'
import CfCta from '@/components/home/cf-cta'
import { hasPixelFont, localePath, type Locale } from 'lib/i18n/config'
import { ui } from 'lib/i18n/ui'
import FeatureScene from './scenes'
import RouteFlow from './route-flow'

/*
 * A feature's page, built as a version of the home page: the hero (the
 * words, the way in, then the feature's own playable pixel scene under them),
 * then one framed column of blocks from the UI library: the real product,
 * how it works, the numbers, what's inside, questions, related features and
 * the closing call. Every word comes from data/features.ts (or its Chinese
 * twin) and lib/i18n/ui.ts.
 */

const GAP = 'pt-[clamp(3.5rem,7cqi,6.5rem)]'

// How it works, in the home page's dithered style: bring it in, set it up, see what it's worth.
const WAY_ICONS: ReactNode[] = [
  <DitherIcon key="in">
    <path d="M8 40 H46" {...flow} />
    <rect x={50} y={22} width={40} height={36} fill={D2} />
    <rect x={50} y={22} width={40} height={36} fill="none" stroke={INK} strokeWidth={1.5} />
    <rect x={60} y={32} width={20} height={4} fill={D1} />
    <rect x={60} y={42} width={12} height={4} fill={D1} />
    <path d="M94 40 H132" {...flow} />
    <rect x={124} y={34} width={12} height={12} fill={INK} />
  </DitherIcon>,
  <DitherIcon key="set">
    {[18, 40, 62].map((y, i) => (
      <g key={y}>
        <path d={`M16 ${y} H124`} stroke={INK} strokeWidth={1.5} />
        <rect x={[36, 84, 58][i]} y={y - 7} width={14} height={14} fill={D1} />
        <rect
          x={[36, 84, 58][i]}
          y={y - 7}
          width={14}
          height={14}
          fill="none"
          stroke={INK}
          strokeWidth={1.5}
        />
      </g>
    ))}
  </DitherIcon>,
  <DitherIcon key="see">
    <path d="M14 74 H126" stroke={INK} strokeWidth={1.5} />
    <Cube x={24} y={52} w={18} h={22} />
    <Cube x={56} y={40} w={18} h={34} />
    <Cube x={88} y={24} w={18} h={50} />
    <rect x={112} y={8} width={14} height={66} fill={D3} />
    <path d="M26 44 L64 30 L98 14 L120 4" {...flow} />
  </DitherIcon>,
]

function Shot({ slug, alt }: { slug: string; alt: string }) {
  const dark = featureShot(slug, 'dark')
  const light = featureShot(slug, 'light')
  const common = {
    width: dark.width,
    height: dark.height,
    loading: 'lazy' as const,
    decoding: 'async' as const,
    sizes: `(min-width: 1280px) ${Math.min(dark.maxWidth, 1152)}px, 92vw`,
  }
  return (
    <figure
      style={{ maxWidth: dark.maxWidth }}
      className="mx-auto w-full overflow-hidden rounded-[6px] border border-fp-line2 bg-fp-surface shadow-[0_24px_60px_-30px_rgba(0,0,0,0.6)]"
    >
      <div
        aria-hidden="true"
        className="flex items-center gap-1.5 border-b border-fp-line px-3 py-2"
      >
        <span className="size-2 rounded-full bg-fp-line2" />
        <span className="size-2 rounded-full bg-fp-line2" />
        <span className="size-2 rounded-full bg-fp-line2" />
      </div>
      {/* One picture per theme; the hidden one is lazy, so it never loads. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        {...common}
        alt={alt}
        src={dark.src}
        srcSet={dark.srcSet}
        className="hidden h-auto w-full dark:block"
      />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        {...common}
        alt={alt}
        src={light.src}
        srcSet={light.srcSet}
        className="block h-auto w-full dark:hidden"
      />
    </figure>
  )
}

export function FeatureCard({ feature: r, locale }: { feature: Feature; locale: Locale }) {
  return (
    <CardLink
      href={localePath(locale, `/features/${r.slug}`)}
      className="group flex flex-col bg-fp-bg p-6 transition-colors hover:bg-fp-surface sm:p-8"
    >
      <span className="flex size-9 items-center justify-center rounded-[4px] bg-[#fa7904] text-[#120c08] [&_svg]:size-4">
        <FeatureIcon name={r.icon} />
      </span>
      <span className="mt-5 flex items-center gap-2 text-[17px] font-medium">
        {r.name}
        <ArrowRightIcon className="size-4 -translate-x-1 opacity-0 transition duration-200 group-hover:translate-x-0 group-hover:opacity-100 rtl:translate-x-1 rtl:group-hover:translate-x-0" />
      </span>
      <span className="mt-2 text-[15px] leading-relaxed text-fp-ink2">{r.line}</span>
    </CardLink>
  )
}

export default function FeaturePage({
  feature: f,
  related,
  locale,
}: {
  feature: Feature
  related: Feature[]
  locale: Locale
}) {
  const t = ui(locale)
  return (
    <div className="cv bg-fp-bg text-fp-ink">
      <PageHeader
        icon={<FeatureIcon name={f.icon} />}
        title={f.name}
        actions={
          <Button
            href={DOCS_URL}
            external
            variant="outline"
            size="sm"
            className="gap-1 rounded-md text-[12px]"
          >
            {t.docs}
            <ArrowUpRightIcon className="size-3.5" />
          </Button>
        }
      />

      {/* Hero: the words and the way in, then the feature's own scene to play with. */}
      <SceneHero
        id="feature-title"
        line={f.hero.line}
        pixel={f.hero.pixel}
        sub={f.sub}
        latin={hasPixelFont(locale)}
        titleClassName="w-full"
        actions={<HeroCtas locale={locale} />}
        scene={<FeatureScene slug={f.slug} locale={locale} label={f.play} />}
      />

      <DitherDefs />
      <Frame>
        {f.routing && (
          <Block className={GAP} labelledBy="routing">
            <SectionHead id="routing" title={f.routing.title} />
            <RouteFlow routing={f.routing} className="mt-12" />
          </Block>
        )}

        <Block className={GAP} labelledBy="in-the-product">
          <SectionHead id="in-the-product" title={f.shot.title} />
          <div className="mx-auto mt-10 max-w-6xl px-5 pb-14 sm:px-8" {...reveal(2)}>
            <Shot slug={f.slug} alt={f.shot.alt} />
          </div>
        </Block>

        <Block className={GAP} labelledBy="how-it-works">
          <SectionHead id="how-it-works" title={t.howItWorks} />
          <TileGrid as="ol" className="mt-12 md:grid-cols-3">
            {f.ways.map((w, i) => (
              <Tile key={w.title}>
                <div className="flex flex-col" {...reveal(i)}>
                  {WAY_ICONS[i]}
                  <TileTitle mark={stepNumber(i + 1)} className="mt-6">
                    {w.title}
                  </TileTitle>
                  <TileBody>{w.body}</TileBody>
                </div>
              </Tile>
            ))}
          </TileGrid>
        </Block>

        {f.code && (
          <Block className={GAP} labelledBy="drop-in">
            <SectionHead id="drop-in" title={f.code.title} />
            <div className="mx-auto mt-10 max-w-3xl px-5 pb-14 sm:px-8" {...reveal(1)}>
              <CodeBlock file={f.code.file} code={f.code.body} />
              <p className="mt-4 text-center text-[14px] leading-relaxed text-fp-ink2">
                {f.code.note}
              </p>
            </div>
          </Block>
        )}

        <Block className={GAP} labelledBy="at-a-glance">
          <SectionHead id="at-a-glance" title={t.atAGlance} />
          <StatBand items={f.stats} className="mt-12 border-t border-fp-line" />
        </Block>

        <Block className={GAP} labelledBy="whats-inside">
          <SectionHead id="whats-inside" title={t.whatsInside} />
          <TileGrid className="mt-12 sm:grid-cols-2 lg:grid-cols-4">
            {f.capabilities.map((c, i) => (
              <Tile key={c.title} {...reveal(i)}>
                <span
                  aria-hidden="true"
                  className="block size-3 bg-[#fa7904] shadow-[3px_3px_0_#7a3a02]"
                />
                <TileTitle className="mt-6">{c.title}</TileTitle>
                <TileBody>{c.body}</TileBody>
              </Tile>
            ))}
          </TileGrid>
        </Block>

        {f.library && (
          <Block className={GAP} labelledBy="library">
            <SectionHead id="library" title={f.library.title} />
            <TileGrid
              as="div"
              className={`mt-12 sm:grid-cols-2 ${f.library.groups.length === 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'}`}
            >
              {f.library.groups.map((g, i) => (
                <Tile as="div" key={g.name} {...reveal(i)}>
                  <TileTitle mark={g.items.length}>{g.name}</TileTitle>
                  <ul className="mt-4 flex flex-wrap gap-1.5">
                    {g.items.map((it) => (
                      <Badge as="li" key={it}>
                        {it}
                      </Badge>
                    ))}
                  </ul>
                </Tile>
              ))}
            </TileGrid>
          </Block>
        )}

        <Block className={GAP} id="faq" labelledBy="faq-title">
          <SectionHead id="faq-title" title={t.questions} />
          <FaqGrid items={f.faqs} className="mt-12 border-t border-fp-line" locale={locale} />
        </Block>

        <Block className={GAP} labelledBy="works-with">
          <SectionHead id="works-with" title={t.worksWellWith} />
          <TileGrid as="div" className="mt-12 sm:grid-cols-3">
            {related.map((r) => (
              <FeatureCard key={r.slug} feature={r} locale={locale} />
            ))}
          </TileGrid>
          <div className="flex justify-center border-t border-fp-line py-6">
            <Link
              href={localePath(locale, '/features')}
              className="hit ease-(--ease-out) relative flex items-center gap-1 rounded-sm text-[14px] text-fp-ink2 outline-none transition-colors duration-150 hover:text-fp-ink focus-visible:ring-2 focus-visible:ring-[#fa7904]/60"
            >
              {t.allFeatures}
              <ArrowRightIcon className="size-4" />
            </Link>
          </div>
        </Block>

        <Block closed label={t.waitlistBlock}>
          <CfCta locale={locale} />
        </Block>
      </Frame>
    </div>
  )
}
