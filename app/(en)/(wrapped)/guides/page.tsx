import { GuidesIndexPage, guidesIndexMetadata } from '@/components/pages/guides'

export const metadata = guidesIndexMetadata('en')

export default function Page() {
  return <GuidesIndexPage locale="en" />
}
