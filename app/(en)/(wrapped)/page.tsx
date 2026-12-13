import CvHome from '@/components/home/cv-home'
import { genPageMetadata, ogImage } from 'app/seo'
import { createJsonLdGraph, createWebPageSchema, SCHEMA_IDS } from '@/components/structuredData'
import JsonLd from '@/components/json-ld'
import { HOME_DEFINITION, HOME_DESCRIPTION, HOME_FAQ, HOME_KEYWORDS, HOME_TITLE } from '@/data/home'
import { HOME_UPDATED } from 'constants/site-dates'

const URL = 'https://openlit.io'

export const metadata = genPageMetadata({
  title: HOME_TITLE,
  description: HOME_DESCRIPTION,
  keywords: HOME_KEYWORDS,
  canonicalUrl: URL,
  markdownUrl: `${URL}/index.md`,
  locale: 'en',
  path: '/',
})

const homepageSchema = createWebPageSchema(
  `OpenLIT - ${HOME_TITLE}`,
  URL,
  HOME_DESCRIPTION,
  [{ name: 'Home', url: URL }],
  {
    fields: {
      abstract: HOME_DEFINITION,
      mainEntity: { '@id': SCHEMA_IDS.software },
      image: ogImage('home'),
      dateModified: HOME_UPDATED,
      author: { '@type': 'Organization', '@id': SCHEMA_IDS.org, name: 'OpenLIT' },
    },
  }
)

// The same questions and answers the page shows (components/ui/faq.tsx).
const faqSchema = {
  '@type': 'FAQPage',
  '@id': `${URL}/#faq`,
  mainEntity: HOME_FAQ.map(({ q, a }) => ({
    '@type': 'Question',
    name: q,
    acceptedAnswer: { '@type': 'Answer', text: a },
  })),
}

export default function Page() {
  return (
    <>
      <JsonLd data={createJsonLdGraph([homepageSchema, faqSchema])} />
      <CvHome locale="en" />
    </>
  )
}
