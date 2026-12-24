import { notFound } from 'next/navigation'
import { NOT_FOUND } from '@/data/not-found'
import { localeFrom, type LocaleProps } from 'lib/i18n/locale-params'
import { pageWords } from 'lib/i18n/words'

export async function generateMetadata({ params }: LocaleProps) {
  const locale = await localeFrom(params)
  return {
    title: { absolute: pageWords(locale, 'not-found', { NOT_FOUND }).NOT_FOUND.metaTitle },
    robots: { index: false, follow: true },
  }
}

// Catch-all so unknown /<code>/… URLs render not-found.tsx inside that language's shell.
export default function CatchAllNotFound() {
  notFound()
}
