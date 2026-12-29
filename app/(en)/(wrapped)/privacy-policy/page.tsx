import { LegalPage, legalMetadata } from '@/components/pages/legal'

export const metadata = legalMetadata('privacy', 'en')

export default function Page() {
  return <LegalPage doc="privacy" locale="en" />
}
