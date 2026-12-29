import type { Locale } from './config'
import { FORMAT_TAG } from './numbers'

/** "2026-11-20" → "November 20, 2026" or "2026年11月20日", timezone-stable. */
export function formatDateIn(locale: Locale, value: string) {
  return new Date(`${value}T00:00:00Z`).toLocaleDateString(
    locale === 'en' ? 'en-US' : FORMAT_TAG[locale],
    {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      timeZone: 'UTC',
    }
  )
}
