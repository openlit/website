import { localeFrom } from 'lib/i18n/locale-params'
import { notFound } from 'next/navigation'
import BEST_GUIDES from 'data/best-guides'
import { guideMetadata, guidePage } from '@/components/pages/guides'

export function generateStaticParams() {
  return BEST_GUIDES.map((guide) => ({ slug: guide.slug }))
}

export async function generateMetadata(props: {
  params: Promise<{ locale: string; slug: string }>
}) {
  const { slug } = await props.params
  const locale = await localeFrom(props.params)
  return guideMetadata(slug, locale)
}

export default async function Page(props: { params: Promise<{ locale: string; slug: string }> }) {
  const { slug } = await props.params
  const locale = await localeFrom(props.params)
  return guidePage(slug, locale) ?? notFound()
}
