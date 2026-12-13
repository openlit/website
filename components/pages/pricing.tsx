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
import { PRICING_FAQ_ZH, PRICING_SCHEMA_ZH, PRICING_SEO_ZH, PRICING_ZH } from '@/data/pricing.zh'
import { LANG_TAG, type Locale } from 'lib/i18n/config'
import { crumbs, pageUrl, schemaLang } from './shared'

const COPY = {
  en: { seo: PRICING_SEO, faq: PRICING_FAQ, page: PRICING, schema: PRICING_SCHEMA },
  zh: { seo: PRICING_SEO_ZH, faq: PRICING_FAQ_ZH, page: PRICING_ZH, schema: PRICING_SCHEMA_ZH },
}

export function pricingMetadata(locale: Locale) {
  const { seo } = COPY[locale]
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
 * The plans as Offers. Only plans with a set price carry one: Pro and Max
 * are priced at launch and Enterprise with each customer, so theirs is left out.
 */
function offers(page: typeof PRICING, words: typeof PRICING_SCHEMA): PricingOffer[] {
  const one = (p: Plan, id: string, prefix: string, category: string, preorder: boolean) => ({
    id,
    name: `${prefix} ${p.name}`.trim(),
    description: `${p.line} ${p.priceNote}`,
    ...(typeof p.price === 'number' ? { price: String(p.price) } : {}),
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
  const { seo, faq, page, schema } = COPY[locale]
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
          inLanguage: locale === 'en' ? undefined : LANG_TAG[locale],
        })}
      />
      <PageHeader icon={<Tag />} title={page.title} />
      <PricingContent locale={locale} />
    </>
  )
}
