import {
  HOME_APP_CATEGORY,
  HOME_DEFINITION,
  HOME_FEATURE_LIST,
  HOME_KEYWORDS,
  HOME_SCHEMA,
} from '@/data/home'
import { pageWords } from 'lib/i18n/words'
import { LANG_TAG, LOCALES, type Locale } from 'lib/i18n/config'
import { ORGANIZATION_ADDRESS, ORGANIZATION_CONTACT } from '../lib/agent/organization'

const SITE = 'https://openlit.io'
const LOGO = `${SITE}/static/images/logo.png`
// The home share card (scripts/og-images.mjs), 1200 × 630.
const SHARE_IMAGE = `${SITE}/static/images/og/home.png`
// A real product screenshot (the README hero: an agent trace with LLM calls, tool calls and cost).
const PRODUCT_SCREENSHOT =
  'https://raw.githubusercontent.com/openlit/openlit/main/docs/images/readme-hero-coding-agent-trace.png'
const GITHUB_REPO = 'https://github.com/openlit/openlit'
const DOCS_INSTALL = 'https://docs.openlit.io/latest/openlit/installation'
const DOCS_OVERVIEW = 'https://docs.openlit.io/latest/overview'

export const SCHEMA_IDS = {
  org: `${SITE}/#organization`,
  founder: `${SITE}/#person-aman-agarwal`,
  software: `${SITE}/#software`,
  source: `${SITE}/#sourcecode`,
  website: `${SITE}/#website`,
  product: `${SITE}/#product`,
  offerOss: `${SITE}/pricing#offer-self`,
  catalog: `${SITE}/pricing#catalog`,
  serviceOss: `${SITE}/pricing#service-oss`,
  serviceCloud: `${SITE}/pricing#service-cloud`,
}

/** The site-wide JSON-LD's words in a language (data/home.ts). */
function wordsIn(locale: Locale) {
  const home = pageWords(locale, 'home', {
    HOME_DEFINITION,
    HOME_APP_CATEGORY,
    HOME_FEATURE_LIST,
    HOME_KEYWORDS,
    HOME_SCHEMA,
  })
  return {
    definition: home.HOME_DEFINITION,
    category: home.HOME_APP_CATEGORY,
    features: home.HOME_FEATURE_LIST,
    keywords: home.HOME_KEYWORDS,
    schema: home.HOME_SCHEMA,
  }
}

function founderPersonSchema(locale: Locale) {
  const { schema } = wordsIn(locale)
  return {
    '@type': 'Person',
    '@id': SCHEMA_IDS.founder,
    name: 'Aman Agarwal', // i18n-ignore: a name
    url: 'https://github.com/AmanAgarwal041',
    image: `${SITE}/static/images/aman.jpg`,
    jobTitle: schema.founderTitle,
    worksFor: { '@id': SCHEMA_IDS.org },
    sameAs: [
      'https://github.com/AmanAgarwal041',
      'https://x.com/_typeofnull',
      'https://www.linkedin.com/in/amanagarwal041/',
    ],
    knowsAbout: schema.knowsAbout,
  }
}

function organisationSchema(locale: Locale) {
  const { definition, schema } = wordsIn(locale)
  return {
    '@type': 'Organization',
    '@id': SCHEMA_IDS.org,
    name: 'OpenLIT',
    legalName: 'OpenLIT',
    url: SITE,
    logo: {
      '@type': 'ImageObject',
      '@id': `${SITE}/#logo`,
      url: LOGO,
      width: 500,
      height: 500,
    },
    image: SHARE_IMAGE,
    description: definition,
    email: 'contact@openlit.io',
    address: ORGANIZATION_ADDRESS,
    // Founding date confirmed by the OpenLIT team (1 April 2024), ISO 8601 as schema.org expects.
    foundingDate: '2024-04-01',
    founder: { '@id': SCHEMA_IDS.founder },
    employee: { '@id': SCHEMA_IDS.founder },
    sameAs: [
      GITHUB_REPO,
      'https://github.com/openlit',
      'https://x.com/openlit_io',
      'https://www.linkedin.com/company/openlit/',
      'https://www.youtube.com/@openlit',
      'https://discord.com/invite/RbNPvG54',
      'https://pypi.org/project/openlit/',
      'https://www.npmjs.com/package/openlit',
      'https://github.com/openlit/homebrew-openlit',
      'https://docs.openlit.io/latest/overview',
    ],
    contactPoint: ORGANIZATION_CONTACT,
    knowsAbout: schema.knowsAbout,
    keywords: schema.knowsAbout.join(', '),
    areaServed: 'Worldwide',
  }
}

function applicationSchema(locale: Locale) {
  const { definition, category, features, keywords, schema } = wordsIn(locale)
  return {
    '@type': 'SoftwareApplication',
    '@id': SCHEMA_IDS.software,
    name: 'OpenLIT',
    alternateName: schema.alternateName,
    url: SITE,
    image: SHARE_IMAGE,
    screenshot: PRODUCT_SCREENSHOT,
    operatingSystem: 'Linux, Windows, macOS', // i18n-ignore: platform names
    applicationCategory: 'DeveloperApplication',
    applicationSubCategory: category,
    description: definition,
    isAccessibleForFree: true,
    license: 'https://www.apache.org/licenses/LICENSE-2.0',
    downloadUrl: 'https://github.com/openlit/openlit/pkgs/container/openlit',
    installUrl: DOCS_INSTALL,
    softwareHelp: {
      '@type': 'CreativeWork',
      url: DOCS_OVERVIEW,
      name: schema.docsName,
    },
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
      availability: 'https://schema.org/InStock',
      url: `${SITE}/pricing`,
    },
    author: { '@id': SCHEMA_IDS.org },
    publisher: { '@id': SCHEMA_IDS.org },
    creator: { '@id': SCHEMA_IDS.org },
    isBasedOn: { '@id': SCHEMA_IDS.source },
    sameAs: [
      GITHUB_REPO,
      'https://pypi.org/project/openlit/',
      'https://www.npmjs.com/package/openlit',
    ],
    featureList: features,
    keywords: keywords.join(', '),
  }
}

function sourceCodeSchema(locale: Locale) {
  return {
    '@type': 'SoftwareSourceCode',
    '@id': SCHEMA_IDS.source,
    name: 'OpenLIT',
    description: wordsIn(locale).definition,
    url: GITHUB_REPO,
    codeRepository: GITHUB_REPO,
    license: 'https://www.apache.org/licenses/LICENSE-2.0',
    programmingLanguage: [
      { '@type': 'ComputerLanguage', name: 'Python' },
      { '@type': 'ComputerLanguage', name: 'TypeScript' },
      { '@type': 'ComputerLanguage', name: 'Go' },
    ],
    runtimePlatform: 'Linux, Windows, macOS', // i18n-ignore: platform names
    creator: { '@id': SCHEMA_IDS.org },
    copyrightHolder: { '@id': SCHEMA_IDS.org },
    isPartOf: { '@id': SCHEMA_IDS.software },
    sameAs: [GITHUB_REPO],
  }
}

function websiteSchema(locale: Locale) {
  return {
    '@type': 'WebSite',
    '@id': SCHEMA_IDS.website,
    name: 'OpenLIT',
    url: SITE,
    description: wordsIn(locale).definition,
    inLanguage: LOCALES.map((l) => LANG_TAG[l]),
    publisher: { '@id': SCHEMA_IDS.org },
    about: { '@id': SCHEMA_IDS.software },
  }
}

function productSchema(locale: Locale, url: string) {
  return {
    '@type': 'Product',
    '@id': SCHEMA_IDS.product,
    name: 'OpenLIT',
    description: wordsIn(locale).definition,
    image: [SHARE_IMAGE, LOGO],
    brand: { '@id': SCHEMA_IDS.org },
    manufacturer: { '@id': SCHEMA_IDS.org },
    category: 'DeveloperApplication',
    url,
    sku: 'openlit-oss',
    // The Offer itself is in the same graph (createPricingGraph).
    offers: { '@id': SCHEMA_IDS.offerOss },
  }
}

export function createJsonLdGraph(entities: unknown[]) {
  return {
    '@context': 'https://schema.org',
    '@graph': entities.filter(Boolean).map((entity) => {
      if (!entity || typeof entity !== 'object') return entity
      const { '@context': _context, ...rest } = entity as Record<string, unknown> & {
        '@context'?: unknown
      }
      return rest
    }),
  }
}

/** The SoftwareApplication in a page's language: description, features and keywords. */
export function softwareApplicationJsonLdIn(locale: Locale) {
  const app = { '@context': 'https://schema.org', ...applicationSchema(locale) }
  return locale === 'en' ? app : { ...app, inLanguage: LANG_TAG[locale] }
}

/** The organization, founder, source code and website, in a page's language. */
export function siteGraphIn(locale: Locale) {
  return createJsonLdGraph([
    organisationSchema(locale),
    founderPersonSchema(locale),
    sourceCodeSchema(locale),
    websiteSchema(locale),
  ])
}

/** A date as schema.org and Google want it: with a time zone, so no one has to guess one. */
export const schemaDate = (date: string) => new Date(date).toISOString()

/**
 * Who wrote a guide or a post, spelled out where it is used: Google reads an author's
 * name and page from the article itself.
 */
export function authorSchema(author: {
  slug?: string
  name: string
  occupation?: string
  company?: string
  avatar?: string
  github?: string
  twitter?: string
  linkedin?: string
}) {
  // Posts by "OpenLIT" are written by the organization, not a person.
  if (author.slug === 'OpenLIT') {
    return { '@type': 'Organization', '@id': SCHEMA_IDS.org, name: 'OpenLIT', url: SITE }
  }
  // Every page describes the founder in full (founderPersonSchema).
  if (author.slug === 'Aman') {
    return {
      '@type': 'Person',
      '@id': SCHEMA_IDS.founder,
      name: author.name,
      url: `${SITE}/about-us`,
    }
  }
  const sameAs = [author.github, author.twitter, author.linkedin].filter(Boolean)
  return {
    '@type': 'Person',
    '@id': `${SITE}/#person-${author.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
    name: author.name,
    ...(author.occupation && { jobTitle: author.occupation }),
    ...(author.company && {
      worksFor:
        author.company === 'OpenLIT'
          ? { '@id': SCHEMA_IDS.org }
          : { '@type': 'Organization', name: author.company },
    }),
    ...(author.avatar && { image: `${SITE}${author.avatar}` }),
    ...(sameAs.length > 0 && { sameAs }),
  }
}

/**
 * A page, and its breadcrumb as a node of its own. Home has no breadcrumb: a trail
 * needs two steps.
 */
export function createWebPageSchema(
  name: string,
  url: string,
  description: string,
  breadcrumbItems: { name: string; url: string }[] = [],
  extra: {
    pageType?: 'WebPage' | 'CollectionPage' | 'AboutPage' | 'ContactPage'
    fields?: Record<string, unknown>
    /** BCP 47 language of the page. */
    inLanguage?: string
  } = {}
): Record<string, unknown>[] {
  const breadcrumb = { '@id': `${url}#breadcrumb` }
  const hasTrail = breadcrumbItems.length > 1
  const page = {
    '@type': extra.pageType || 'WebPage',
    '@id': `${url}#webpage`,
    name,
    url,
    description,
    inLanguage: extra.inLanguage || LANG_TAG.en,
    isPartOf: { '@id': SCHEMA_IDS.website },
    about: { '@id': SCHEMA_IDS.software },
    publisher: { '@id': SCHEMA_IDS.org },
    ...(hasTrail && { breadcrumb }),
    ...extra.fields,
  }
  if (!hasTrail) return [page]
  return [
    page,
    {
      '@type': 'BreadcrumbList',
      ...breadcrumb,
      itemListElement: breadcrumbItems.map((item, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: item.name,
        item: item.url,
      })),
    },
  ]
}

/** A page that lists others (the blog, the guides, …): the page, its breadcrumb and the list. */
export function createListPageSchema({
  list,
  crumbs,
  extra,
  ...page
}: {
  name: string
  url: string
  description: string
  crumbs: { name: string; url: string }[]
  list: { name: string; items: { name: string; url: string; description?: string }[] }
  extra?: { fields?: Record<string, unknown>; inLanguage?: string }
}) {
  const itemList = createItemListSchema({ ...page, ...list })
  return createJsonLdGraph([
    ...createWebPageSchema(page.name, page.url, page.description, crumbs, {
      ...extra,
      pageType: 'CollectionPage',
      fields: { ...extra?.fields, mainEntity: { '@id': itemList['@id'] } },
    }),
    itemList,
  ])
}

function createItemListSchema({
  name,
  url,
  description,
  items,
}: {
  name: string
  url: string
  description: string
  items: { name: string; url: string; description?: string }[]
}) {
  return {
    '@type': 'ItemList',
    '@id': `${url}#itemlist`,
    name,
    url,
    description,
    numberOfItems: items.length,
    itemListElement: items.map((entry, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: entry.name,
      item: {
        '@type': 'WebPage',
        '@id': entry.url,
        name: entry.name,
        url: entry.url,
        description: entry.description,
      },
    })),
  }
}

export function createComparisonPageSchema({
  name,
  url,
  description,
  competitorName,
  breadcrumbs,
  dateModified,
  keywords,
  inLanguage,
}: {
  name: string
  url: string
  description: string
  competitorName: string
  breadcrumbs?: { name: string; url: string }[]
  dateModified?: string
  /** In the page's language (data/compare.ts COMPARE.meta.slugKeywords). */
  keywords: string[]
  inLanguage?: string
}) {
  return createWebPageSchema(name, url, description, breadcrumbs, {
    inLanguage,
    fields: {
      ...(dateModified ? { dateModified: schemaDate(dateModified) } : {}),
      mentions: {
        '@type': 'SoftwareApplication',
        name: competitorName,
        applicationCategory: 'DeveloperApplication',
      },
      keywords: keywords.join(', '),
    },
  })
}

/** One plan on /pricing, as an Offer. Leave `price` out where none is set yet. */
export type PricingOffer = {
  id: string
  name: string
  description: string
  price?: string
  /** The price is for a month. */
  monthly?: boolean
  availability: 'InStock' | 'PreOrder'
  category: string
}

export function createPricingGraph({
  webpage,
  faq,
  offers,
  words,
  url = `${SITE}/pricing`,
  locale = 'en',
}: {
  webpage: Record<string, unknown>[]
  faq: Record<string, unknown>
  /** The catalog's and Services' words in the page's language (data/pricing.ts PRICING_SCHEMA). */
  words: {
    catalog: string
    selfService: { name: string; type: string; description: string }
    cloudService: { name: string; type: string; description: string }
  }
  /** The plans, self-hosted first. */
  offers: PricingOffer[]
  url?: string
  /** The language of the Product node's words. */
  locale?: Locale
}) {
  const nodes = offers.map((o) => ({
    '@type': 'Offer',
    '@id': `${SITE}/pricing#offer-${o.id}`,
    name: o.name,
    category: o.category,
    ...(o.price !== undefined ? { price: o.price, priceCurrency: 'USD' } : {}),
    ...(o.monthly && {
      priceSpecification: {
        '@type': 'UnitPriceSpecification',
        price: o.price,
        priceCurrency: 'USD',
        // UN/CEFACT code for a month.
        unitCode: 'MON',
      },
    }),
    availability: `https://schema.org/${o.availability}`,
    url,
    description: o.description,
    seller: { '@id': SCHEMA_IDS.org },
    itemOffered: { '@id': SCHEMA_IDS.software },
  }))
  const ref = (id: string) => ({ '@id': `${SITE}/pricing#offer-${id}` })
  return createJsonLdGraph([
    ...webpage,
    productSchema(locale, url),
    ...nodes,
    {
      '@type': 'OfferCatalog',
      '@id': SCHEMA_IDS.catalog,
      name: words.catalog,
      url,
      itemListElement: nodes.map((n, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: n.name,
        item: { '@id': n['@id'] },
      })),
    },
    {
      '@type': 'Service',
      '@id': SCHEMA_IDS.serviceOss,
      name: words.selfService.name,
      serviceType: words.selfService.type,
      description: words.selfService.description,
      provider: { '@id': SCHEMA_IDS.org },
      areaServed: 'Worldwide',
      offers: offers.filter((o) => o.id.startsWith('self')).map((o) => ref(o.id)),
      termsOfService: `${SITE}/terms`,
    },
    {
      '@type': 'Service',
      '@id': SCHEMA_IDS.serviceCloud,
      name: words.cloudService.name,
      serviceType: words.cloudService.type,
      description: words.cloudService.description,
      provider: { '@id': SCHEMA_IDS.org },
      areaServed: 'Worldwide',
      offers: offers.filter((o) => o.id.startsWith('cloud')).map((o) => ref(o.id)),
    },
    faq,
  ])
}

export function createVideoObjectSchema({
  name,
  description,
  thumbnailUrl,
  uploadDate,
  duration,
  embedUrl,
  contentUrl,
  watchPageUrl,
}: {
  name: string
  description: string
  thumbnailUrl: string | string[]
  uploadDate?: string
  duration?: string
  embedUrl: string
  /**
   * URL of the actual media file bytes. Do not set this to a YouTube watch page
   * URL. For YouTube embeds, prefer embedUrl only.
   */
  contentUrl?: string
  watchPageUrl: string
}) {
  const schema: Record<string, unknown> = {
    '@type': 'VideoObject',
    '@id': `${watchPageUrl}#video`,
    name,
    description: description || name,
    thumbnailUrl: Array.isArray(thumbnailUrl) ? thumbnailUrl : [thumbnailUrl],
    embedUrl,
    url: watchPageUrl,
    publisher: { '@id': SCHEMA_IDS.org },
  }
  if (contentUrl) schema.contentUrl = contentUrl
  if (uploadDate) schema.uploadDate = schemaDate(uploadDate)
  if (duration) schema.duration = duration
  return schema
}
