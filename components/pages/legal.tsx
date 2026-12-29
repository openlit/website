import { genPageMetadata } from 'app/seo'
import { createJsonLdGraph, createWebPageSchema, schemaDate } from '@/components/structuredData'
import JsonLd from '@/components/json-ld'
import { DocSections } from '@/components/common/rich-text'
import { PRIVACY } from '@/data/privacy-policy'
import { pageWords } from 'lib/i18n/words'
import { TERMS } from '@/data/terms'
import { LEGAL_UPDATED } from 'constants/site-dates'
import type { Locale } from 'lib/i18n/config'
import { crumbs, pageUrl, schemaLang } from './shared'

/* /privacy-policy and /terms, in every language. */

const PATHS = { privacy: '/privacy-policy', terms: '/terms' }
type Doc = keyof typeof PATHS

const copy = (doc: Doc, locale: Locale) =>
  doc === 'privacy'
    ? pageWords(locale, 'privacy-policy', { PRIVACY }).PRIVACY
    : pageWords(locale, 'terms', { TERMS }).TERMS

export function legalMetadata(doc: Doc, locale: Locale) {
  const path = PATHS[doc]
  const t = copy(doc, locale)
  return genPageMetadata({
    title: t.title,
    description: t.description,
    canonicalUrl: pageUrl(locale, path),
    locale,
    path,
  })
}

export function LegalPage({ doc, locale = 'en' }: { doc: Doc; locale?: Locale }) {
  const path = PATHS[doc]
  const t = copy(doc, locale)
  const pageSchema = createWebPageSchema(
    t.title,
    pageUrl(locale, path),
    t.schemaDescription,
    crumbs(locale, t.home, [{ name: t.title, path }]),
    { fields: { dateModified: schemaDate(LEGAL_UPDATED) }, ...schemaLang(locale) }
  )
  return (
    <div className="mx-auto max-w-4xl px-4 py-20">
      <JsonLd data={createJsonLdGraph(pageSchema)} />
      {t.notice ? (
        <p className="mb-6 rounded-md border border-stone-200 bg-stone-50 px-4 py-3 text-sm text-stone-600 dark:border-stone-800 dark:bg-stone-900 dark:text-stone-300">
          {t.notice}
        </p>
      ) : null}
      <h1 className="mb-8 text-4xl font-bold">{t.title}</h1>
      <p className="mb-4 text-stone-500 dark:text-stone-400">{t.updated}</p>
      <DocSections sections={t.sections} locale={locale} />
    </div>
  )
}
