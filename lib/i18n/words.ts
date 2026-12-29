import { LOCALES, type Locale } from './config'

/*
 * Where translated words are looked up. English is imported by the module that
 * shows it. Every other language is added here by the pages that need it, so
 * nobody downloads a language they aren't reading:
 *
 *   server   app/(intl)/[locale] imports locales/register (every language).
 *   browser  components/i18n/words.tsx loads locales/<code>/client, one file.
 *
 * A word that isn't translated yet shows in English.
 */

export type LocaleWords = {
  /** Component words: locales/<code>/ui/<name>.ts. */
  ui: Record<string, unknown>
  /** Page words: the exports of locales/<code>/pages/<page>.ts. */
  pages: Record<string, Record<string, unknown>>
}

const loaded: Partial<Record<Locale, LocaleWords>> = {}

export function register(locale: Locale, words: LocaleWords) {
  loaded[locale] = words
}

/** A component's words in every language: `const COPY = words('waitlist', en)`, then `COPY[locale]`. */
export function words<T>(name: string, en: T): Record<Locale, T> {
  const all = {} as Record<Locale, T>
  for (const locale of LOCALES) {
    Object.defineProperty(all, locale, {
      enumerable: true,
      get: () => (locale === 'en' ? en : ((loaded[locale]?.ui[name] as T | undefined) ?? en)),
    })
  }
  return all
}

/**
 * A page's words in a language: `pageWords(locale, 'about', { ABOUT }).ABOUT`.
 * Give the English exports; each comes back translated where a translation exists.
 */
export function pageWords<T extends object>(locale: Locale, page: string, en: T): T {
  if (locale === 'en') return en
  const found = loaded[locale]?.pages[page] ?? {}
  return Object.fromEntries(
    Object.entries(en).map(([key, value]) => [key, found[key] ?? value])
  ) as T
}
