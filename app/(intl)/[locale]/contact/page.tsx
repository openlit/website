import { localeFrom, type LocaleProps } from 'lib/i18n/locale-params'
import { ContactPage, contactMetadata } from '@/components/pages/contact'

export async function generateMetadata({ params }: LocaleProps) {
  return contactMetadata(await localeFrom(params))
}

export default async function Page({ params }: LocaleProps) {
  return <ContactPage locale={await localeFrom(params)} />
}
