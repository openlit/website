/**
 * The site's languages. English lives at the bare paths (/features/roi); every
 * other language under its code (/zh/features/roi). Blog posts, videos and
 * shorts are English only. Words live in locales/<code> (locales/README.md).
 */
export const LOCALES = ['en', 'zh', 'vi', 'ko', 'ja', 'es', 'ar', 'ur'] as const
export type Locale = (typeof LOCALES)[number]
export const DEFAULT_LOCALE: Locale = 'en'
/** The languages that live under a prefix. */
export type Translated = Exclude<Locale, 'en'>
export const TRANSLATED = LOCALES.filter((l): l is Translated => l !== DEFAULT_LOCALE)

/** BCP 47 tags, for <html lang>, hreflang and Open Graph. */
export const LANG_TAG: Record<Locale, string> = {
  en: 'en',
  zh: 'zh-Hans',
  vi: 'vi',
  ko: 'ko',
  ja: 'ja',
  es: 'es',
  ar: 'ar',
  ur: 'ur',
}
export const OG_LOCALE: Record<Locale, string> = {
  en: 'en_US',
  zh: 'zh_CN',
  vi: 'vi_VN',
  ko: 'ko_KR',
  ja: 'ja_JP',
  es: 'es_ES',
  ar: 'ar_AR',
  ur: 'ur_PK',
}

/** Each language's own name, for the language menu. */
export const LANG_NAME: Record<Locale, string> = {
  en: 'English',
  zh: '简体中文',
  vi: 'Tiếng Việt',
  ko: '한국어',
  ja: '日本語',
  es: 'Español',
  ar: 'العربية',
  ur: 'اردو',
}

/** Which way the page reads. Scenes, code and product screens stay left to right (dir="ltr"). */
export const dirOf = (locale: Locale) => (locale === 'ar' || locale === 'ur' ? 'rtl' : 'ltr')

/** The pixel font (Press Start 2P) has these languages' letters; the rest use bold type. */
export const hasPixelFont = (locale: Locale) => locale === 'en' || locale === 'es'

export const isLocale = (value: string): value is Locale =>
  (LOCALES as readonly string[]).includes(value)

/** A path in a language: localePath('zh', '/features') → '/zh/features'. */
export function localePath(locale: Locale, path: string) {
  if (locale === DEFAULT_LOCALE) return path
  return path === '/' ? `/${locale}` : `/${locale}${path}`
}

/** The language of a path, and the path without its prefix. */
export function splitLocale(pathname: string): { locale: Locale; path: string } {
  const first = pathname.split('/')[1] ?? ''
  if (first === DEFAULT_LOCALE || !isLocale(first)) {
    return { locale: DEFAULT_LOCALE, path: pathname }
  }
  return { locale: first, path: pathname.slice(first.length + 1) || '/' }
}
