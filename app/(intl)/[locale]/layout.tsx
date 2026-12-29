import { RootHtml } from 'app/root-html'
import WrappedLayout from '@/components/shell/wrapped-layout'
import { Words } from '@/components/i18n/words'
import { DEFAULT_LOCALE, isLocale, TRANSLATED } from 'lib/i18n/config'
import type { LocaleProps } from 'lib/i18n/locale-params'
import 'locales/register'

export { metadata, viewport } from 'app/root-html'

/** One root layout for every language but English: /zh, /ko, /ar, … */
export function generateStaticParams() {
  return TRANSLATED.map((locale) => ({ locale }))
}

export default async function IntlRootLayout({
  params,
  children,
}: LocaleProps & { children: React.ReactNode }) {
  const { locale: code } = await params
  // An unknown code is a 404 (localeFrom), shown in the English shell.
  const locale = isLocale(code) ? code : DEFAULT_LOCALE
  return (
    <RootHtml locale={locale}>
      <Words locale={locale}>
        <WrappedLayout locale={locale}>{children}</WrappedLayout>
      </Words>
    </RootHtml>
  )
}
