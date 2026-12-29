import { localeFrom, type LocaleProps } from 'lib/i18n/locale-params'
import { CompareIndexPage, compareIndexMetadata } from '@/components/pages/compare'

export async function generateMetadata({ params }: LocaleProps) {
  return compareIndexMetadata(await localeFrom(params))
}

export default async function Page({ params }: LocaleProps) {
  return <CompareIndexPage locale={await localeFrom(params)} />
}
