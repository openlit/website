import { genPageMetadata, ogImage } from 'app/seo'
import AboutUsContent from 'components/about-us-content'
import { createJsonLdGraph, createWebPageSchema, SCHEMA_IDS } from '@/components/structuredData'
import JsonLd from '@/components/json-ld'
import { PageHeader } from '@/components/shell/page-header'
import { Info } from 'lucide-react'
import { ABOUT } from '@/data/about'
import { pageWords } from 'lib/i18n/words'
import type { Locale } from 'lib/i18n/config'
import { crumbs, pageUrl, schemaLang } from './shared'

const copy = (locale: Locale) => pageWords(locale, 'about', { ABOUT }).ABOUT

export function aboutMetadata(locale: Locale) {
  const { meta } = copy(locale)
  return genPageMetadata({
    title: meta.title,
    description: meta.description,
    keywords: meta.keywords,
    image: ogImage('about-us', locale),
    canonicalUrl: pageUrl(locale, '/about-us'),
    ...(locale === 'en' ? { markdownUrl: 'https://openlit.io/about-us.md' } : {}),
    locale,
    path: '/about-us',
  })
}

export function AboutPage({ locale = 'en' }: { locale?: Locale }) {
  const t = copy(locale)
  const pageSchema = createWebPageSchema(
    t.meta.title,
    pageUrl(locale, '/about-us'),
    t.meta.schemaDescription,
    crumbs(locale, t.crumbs.home, [{ name: t.crumbs.page, path: '/about-us' }]),
    {
      pageType: 'AboutPage',
      fields: {
        mainEntity: [{ '@id': SCHEMA_IDS.org }, { '@id': SCHEMA_IDS.founder }],
        image: ogImage('about-us', locale),
      },
      ...schemaLang(locale),
    }
  )
  return (
    <>
      <JsonLd data={createJsonLdGraph([pageSchema])} />
      <PageHeader icon={<Info />} title={t.title} />
      <AboutUsContent locale={locale} />
    </>
  )
}
