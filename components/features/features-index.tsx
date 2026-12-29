import { LayoutGridIcon } from 'lucide-react'
import { genPageMetadata } from 'app/seo'
import { FEATURE_SECTIONS, FEATURES_INDEX, FEATURES_UPDATED, type Feature } from '@/data/features'
import { pageWords } from 'lib/i18n/words'
import { SHELL } from 'lib/i18n/shell'
import { PageHeader } from '@/components/shell/page-header'
import { Block, Frame, SectionHead } from '@/components/ui/section'
import { NightSky } from '@/components/home/river-scene'
import { HeroCtas } from '@/components/home/cv-hero-bits'
import { pixelFont } from '@/components/home/pixel-font'
import CfCta from '@/components/home/cf-cta'
import {
  createItemListSchema,
  createJsonLdGraph,
  createWebPageSchema,
  SCHEMA_IDS,
} from '@/components/structuredData'
import JsonLd from '@/components/json-ld'
import { hasPixelFont, LANG_TAG, localePath, type Locale } from 'lib/i18n/config'
import { ui } from 'lib/i18n/ui'
import { FeatureCard } from './feature-page'
import { TileGrid } from '@/components/ui/tiles'
import { featuresIn } from './feature-route'

/* /features, in every language: every feature, grouped as the app's sidebar groups them. */

const SITE = 'https://openlit.io'
const copy = (locale: Locale) => pageWords(locale, 'features', { FEATURES_INDEX }).FEATURES_INDEX

export function featuresIndexMetadata(locale: Locale) {
  const c = copy(locale)
  return genPageMetadata({
    title: c.title,
    description: c.description,
    canonicalUrl: `${SITE}${localePath(locale, '/features')}`,
    ...(locale === 'en' ? { markdownUrl: `${SITE}/features.md` } : {}),
    path: '/features',
    locale,
  })
}

export default function FeaturesIndex({ locale }: { locale: Locale }) {
  const c = copy(locale)
  const t = ui(locale)
  const all = featuresIn(locale)
  const url = `${SITE}${localePath(locale, '/features')}`
  const groups: { key: Feature['section']; label: string; items: Feature[] }[] = [
    { key: 'main', label: c.groups.main, items: all.filter((f) => f.section === 'main') },
    ...FEATURE_SECTIONS.map((s) => ({
      key: s.key,
      label: c.groups[s.key],
      items: all.filter((f) => f.section === s.key),
    })),
  ]
  return (
    <div className="cv bg-fp-bg text-fp-ink">
      <JsonLd
        data={createJsonLdGraph([
          createWebPageSchema(
            c.title,
            url,
            c.description,
            [
              { name: SHELL[locale].dests.home, url: `${SITE}${localePath(locale, '/')}` },
              { name: SHELL[locale].dests.features, url },
            ],
            {
              inLanguage: LANG_TAG[locale],
              fields: { about: { '@id': SCHEMA_IDS.software }, dateModified: FEATURES_UPDATED },
            }
          ),
          createItemListSchema({
            name: c.title,
            url,
            description: c.description,
            items: all.map((f) => ({
              name: f.name,
              url: `${SITE}${localePath(locale, `/features/${f.slug}`)}`,
              description: f.line,
            })),
          }),
        ])}
      />
      <PageHeader icon={<LayoutGridIcon />} title={t.allFeatures} />

      <section
        aria-labelledby="features-title"
        className="relative isolate overflow-hidden bg-fp-bg pb-[clamp(3rem,6cqi,5rem)] text-fp-ink"
      >
        <NightSky />
        <div className="cv-px mx-auto flex w-full max-w-[1400px] flex-col items-center pt-[clamp(2rem,4.5cqi,4rem)] text-center">
          <h1
            id="features-title"
            className="cv-h1 fp-rise text-[clamp(1.375rem,7.2cqi,2.5rem)]! sm:text-[clamp(2.25rem,4.3cqi,4rem)]!"
          >
            <span className="block text-balance">{c.hero.line}</span>{' '}
            <span
              className={`${hasPixelFont(locale) ? `${pixelFont.className} [word-spacing:-0.4em]` : 'font-bold'} pixel-shadow mt-[0.35em] block whitespace-nowrap text-[0.92em] uppercase leading-none tracking-normal`}
            >
              {c.hero.pixel}
            </span>
          </h1>
          <p
            className="fp-rise mt-5 max-w-[36rem] text-pretty text-[15px] leading-relaxed text-fp-ink2 sm:text-[17px]"
            style={{ animationDelay: '60ms' }}
          >
            {c.sub}
          </p>
          <div className="fp-rise mt-7 flex justify-center" style={{ animationDelay: '120ms' }}>
            <HeroCtas locale={locale} />
          </div>
        </div>
      </section>

      <Frame>
        {groups.map((g) => (
          <Block key={g.key} className="pt-[clamp(3rem,6cqi,5rem)]" labelledBy={`group-${g.key}`}>
            <SectionHead id={`group-${g.key}`} title={g.label} />
            <TileGrid as="div" className="mt-10 sm:grid-cols-2 lg:grid-cols-3">
              {g.items.map((f) => (
                <FeatureCard key={f.slug} feature={f} locale={locale} />
              ))}
            </TileGrid>
          </Block>
        ))}
        <Block closed label={t.waitlistBlock}>
          <CfCta locale={locale} />
        </Block>
      </Frame>
    </div>
  )
}
