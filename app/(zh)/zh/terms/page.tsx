import { LegalPage, legalMetadata } from '@/components/pages/legal'

export const metadata = legalMetadata('terms', 'zh')

export default function Page() {
  return <LegalPage doc="terms" locale="zh" />
}
