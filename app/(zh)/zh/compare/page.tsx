import { CompareIndexPage, compareIndexMetadata } from '@/components/pages/compare'

export const metadata = compareIndexMetadata('zh')

export default function Page() {
  return <CompareIndexPage locale="zh" />
}
