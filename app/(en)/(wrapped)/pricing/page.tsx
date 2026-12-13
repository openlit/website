import { PricingPage, pricingMetadata } from '@/components/pages/pricing'

export const metadata = pricingMetadata('en')

export default function Page() {
  return <PricingPage locale="en" />
}
