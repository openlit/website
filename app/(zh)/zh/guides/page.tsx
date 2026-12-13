import { GuidesIndexPage, guidesIndexMetadata } from '@/components/pages/guides'

export const metadata = guidesIndexMetadata('zh')

export default function Page() {
  return <GuidesIndexPage locale="zh" />
}
