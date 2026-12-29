import { localeFrom, type LocaleProps } from 'lib/i18n/locale-params'
import { GuidesIndexPage, guidesIndexMetadata } from '@/components/pages/guides'

export async function generateMetadata({ params }: LocaleProps) {
  return guidesIndexMetadata(await localeFrom(params))
}

export default async function Page({ params }: LocaleProps) {
  return <GuidesIndexPage locale={await localeFrom(params)} />
}
