import { localeFrom, type LocaleProps } from 'lib/i18n/locale-params'
import { AboutPage, aboutMetadata } from '@/components/pages/about'

export async function generateMetadata({ params }: LocaleProps) {
  return aboutMetadata(await localeFrom(params))
}

export default async function Page({ params }: LocaleProps) {
  return <AboutPage locale={await localeFrom(params)} />
}
