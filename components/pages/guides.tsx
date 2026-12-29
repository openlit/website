import { genPageMetadata } from 'app/seo'
import { GuideContent, GuidesIndexContent } from '@/components/guides/guide-content'
import {
  createItemListSchema,
  createJsonLdGraph,
  createWebPageSchema,
  SCHEMA_IDS,
} from '@/components/structuredData'
import JsonLd from '@/components/json-ld'
import { PageHeader } from '@/components/shell/page-header'
import { ListSearch } from '@/components/ui/list-search'
import { bestGuidesIn, getBestGuide } from 'data/best-guides'
import { GUIDES } from '@/data/guides'
import { pageWords } from 'lib/i18n/words'
import { createFaqPageSchema } from 'constants/home-faq'
import { ListOrdered } from 'lucide-react'
import type { Locale } from 'lib/i18n/config'
import { crumbs, pageUrl, schemaLang } from './shared'

/* /guides and /guides/<slug>, in every language. */

const copy = (locale: Locale) => pageWords(locale, 'guides', { GUIDES }).GUIDES

export function guidesIndexMetadata(locale: Locale) {
  const { meta } = copy(locale)
  return genPageMetadata({
    title: meta.title,
    description: meta.description,
    keywords: meta.keywords,
    canonicalUrl: pageUrl(locale, '/guides'),
    ...(locale === 'en' ? { markdownUrl: 'https://openlit.io/guides.md' } : {}),
    locale,
    path: '/guides',
  })
}

export function GuidesIndexPage({ locale = 'en' }: { locale?: Locale }) {
  const t = copy(locale)
  const url = pageUrl(locale, '/guides')
  const pageSchema = createWebPageSchema(
    t.meta.title,
    url,
    t.meta.description,
    crumbs(locale, t.crumbs.home, [{ name: t.crumbs.guides, path: '/guides' }]),
    schemaLang(locale)
  )
  const listSchema = createItemListSchema({
    name: t.meta.title,
    url,
    description: t.meta.description,
    items: bestGuidesIn(locale).map((guide) => ({
      name: guide.title,
      url: `${url}/${guide.slug}`,
      description: guide.description,
    })),
  })
  return (
    <>
      <JsonLd data={createJsonLdGraph([pageSchema, listSchema])} />
      <PageHeader
        icon={<ListOrdered />}
        title={t.header.title}
        actions={
          <ListSearch
            scope="guide-list"
            {...t.index.search}
            categories={{
              label: t.index.categories.label,
              all: t.index.categories.all,
              options: [
                { value: 'buyer', label: t.index.categories.buyer },
                { value: 'howto', label: t.index.categories.howto },
              ],
            }}
          />
        }
      />
      <GuidesIndexContent locale={locale} />
    </>
  )
}

export function guideMetadata(slug: string, locale: Locale) {
  const guide = getBestGuide(slug, locale)
  if (!guide) return {}
  return genPageMetadata({
    title: guide.title,
    description: guide.description,
    keywords: guide.keywords,
    canonicalUrl: pageUrl(locale, `/guides/${guide.slug}`),
    ...(locale === 'en' ? { markdownUrl: `https://openlit.io/guides/${guide.slug}.md` } : {}),
    locale,
    path: `/guides/${guide.slug}`,
  })
}

export function guidePage(slug: string, locale: Locale) {
  const guide = getBestGuide(slug, locale)
  if (!guide) return null
  const t = copy(locale)
  const url = pageUrl(locale, `/guides/${guide.slug}`)
  const pageSchema = createWebPageSchema(
    guide.title,
    url,
    guide.description,
    crumbs(locale, t.crumbs.home, [
      { name: t.crumbs.guides, path: '/guides' },
      { name: guide.name, path: `/guides/${guide.slug}` },
    ]),
    {
      pageType: 'Article',
      about: { '@type': 'Thing', name: guide.name },
      fields: {
        headline: guide.title,
        datePublished: guide.published,
        dateModified: guide.updated,
        author: { '@id': SCHEMA_IDS.founder },
        keywords: guide.keywords.join(', '),
        mainEntity: { '@id': `${url}#itemlist` },
      },
      ...schemaLang(locale),
    }
  )
  const listSchema = {
    '@type': 'ItemList',
    '@id': `${url}#itemlist`,
    name: guide.title,
    numberOfItems: guide.tools.length,
    itemListOrder: 'https://schema.org/ItemListOrderAscending',
    itemListElement: guide.tools.map((tool, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item:
        tool.name === 'OpenLIT'
          ? { '@id': SCHEMA_IDS.software }
          : {
              '@type': 'SoftwareApplication',
              name: tool.name,
              url: tool.url,
              applicationCategory: 'DeveloperApplication',
              description: tool.summary,
            },
    })),
  }
  const faqSchema = createFaqPageSchema(guide.faq, url)

  return (
    <>
      <JsonLd data={createJsonLdGraph([pageSchema, listSchema, faqSchema])} />
      <GuideContent guide={guide} locale={locale} />
    </>
  )
}
