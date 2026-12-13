import { AboutPage, aboutMetadata } from '@/components/pages/about'

export const metadata = aboutMetadata('zh')

export default function Page() {
  return <AboutPage locale="zh" />
}
