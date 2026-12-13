import { notFound } from 'next/navigation'
import { FEATURES } from '@/data/features'
import { featurePage, featureMetadata } from '@/components/features/feature-route'

export function generateStaticParams() {
  return FEATURES.map((f) => ({ slug: f.slug }))
}

export async function generateMetadata(props: { params: Promise<{ slug: string }> }) {
  const { slug } = await props.params
  return featureMetadata(slug, 'en')
}

export default async function FeatureSlugPage(props: { params: Promise<{ slug: string }> }) {
  const { slug } = await props.params
  return featurePage(slug, 'en') ?? notFound()
}
