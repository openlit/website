'use client'

import dynamic from 'next/dynamic'
import type { ReactNode } from 'react'
import type { Locale, Translated } from 'lib/i18n/config'
import { register, type LocaleWords } from 'lib/i18n/words'

/*
 * Loads the page's language in the browser before anything inside it renders,
 * and only that one: each import() below is its own file. English is built in.
 */

const Ready = ({ children }: { children: ReactNode }) => <>{children}</>

const load = (locale: Translated, get: () => Promise<{ default: LocaleWords }>) =>
  dynamic(() =>
    get().then((m) => {
      register(locale, m.default)
      return Ready
    })
  )

const LANGUAGES: Record<Translated, ReturnType<typeof load>> = {
  zh: load('zh', () => import('@/locales/zh/client')),
  vi: load('vi', () => import('@/locales/vi/client')),
  ko: load('ko', () => import('@/locales/ko/client')),
  ja: load('ja', () => import('@/locales/ja/client')),
  es: load('es', () => import('@/locales/es/client')),
  ar: load('ar', () => import('@/locales/ar/client')),
  ur: load('ur', () => import('@/locales/ur/client')),
}

export function Words({ locale, children }: { locale: Locale; children: ReactNode }) {
  if (locale === 'en') return <>{children}</>
  const Language = LANGUAGES[locale]
  return <Language>{children}</Language>
}
