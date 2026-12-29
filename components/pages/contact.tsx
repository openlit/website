import { genPageMetadata } from 'app/seo'
import { createJsonLdGraph, createWebPageSchema } from '@/components/structuredData'
import JsonLd from '@/components/json-ld'
import { DocSections, RichText } from '@/components/common/rich-text'
import { CONTACT } from '@/data/contact'
import { pageWords } from 'lib/i18n/words'
import type { Locale } from 'lib/i18n/config'
import { crumbs, pageUrl, schemaLang } from './shared'

const copy = (locale: Locale) => pageWords(locale, 'contact', { CONTACT }).CONTACT

export function contactMetadata(locale: Locale) {
  const t = copy(locale)
  return genPageMetadata({
    title: t.title,
    description: t.description,
    canonicalUrl: pageUrl(locale, '/contact'),
    ...(locale === 'en' ? { markdownUrl: 'https://openlit.io/contact.md' } : {}),
    locale,
    path: '/contact',
  })
}

export function ContactPage({ locale = 'en' }: { locale?: Locale }) {
  const t = copy(locale)
  const pageSchema = createWebPageSchema(
    t.title,
    pageUrl(locale, '/contact'),
    t.schemaDescription,
    crumbs(locale, t.crumbs.home, [{ name: t.crumbs.page, path: '/contact' }]),
    { pageType: 'ContactPage', ...schemaLang(locale) }
  )
  return (
    <div className="mx-auto max-w-4xl px-4 py-20">
      <JsonLd data={createJsonLdGraph([pageSchema])} />
      <article className="max-w-3xl">
        <h1 className="mb-4 text-4xl font-bold">{t.h1}</h1>
        <p className="mb-8 text-lg leading-relaxed text-stone-600 dark:text-stone-300">
          <RichText parts={t.intro} locale={locale} />
        </p>
        <DocSections sections={t.sections} locale={locale} pClassName="mb-4 leading-relaxed" />
      </article>
    </div>
  )
}
