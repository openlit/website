import { genPageMetadata } from 'app/seo'
import CompareIndex from 'components/compare/index'
import ComparisonPage from 'components/compare/comparison-page'
import {
  createComparisonPageSchema,
  createItemListSchema,
  createJsonLdGraph,
  createWebPageSchema,
} from '@/components/structuredData'
import JsonLd from '@/components/json-ld'
import { PageHeader } from '@/components/shell/page-header'
import { GitCompare } from 'lucide-react'
import { compareFaq, competitorIn, competitorsIn } from '@/data/comparisons'
import { comparePageTitle } from '@/data/best-guides'
import { COMPARE } from '@/data/compare'
import { pageWords } from 'lib/i18n/words'
import { createFaqPageSchema } from 'constants/home-faq'
import { COMPARE_UPDATED } from 'constants/site-dates'
import type { Locale } from 'lib/i18n/config'
import { crumbs, pageUrl, schemaLang } from './shared'

/* /compare and /compare/<slug>, in every language. */

const copy = (locale: Locale) => pageWords(locale, 'compare', { COMPARE }).COMPARE

export function compareIndexMetadata(locale: Locale) {
  const { meta } = copy(locale)
  return genPageMetadata({
    title: meta.title,
    description: meta.description,
    keywords: meta.keywords,
    canonicalUrl: pageUrl(locale, '/compare'),
    ...(locale === 'en' ? { markdownUrl: 'https://openlit.io/compare.md' } : {}),
    locale,
    path: '/compare',
  })
}

export function CompareIndexPage({ locale = 'en' }: { locale?: Locale }) {
  const t = copy(locale)
  const url = pageUrl(locale, '/compare')
  const pageSchema = createWebPageSchema(
    t.meta.title,
    url,
    t.meta.description,
    crumbs(locale, t.crumbs.home, [{ name: t.crumbs.compare, path: '/compare' }]),
    schemaLang(locale)
  )
  const listSchema = createItemListSchema({
    name: t.meta.listName,
    url,
    description: t.meta.description,
    items: competitorsIn(locale).map((c) => ({
      name: c.tagline,
      url: pageUrl(locale, `/compare/${c.slug}`),
      description: c.description,
    })),
  })
  return (
    <>
      <JsonLd data={createJsonLdGraph([pageSchema, listSchema])} />
      <PageHeader icon={<GitCompare />} title={t.header.title} />
      <CompareIndex locale={locale} />
    </>
  )
}

export function compareMetadata(slug: string, locale: Locale) {
  const competitor = competitorIn(slug, locale)
  if (!competitor) return {}
  return genPageMetadata({
    title: comparePageTitle(competitor.slug, competitor.name, locale),
    description: competitor.description,
    keywords: copy(locale).meta.slugKeywords(competitor.name),
    canonicalUrl: pageUrl(locale, `/compare/${slug}`),
    ...(locale === 'en' ? { markdownUrl: `https://openlit.io/compare/${slug}.md` } : {}),
    locale,
    path: `/compare/${slug}`,
  })
}

export function comparePage(slug: string, locale: Locale) {
  const competitor = competitorIn(slug, locale)
  if (!competitor) return null
  const t = copy(locale)
  const url = pageUrl(locale, `/compare/${slug}`)
  const pageSchema = {
    ...createComparisonPageSchema({
      name: comparePageTitle(competitor.slug, competitor.name, locale),
      url,
      description: competitor.description,
      competitorName: competitor.name,
      keywords: t.meta.slugKeywords(competitor.name),
      dateModified: COMPARE_UPDATED,
      breadcrumbs: crumbs(locale, t.crumbs.home, [
        { name: t.crumbs.compare, path: '/compare' },
        { name: competitor.tagline, path: `/compare/${slug}` },
      ]),
    }),
    ...schemaLang(locale),
  }
  return (
    <>
      <JsonLd
        data={createJsonLdGraph([
          pageSchema,
          createFaqPageSchema(compareFaq(competitor, locale), url),
        ])}
      />
      <ComparisonPage competitor={competitor} locale={locale} />
    </>
  )
}
