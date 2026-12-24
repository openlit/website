import { localeFrom, type LocaleProps } from 'lib/i18n/locale-params'
import FeaturesIndex, { featuresIndexMetadata } from '@/components/features/features-index'

export async function generateMetadata({ params }: LocaleProps) {
  return featuresIndexMetadata(await localeFrom(params))
}

export default async function Page({ params }: LocaleProps) {
  return <FeaturesIndex locale={await localeFrom(params)} />
}
