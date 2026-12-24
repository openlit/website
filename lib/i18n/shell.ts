import { localePath, type Locale } from './config'
import { words } from './words'
import en from '../../locales/en/ui/shell'

/**
 * The shell's words (sidebar, top bar, search, footer) in every language.
 * Destination labels are keyed by the destination's key in site-sidebar.tsx;
 * feature names come from data/features(.zh).ts.
 */
export const SHELL = words('shell', en)

/** Pages that exist only in English: their content is English (posts, videos). */
const EN_ONLY = ['/blogs', '/videos', '/shorts']

/** A site link in a language, unless the page exists only in English. */
export function hrefIn(locale: Locale, href: string) {
  if (!href.startsWith('/') || href.startsWith('//')) return href
  if (EN_ONLY.some((p) => href === p || href.startsWith(`${p}/`))) return href
  return localePath(locale, href)
}
