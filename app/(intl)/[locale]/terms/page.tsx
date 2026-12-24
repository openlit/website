import { localeFrom, type LocaleProps } from 'lib/i18n/locale-params'
import { LegalPage, legalMetadata } from '@/components/pages/legal'

export async function generateMetadata({ params }: LocaleProps) {
  return legalMetadata('terms', await localeFrom(params))
}

export default async function Page({ params }: LocaleProps) {
  return <LegalPage doc="terms" locale={await localeFrom(params)} />
}
