import { genPageMetadata, ogImage } from 'app/seo'
import { FEATURES, FEATURES_UPDATED, featureShot, getFeature, type Feature } from '@/data/features'
import { FEATURES_ZH } from '@/data/features.zh'
import { createJsonLdGraph, createWebPageSchema, SCHEMA_IDS } from '@/components/structuredData'
import JsonLd from '@/components/json-ld'
import { LANG_TAG, localePath, type Locale } from 'lib/i18n/config'
import FeaturePage from './feature-page'

/*
 * What /features/<slug> and /zh/features/<slug> share: the feature in a
 * language, its metadata (canonical and hreflang per language) and its page
 * with JSON-LD.
 */

const SITE = 'https://openlit.io'

/** A feature with its words in a language. */
function featureIn(slug: string, locale: Locale): Feature | undefined {
  const f = getFeature(slug)
  if (!f || locale === 'en') return f
  const zh = FEATURES_ZH[slug]
  return zh ? { ...f, ...zh } : f
}

export function featuresIn(locale: Locale) {
  return FEATURES.map((f) => featureIn(f.slug, locale) as Feature)
}

export function featureMetadata(slug: string, locale: Locale) {
  const f = featureIn(slug, locale)
  if (!f) return {}
  return genPageMetadata({
    title: f.title,
    description: f.summary,
    image: ogImage(`features-${f.slug}`, locale),
    canonicalUrl: `${SITE}${localePath(locale, `/features/${f.slug}`)}`,
    ...(locale === 'en' ? { markdownUrl: `${SITE}/features/${f.slug}.md` } : {}),
    path: `/features/${f.slug}`,
    locale,
  })
}

export function featurePage(slug: string, locale: Locale) {
  const f = featureIn(slug, locale)
  if (!f) return null
  const url = `${SITE}${localePath(locale, `/features/${f.slug}`)}`
  const shot = featureShot(f.slug, 'dark')
  const related = f.related.map((s) => featureIn(s, locale)).filter(Boolean) as Feature[]
  const home = locale === 'zh' ? '首页' : 'Home'
  const features = locale === 'zh' ? '功能' : 'Features'
  const page = createWebPageSchema(
    f.title,
    url,
    f.summary,
    [
      { name: home, url: `${SITE}${localePath(locale, '/')}` },
      { name: features, url: `${SITE}${localePath(locale, '/features')}` },
      { name: f.name, url },
    ],
    {
      inLanguage: LANG_TAG[locale],
      fields: {
        about: { '@id': SCHEMA_IDS.software },
        dateModified: FEATURES_UPDATED,
        primaryImageOfPage: { '@id': `${url}#screenshot` },
        // The share card (scripts/og-images.mjs), 1200 × 630.
        image: ogImage(`features-${f.slug}`, locale),
      },
    }
  )
  const image = {
    '@type': 'ImageObject',
    '@id': `${url}#screenshot`,
    url: `${SITE}${shot.src}`,
    contentUrl: `${SITE}${shot.src}`,
    width: shot.width,
    height: shot.height,
    caption: f.shot.alt,
    inLanguage: LANG_TAG[locale],
  }
  // The questions the page shows, for answer engines.
  const faq = {
    '@type': 'FAQPage',
    '@id': `${url}#faq`,
    inLanguage: LANG_TAG[locale],
    mainEntity: f.faqs.map(({ q, a }) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a },
    })),
  }
  return (
    <>
      <JsonLd data={createJsonLdGraph([page, image, faq])} />
      <FeaturePage feature={f} related={related} locale={locale} />
    </>
  )
}
