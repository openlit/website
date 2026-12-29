import { type Locale } from './config'
import { words } from './words'
import en from '../../locales/en/ui/ui'

/**
 * Fixed words the page templates use (section titles, links, buttons), in
 * every language. A page's own words live in data/<page>.ts and its .zh twin.
 */
const UI = words('ui', en)

export function ui(locale: Locale) {
  return UI[locale]
}
