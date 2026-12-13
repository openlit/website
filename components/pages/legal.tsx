import { genPageMetadata } from 'app/seo'
import { createJsonLdGraph, createWebPageSchema } from '@/components/structuredData'
import JsonLd from '@/components/json-ld'
import { DocSections } from '@/components/common/rich-text'
import { PRIVACY } from '@/data/privacy-policy'
import { PRIVACY_ZH } from '@/data/privacy-policy.zh'
import { TERMS } from '@/data/terms'
import { TERMS_ZH } from '@/data/terms.zh'
import type { Locale } from 'lib/i18n/config'
import { crumbs, pageUrl, schemaLang } from './shared'

/* /privacy-policy and /terms, in every language. */

const DOCS = {
  privacy: { path: '/privacy-policy', en: PRIVACY, zh: PRIVACY_ZH },
  terms: { path: '/terms', en: TERMS, zh: TERMS_ZH },
}
type Doc = keyof typeof DOCS

export function legalMetadata(doc: Doc, locale: Locale) {
  const { path, ...copy } = DOCS[doc]
  const t = copy[locale]
  return genPageMetadata({
    title: t.title,
    description: t.description,
    canonicalUrl: pageUrl(locale, path),
    locale,
    path,
  })
}

export function LegalPage({ doc, locale = 'en' }: { doc: Doc; locale?: Locale }) {
  const { path, ...copy } = DOCS[doc]
  const t = copy[locale]
  const pageSchema = createWebPageSchema(
    t.title,
    pageUrl(locale, path),
    t.schemaDescription,
    crumbs(locale, t.home, [{ name: t.title, path }]),
    { fields: { dateModified: '2025-03-09' }, ...schemaLang(locale) }
  )
  return (
    <div className="mx-auto max-w-4xl px-4 py-20">
      <JsonLd data={createJsonLdGraph([pageSchema])} />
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
