import { CompareIndexPage, compareIndexMetadata } from '@/components/pages/compare'

export const metadata = compareIndexMetadata('en')

export default function Page() {
  return <CompareIndexPage locale="en" />
}
