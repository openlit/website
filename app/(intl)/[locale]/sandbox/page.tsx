import { localeFrom, type LocaleProps } from 'lib/i18n/locale-params'
import { SandboxPage, sandboxMetadata } from '@/components/pages/sandbox'

export async function generateMetadata({ params }: LocaleProps) {
  return sandboxMetadata(await localeFrom(params))
}

export default async function Page({ params }: LocaleProps) {
  return <SandboxPage locale={await localeFrom(params)} />
}
