import type { ReactNode } from 'react'
import Hero from '@/components/home/hero'
import { TrustedBy } from '@/components/home/trusted-by'
import PlatformFeatures from '@/components/home/platform-features'
import WorksWithStack from '@/components/home/works-with-stack'
import OpenPlatform from '@/components/home/open-platform'
import WhyOpenlit from '@/components/home/why-openlit'
import HomeFaq from '@/components/home/home-faq'
import ProductOverview from '@/components/home/product-overview'
import { genPageMetadata } from 'app/seo'
import { createJsonLdGraph, createWebPageSchema, SCHEMA_IDS } from '@/components/structuredData'
import JsonLd from '@/components/json-ld'
import { HERO_DESCRIPTION, HERO_KEYWORDS, HERO_TITLE } from 'constants/hero'
import { createFaqPageSchema, HOME_FAQ_ITEMS } from 'constants/home-faq'
import { HOME_UPDATED } from 'constants/site-dates'

export const metadata = genPageMetadata({
  title: HERO_TITLE,
  description: HERO_DESCRIPTION,
  keywords: HERO_KEYWORDS,
  canonicalUrl: 'https://openlit.io',
  markdownUrl: 'https://openlit.io/index.md',
})

const homepageSchema = createWebPageSchema(
  `OpenLIT - ${HERO_TITLE}`,
  'https://openlit.io',
  HERO_DESCRIPTION,
  [{ name: 'Home', url: 'https://openlit.io' }],
  {
    fields: {
      mainEntity: { '@id': SCHEMA_IDS.software },
      dateModified: HOME_UPDATED,
      author: { '@type': 'Organization', '@id': SCHEMA_IDS.org, name: 'OpenLIT' },
    },
  }
)

const faqSchema = createFaqPageSchema(HOME_FAQ_ITEMS, 'https://openlit.io')

/**
 * Wraps a homepage section that starts below the fold. `content-visibility:
 * auto` lets the browser skip its layout and paint until it nears the
 * viewport (including the looping animations inside), and the remembered
 * `contain-intrinsic-size` placeholder keeps the scrollbar from jumping.
 * Heights are the desktop sizes measured on 2026-11-29; `auto` then keeps the
 * real size once a section has rendered.
 */
function BelowFold({
  height,
  reveal = true,
  children,
}: {
  height: number
  reveal?: boolean
  children: ReactNode
}) {
  return (
    <div
      className={`${reveal ? 'reveal-on-scroll ' : ''}cv-auto w-full`}
      style={{ containIntrinsicSize: `auto ${height}px` }}
    >
      {children}
    </div>
  )
}

export default function Page() {
  // overflow-clip, not overflow-hidden: hidden makes <main> a scroll container,
  // so the sections' scroll-driven reveal (animation-timeline: view()) would
  // track <main>, which never scrolls, instead of the page.
  return (
    <main className="mb-auto overflow-clip">
      <JsonLd data={createJsonLdGraph([homepageSchema, faqSchema])} />
      <div className="mx-auto flex min-h-screen w-full flex-col items-center justify-between">
        <Hero />
        <BelowFold height={234} reveal={false}>
          <TrustedBy />
        </BelowFold>
        <BelowFold height={1165}>
          <PlatformFeatures />
        </BelowFold>
        <BelowFold height={1255}>
          <WorksWithStack />
        </BelowFold>
        <BelowFold height={855}>
          <OpenPlatform />
        </BelowFold>
        <BelowFold height={1359}>
          <WhyOpenlit />
        </BelowFold>
        <BelowFold height={2059}>
          <ProductOverview />
        </BelowFold>
        <BelowFold height={2317}>
          <HomeFaq />
        </BelowFold>
      </div>
    </main>
  )
}

export const runtime = 'edge'
