import { localeFrom } from 'lib/i18n/locale-params'
import { notFound } from 'next/navigation'
import { FEATURES } from '@/data/features'
import { featurePage, featureMetadata } from '@/components/features/feature-route'

export function generateStaticParams() {
  return FEATURES.map((f) => ({ slug: f.slug }))
}

export async function generateMetadata(props: {
  params: Promise<{ locale: string; slug: string }>
}) {
  const { slug } = await props.params
  const locale = await localeFrom(props.params)
  return featureMetadata(slug, locale)
}

export default async function Page(props: { params: Promise<{ locale: string; slug: string }> }) {
  const { slug } = await props.params
  const locale = await localeFrom(props.params)
  return featurePage(slug, locale) ?? notFound()
}
