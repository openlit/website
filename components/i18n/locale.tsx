'use client'

import { createContext, useContext, type ReactNode } from 'react'
import { DEFAULT_LOCALE, type Locale } from 'lib/i18n/config'

/** The page's language, for client components (the shell, scenes). */
const LocaleCtx = createContext<Locale>(DEFAULT_LOCALE)

export function LocaleProvider({ locale, children }: { locale: Locale; children: ReactNode }) {
  return <LocaleCtx.Provider value={locale}>{children}</LocaleCtx.Provider>
}

export const useLocale = () => useContext(LocaleCtx)
