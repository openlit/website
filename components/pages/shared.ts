import { LANG_TAG, localePath, type Locale } from 'lib/i18n/config'

const SITE = 'https://openlit.io'

/** A page's absolute URL in a language: pageUrl('zh', '/pricing') → https://openlit.io/zh/pricing. */
export function pageUrl(locale: Locale, path: string) {
  return `${SITE}${localePath(locale, path)}`.replace(/\/$/, '')
}

/** JSON-LD language: English pages keep the schema default. */
export function schemaLang(locale: Locale) {
  return locale === 'en' ? {} : { inLanguage: LANG_TAG[locale] }
}

/** Home and the page itself, the breadcrumb most pages use. */
export function crumbs(locale: Locale, home: string, items: { name: string; path: string }[]) {
  return [
    { name: home, url: pageUrl(locale, '/') },
    ...items.map((i) => ({ name: i.name, url: pageUrl(locale, i.path) })),
  ]
}
