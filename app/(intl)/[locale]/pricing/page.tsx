import { localeFrom, type LocaleProps } from 'lib/i18n/locale-params'
import { PricingPage, pricingMetadata } from '@/components/pages/pricing'

export async function generateMetadata({ params }: LocaleProps) {
  return pricingMetadata(await localeFrom(params))
}

export default async function Page({ params }: LocaleProps) {
  return <PricingPage locale={await localeFrom(params)} />
}
