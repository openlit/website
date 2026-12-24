import 'locales/register'
import { notFound } from 'next/navigation'
import { DEFAULT_LOCALE, isLocale, type Locale } from './config'

/** What every page under app/(intl)/[locale] is given. */
export type LocaleProps = { params: Promise<{ locale: string }> }

/**
 * The page's language, from its URL. /en/… and unknown codes are 404s: English
 * lives at the bare paths. Importing this module also loads every language's
 * words on the server.
 */
export async function localeFrom(params: Promise<{ locale: string }>): Promise<Locale> {
  const { locale } = await params
  if (!isLocale(locale) || locale === DEFAULT_LOCALE) notFound()
  return locale
}
