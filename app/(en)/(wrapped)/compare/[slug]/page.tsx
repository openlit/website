import { notFound } from 'next/navigation'
import competitors from '@/data/comparisons'
import { comparePage, compareMetadata } from '@/components/pages/compare'

export function generateStaticParams() {
  return competitors.map((c) => ({ slug: c.slug }))
}

export async function generateMetadata(props: { params: Promise<{ slug: string }> }) {
  const { slug } = await props.params
  return compareMetadata(slug, 'en')
}

export default async function Page(props: { params: Promise<{ slug: string }> }) {
  const { slug } = await props.params
  return comparePage(slug, 'en') ?? notFound()
}
