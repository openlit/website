import { LegalPage, legalMetadata } from '@/components/pages/legal'

export const metadata = legalMetadata('privacy', 'zh')

export default function Page() {
  return <LegalPage doc="privacy" locale="zh" />
}
