import { Tag } from 'lucide-react'
import { genPageMetadata, ogImage } from 'app/seo'
import PricingContent from 'components/pricing-content'
import {
  createPricingGraph,
  createWebPageSchema,
  SCHEMA_IDS,
  type PricingOffer,
} from '@/components/structuredData'
import JsonLd from '@/components/json-ld'
import { PageHeader } from '@/components/shell/page-header'
import { PRICING, PRICING_FAQ, PRICING_SCHEMA, PRICING_SEO, type Plan } from '@/data/pricing'
import { pageWords } from 'lib/i18n/words'
import { LANG_TAG, type Locale } from 'lib/i18n/config'
import { crumbs, pageUrl, schemaLang } from './shared'

function copy(locale: Locale) {
  const w = pageWords(locale, 'pricing', { PRICING_SEO, PRICING_FAQ, PRICING, PRICING_SCHEMA })
  return { seo: w.PRICING_SEO, faq: w.PRICING_FAQ, page: w.PRICING, schema: w.PRICING_SCHEMA }
}

export function pricingMetadata(locale: Locale) {
  const { seo } = copy(locale)
  return genPageMetadata({
    title: seo.title,
    description: seo.description,
    keywords: [...seo.keywords],
    image: ogImage('pricing', locale),
    canonicalUrl: pageUrl(locale, '/pricing'),
    ...(locale === 'en' ? { markdownUrl: 'https://openlit.io/pricing.md' } : {}),
    locale,
    path: '/pricing',
  })
}

/**
 * The plans as Offers. Only plans with a set price carry one: Enterprise is
 * priced with each customer, so its price is left out.
 */
function offers(page: typeof PRICING, words: typeof PRICING_SCHEMA): PricingOffer[] {
  const one = (p: Plan, id: string, prefix: string, category: string, preorder: boolean) => ({
    id,
    name: `${prefix} ${p.name}`.trim(),
    description: [p.line, p.priceNote].filter(Boolean).join(' '),
    ...(typeof p.price === 'number' ? { price: String(p.price) } : {}),
    // Free is free for good; the others are paid by the month.
    monthly: typeof p.price === 'number' && p.price > 0,
    availability: preorder ? ('PreOrder' as const) : ('InStock' as const),
    category,
  })
  const [self, selfEnt] = page.selfPlans
  return [
    one(self, 'self', 'OpenLIT', words.categories.self, false),
    one(selfEnt, 'self-enterprise', words.selfService.name, words.categories.selfEnterprise, false),
    ...page.cloudPlans.map((p) =>
      one(p, `cloud-${p.id}`, words.cloudService.name, words.categories.cloud, true)
    ),
  ]
}

export function PricingPage({ locale = 'en' }: { locale?: Locale }) {
  const { seo, faq, page, schema } = copy(locale)
  const url = pageUrl(locale, '/pricing')
  const pageSchema = createWebPageSchema(
    seo.title,
    url,
    seo.description,
    crumbs(locale, page.crumbs.home, [{ name: page.crumbs.page, path: '/pricing' }]),
    {
      fields: {
        mainEntity: { '@id': SCHEMA_IDS.product },
        image: ogImage('pricing', locale),
      },
      ...schemaLang(locale),
    }
  )
  // The questions the page shows, for answer engines.
  const faqSchema = {
    '@type': 'FAQPage',
    '@id': `${url}#faq`,
    inLanguage: LANG_TAG[locale],
    mainEntity: faq.map(({ q, a }) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a },
    })),
  }
  return (
    <>
      <JsonLd
        data={createPricingGraph({
          webpage: pageSchema,
          faq: faqSchema,
          offers: offers(page, schema),
          words: schema,
          url,
          locale,
        })}
      />
      <PageHeader icon={<Tag />} title={page.title} />
      <PricingContent locale={locale} />
    </>
  )
}
