import dynamic from 'next/dynamic'
import type { ReactNode } from 'react'
import { BookOpenIcon, StarIcon } from 'lucide-react'
import { ABOUT } from '@/data/about'
import { pageWords } from 'lib/i18n/words'
import siteMetadata from '@/data/siteMetadata'
import { DOCS_URL } from '@/components/shell/links'
import { Block, Frame, SectionHead } from '@/components/ui/section'
import { Button } from '@/components/ui/button'
import { GithubIcon } from '@/components/ui/brand-icons'
import { reveal } from '@/components/ui/reveal'
import { SceneHero } from '@/components/ui/hero'
import { stepNumber, Tile, TileBody, TileGrid, TileTitle } from '@/components/ui/tiles'
import { Cube, D1, D2, D3, DitherDefs, DitherIcon, flow, INK } from '@/components/ui/dither'
import { HeroCtas } from '@/components/home/cv-hero-bits'
import { pixelFont } from '@/components/home/pixel-font'
import CfCta from '@/components/home/cf-cta'
import { AboutNumbers, Contributors } from '@/components/about/live'
import { PixelArt } from '@/components/pricing/emblem'
import { hasPixelFont, type Locale } from 'lib/i18n/config'
import { ui } from 'lib/i18n/ui'

/*
 * /about-us, built like a feature page: a hero with its own playable scene
 * (the otters building OpenLIT's tower), then one framed column of blocks:
 * the mission, the story, the numbers, what we believe, the people, how to
 * join, and the closing call. Every word comes from data/about.ts (or its
 * Chinese twin).
 */

const TownScene = dynamic(() => import('@/components/about/town-scene'))

const GAP = 'pt-[clamp(3.5rem,7cqi,6.5rem)]'

// The story in three dithered drawings: calls in the dark, then a platform, then value climbing.
const STORY_ICONS: ReactNode[] = [
  <DitherIcon key="start">
    <rect x={10} y={14} width={50} height={52} fill={D3} />
    <rect x={10} y={14} width={50} height={52} fill="none" stroke={INK} strokeWidth={1.5} />
    <rect x={22} y={30} width={26} height={4} fill={D1} />
    <rect x={22} y={42} width={16} height={4} fill={D1} />
    <path d="M64 40 H100" {...flow} />
    <rect x={104} y={26} width={28} height={28} fill="none" stroke={INK} strokeWidth={1.5} />
    <rect x={114} y={34} width={8} height={12} fill={INK} />
    <rect x={116} y={50} width={4} height={2} fill={INK} />
  </DitherIcon>,
  <DitherIcon key="built">
    <Cube x={70} y={44} w={72} h={14} />
    <Cube x={46} y={22} w={22} h={18} />
    <Cube x={92} y={22} w={22} h={18} />
    <Cube x={70} y={8} w={22} h={24} />
    <path d="M8 30 H34" {...flow} />
    <path d="M106 30 H134" {...flow} />
  </DitherIcon>,
  <DitherIcon key="next">
    <path d="M14 74 H126" stroke={INK} strokeWidth={1.5} />
    {[
      [22, 58, D3],
      [46, 46, D2],
      [70, 32, D2],
      [94, 18, D1],
    ].map(([x, y, f]) => (
      <rect
        key={x as number}
        x={x as number}
        y={y as number}
        width={16}
        height={74 - (y as number)}
        fill={f as string}
      />
    ))}
    <path d="M24 50 L54 38 L78 24 L102 10 L124 2" {...flow} />
    <rect x={116} y={2} width={10} height={10} fill={INK} />
  </DitherIcon>,
]

/** What we believe, one pixel badge each: a ticked receipt, a locked box, a key, a crowd. */
const VALUE_ART = [
  [
    '.kkkkkkkk.',
    '.kwwwwwwk.',
    '.kwggggwk.',
    '.kwwwwwlk.',
    '.kwgggllk.',
    '.kwlwllwk.',
    '.kwllwwwk.',
    '.kwwwwwwk.',
    '.kwkwkwkk.',
    '.kk.k.k.k.',
  ],
  [
    '...kkkk...',
    '..kssssk..',
    '..ks..sk..',
    '..ks..sk..',
    '.kkkkkkkk.',
    '.kyyyyyyk.',
    '.kyyYYyyk.',
    '.kyyYYyyk.',
    '.kYYYYYYk.',
    '.kkkkkkkk.',
  ],
  [
    '..kkk.....',
    '.koOok....',
    '.kO.ok....',
    '.koook....',
    '..kokk....',
    '...kok....',
    '...kookk..',
    '...kok....',
    '...kookk..',
    '....kk....',
  ],
  [
    '..kk..kk..',
    '.kbbkkBBk.',
    '.kbbkkBBk.',
    '..kk..kk..',
    '.kbbkkBBk.',
    'kbbbbkBBBk',
    'kbbbbkBBBk',
    'kkkkkkkkkk',
    '..........',
    '..........',
  ],
]

export default function AboutUsContent({ locale = 'en' }: { locale?: Locale }) {
  const t = pageWords(locale, 'about', { ABOUT }).ABOUT
  const latin = hasPixelFont(locale)
  return (
    <div className="cv bg-fp-bg text-fp-ink">
      {/* Hero: the words and the way in, then the town to play with. */}
      <SceneHero
        id="about-title"
        line={t.hero.line}
        pixel={t.hero.pixel}
        sub={t.hero.sub}
        latin={latin}
        actions={<HeroCtas locale={locale} />}
        scene={<TownScene locale={locale} label={t.hero.play} />}
      />

      <DitherDefs />
      <Frame>
        <Block className={GAP} labelledBy="mission-title">
          <SectionHead id="mission-title" title={t.mission.title} />
          <div className="mx-auto mt-10 max-w-3xl px-5 pb-16 text-center sm:px-8" {...reveal(2)}>
            <span
              aria-hidden="true"
              className={`${pixelFont.className} text-(--px-orange) block text-[28px] leading-none`}
            >
              &ldquo;
            </span>
            <p className="cv-lead mt-4 text-balance text-fp-ink">{t.mission.body}</p>
          </div>
        </Block>

        <Block className={GAP} labelledBy="story-title">
          <SectionHead id="story-title" title={t.story.title} />
          <TileGrid as="ol" className="mt-12 md:grid-cols-3">
            {t.story.chapters.map((c, i) => (
              <Tile key={c.title}>
                <div className="flex flex-col" {...reveal(i)}>
                  {STORY_ICONS[i]}
                  <TileTitle mark={stepNumber(i + 1)} className="mt-6">
                    {c.title}
                  </TileTitle>
                  <TileBody>{c.body}</TileBody>
                </div>
              </Tile>
            ))}
          </TileGrid>
        </Block>

        <Block className={GAP} labelledBy="numbers-title">
          <SectionHead id="numbers-title" title={t.numbers.title} />
          <AboutNumbers locale={locale} />
        </Block>

        <Block className={GAP} labelledBy="values-title">
          <SectionHead id="values-title" title={t.values.title} />
          <TileGrid className="mt-12 sm:grid-cols-2 lg:grid-cols-4">
            {t.values.items.map((v, i) => (
              <Tile key={v.title} {...reveal(i)}>
                <PixelArt rows={VALUE_ART[i]} className="size-10" />
                <TileTitle className="mt-6">{v.title}</TileTitle>
                <TileBody>{v.body}</TileBody>
              </Tile>
            ))}
          </TileGrid>
        </Block>

        <Block className={GAP} labelledBy="people-title">
          <SectionHead
            id="people-title"
            title={t.contributors.title}
            sub={
              <>
                {t.contributors.before}
                <a
                  href={siteMetadata.siteRepo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-sm text-fp-ink underline decoration-fp-line2 underline-offset-4 outline-none hover:decoration-[#fa7904] focus-visible:ring-2 focus-visible:ring-[#fa7904]/60"
                >
                  openlit/openlit
                </a>
                {t.contributors.after}
              </>
            }
          />
          <div className="mt-10">
            <Contributors locale={locale} />
          </div>
        </Block>

        <Block className={GAP} labelledBy="join-title">
          <SectionHead id="join-title" title={t.join.title} sub={t.join.body} />
          <TileGrid className="mt-12 md:grid-cols-3">
            {[
              {
                ...t.join.contribute,
                href: `${siteMetadata.siteRepo}/blob/main/CONTRIBUTING.md`,
                icon: <GithubIcon aria-hidden="true" />,
              },
              {
                ...t.join.star,
                href: siteMetadata.siteRepo,
                icon: <StarIcon aria-hidden="true" />,
              },
              { ...t.join.docs, href: DOCS_URL, icon: <BookOpenIcon aria-hidden="true" /> },
            ].map((j, i) => (
              <Tile key={j.label} className="flex flex-col" {...reveal(i)}>
                <p className="text-[15px] leading-relaxed text-fp-ink2">{j.body}</p>
                <Button
                  href={j.href}
                  external
                  variant="outline"
                  size="lg"
                  className="mt-5 self-start text-fp-ink"
                >
                  {j.icon}
                  {j.label}
                </Button>
              </Tile>
            ))}
          </TileGrid>
        </Block>

        <Block closed label={ui(locale).waitlistBlock}>
          <CfCta locale={locale} />
        </Block>
      </Frame>
    </div>
  )
}
