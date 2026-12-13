import { PricingPage, pricingMetadata } from '@/components/pages/pricing'

export const metadata = pricingMetadata('zh')

export default function Page() {
  return <PricingPage locale="zh" />
}
