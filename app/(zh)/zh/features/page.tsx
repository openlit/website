import FeaturesIndex, { featuresIndexMetadata } from '@/components/features/features-index'

export const metadata = featuresIndexMetadata('zh')

export default function ZhFeaturesIndexPage() {
  return <FeaturesIndex locale="zh" />
}
