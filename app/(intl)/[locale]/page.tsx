import CvHome from '@/components/home/cv-home'
import { genPageMetadata, ogImage } from 'app/seo'
import { createJsonLdGraph, createWebPageSchema, SCHEMA_IDS } from '@/components/structuredData'
import JsonLd from '@/components/json-ld'
import { pageUrl } from '@/components/pages/shared'
import { HOME_DEFINITION, HOME_DESCRIPTION, HOME_FAQ, HOME_KEYWORDS, HOME_TITLE } from '@/data/home'
import { HOME_UPDATED } from 'constants/site-dates'
import { LANG_TAG } from 'lib/i18n/config'
import { localeFrom, type LocaleProps } from 'lib/i18n/locale-params'
import { SHELL } from 'lib/i18n/shell'
import { pageWords } from 'lib/i18n/words'

/* The home page in every language but English (app/(en)/(wrapped)/page.tsx). */

const EN = {
  HOME_TITLE: HOME_TITLE as string,
  HOME_DESCRIPTION: HOME_DESCRIPTION as string,
  HOME_DEFINITION: HOME_DEFINITION as string,
  HOME_KEYWORDS,
  HOME_FAQ,
}

export async function generateMetadata({ params }: LocaleProps) {
  const locale = await localeFrom(params)
  const t = pageWords(locale, 'home', EN)
  return {
    ...genPageMetadata({
      title: t.HOME_TITLE,
      description: t.HOME_DESCRIPTION,
      keywords: t.HOME_KEYWORDS,
      canonicalUrl: pageUrl(locale, '/'),
      locale,
      path: '/',
    }),
    // This page shares its segment with the root layout, so the layout's
    // "%s | OpenLIT" title template does not apply: add the site name here.
    title: { absolute: `${t.HOME_TITLE} | OpenLIT` },
  }
}

export default async function HomePage({ params }: LocaleProps) {
  const locale = await localeFrom(params)
  const t = pageWords(locale, 'home', EN)
  const url = pageUrl(locale, '/')
  const page = createWebPageSchema(
    `OpenLIT - ${t.HOME_TITLE}`,
    url,
    t.HOME_DESCRIPTION,
    [{ name: SHELL[locale].dests.home, url }],
    {
      inLanguage: LANG_TAG[locale],
      fields: {
        abstract: t.HOME_DEFINITION,
        mainEntity: { '@id': SCHEMA_IDS.software },
        image: ogImage('home', locale),
        dateModified: HOME_UPDATED,
        author: { '@type': 'Organization', '@id': SCHEMA_IDS.org, name: 'OpenLIT' },
      },
    }
  )
  // The same questions and answers the page shows (components/ui/faq.tsx).
  const faq = {
    '@type': 'FAQPage',
    '@id': `${url}#faq`,
    inLanguage: LANG_TAG[locale],
    mainEntity: t.HOME_FAQ.map(({ q, a }) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a },
    })),
  }
  return (
    <>
      <JsonLd data={createJsonLdGraph([page, faq])} />
      <CvHome locale={locale} />
    </>
  )
}
