import { localeFrom } from 'lib/i18n/locale-params'
import { notFound } from 'next/navigation'
import competitors from '@/data/comparisons'
import { comparePage, compareMetadata } from '@/components/pages/compare'

export function generateStaticParams() {
  return competitors.map((c) => ({ slug: c.slug }))
}

export async function generateMetadata(props: {
  params: Promise<{ locale: string; slug: string }>
}) {
  const { slug } = await props.params
  const locale = await localeFrom(props.params)
  return compareMetadata(slug, locale)
}

export default async function Page(props: { params: Promise<{ locale: string; slug: string }> }) {
  const { slug } = await props.params
  const locale = await localeFrom(props.params)
  return comparePage(slug, locale) ?? notFound()
}
