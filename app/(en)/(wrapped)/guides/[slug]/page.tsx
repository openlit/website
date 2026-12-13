import { notFound } from 'next/navigation'
import BEST_GUIDES from 'data/best-guides'
import { guideMetadata, guidePage } from '@/components/pages/guides'

export function generateStaticParams() {
  return BEST_GUIDES.map((guide) => ({ slug: guide.slug }))
}

export async function generateMetadata(props: { params: Promise<{ slug: string }> }) {
  const { slug } = await props.params
  return guideMetadata(slug, 'en')
}

export default async function Page(props: { params: Promise<{ slug: string }> }) {
  const { slug } = await props.params
  return guidePage(slug, 'en') ?? notFound()
}
