import { ContactPage, contactMetadata } from '@/components/pages/contact'

export const metadata = contactMetadata('zh')

export default function Page() {
  return <ContactPage locale="zh" />
}
