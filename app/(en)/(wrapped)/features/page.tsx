import FeaturesIndex, { featuresIndexMetadata } from '@/components/features/features-index'

export const metadata = featuresIndexMetadata('en')

export default function FeaturesIndexPage() {
  return <FeaturesIndex locale="en" />
}
