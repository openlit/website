/**
 * The site's languages. English lives at the bare paths (/features/roi);
 * Chinese under /zh (/zh/features/roi). Blog posts are English only.
 */
export const LOCALES = ['en', 'zh'] as const
export type Locale = (typeof LOCALES)[number]
export const DEFAULT_LOCALE: Locale = 'en'

/** BCP 47 tags, for <html lang>, hreflang and Open Graph. */
export const LANG_TAG: Record<Locale, string> = { en: 'en', zh: 'zh-Hans' }
export const OG_LOCALE: Record<Locale, string> = { en: 'en_US', zh: 'zh_CN' }

/** A path in a language: localePath('zh', '/features') → '/zh/features'. */
export function localePath(locale: Locale, path: string) {
  if (locale === DEFAULT_LOCALE) return path
  return path === '/' ? `/${locale}` : `/${locale}${path}`
}

/** The language of a path, and the path without its prefix. */
export function splitLocale(pathname: string): { locale: Locale; path: string } {
  const m = pathname.match(/^\/(zh)(?=\/|$)/)
  if (!m) return { locale: DEFAULT_LOCALE, path: pathname }
  return { locale: 'zh', path: pathname.slice(m[0].length) || '/' }
}

/**
 * Words for one module in every language, checked to have the same keys:
 * `const COPY = messages({ en: {...}, zh: {...} })`.
 */
export function messages<T extends Record<string, unknown>>(m: { en: T; zh: NoInfer<T> }) {
  return m
}
