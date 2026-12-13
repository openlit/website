import CvHome from '@/components/home/cv-home'
import { genPageMetadata, ogImage } from 'app/seo'
import { createJsonLdGraph, createWebPageSchema, SCHEMA_IDS } from '@/components/structuredData'
import JsonLd from '@/components/json-ld'
import {
  HOME_DEFINITION_ZH,
  HOME_DESCRIPTION_ZH,
  HOME_FAQ_ZH,
  HOME_KEYWORDS_ZH,
  HOME_TITLE_ZH,
} from '@/data/home.zh'
import { HOME_UPDATED } from 'constants/site-dates'
import { LANG_TAG } from 'lib/i18n/config'

const URL = 'https://openlit.io/zh'

export const metadata = {
  ...genPageMetadata({
    title: HOME_TITLE_ZH,
    description: HOME_DESCRIPTION_ZH,
    keywords: HOME_KEYWORDS_ZH,
    canonicalUrl: URL,
    locale: 'zh',
    path: '/',
  }),
  // This page shares its segment with the /zh root layout, so the layout's
  // "%s | OpenLIT" title template does not apply: add the site name here.
  title: { absolute: `${HOME_TITLE_ZH} | OpenLIT` },
}

const homepageSchema = createWebPageSchema(
  `OpenLIT - ${HOME_TITLE_ZH}`,
  URL,
  HOME_DESCRIPTION_ZH,
  [{ name: '首页', url: URL }],
  {
    inLanguage: LANG_TAG.zh,
    fields: {
      abstract: HOME_DEFINITION_ZH,
      mainEntity: { '@id': SCHEMA_IDS.software },
      image: ogImage('home', 'zh'),
      dateModified: HOME_UPDATED,
      author: { '@type': 'Organization', '@id': SCHEMA_IDS.org, name: 'OpenLIT' },
    },
  }
)

// The same questions and answers the page shows (components/ui/faq.tsx).
const faqSchema = {
  '@type': 'FAQPage',
  '@id': `${URL}#faq`,
  inLanguage: LANG_TAG.zh,
  mainEntity: HOME_FAQ_ZH.map(({ q, a }) => ({
    '@type': 'Question',
    name: q,
    acceptedAnswer: { '@type': 'Answer', text: a },
  })),
}

export default function ZhHomePage() {
  return (
    <>
      <JsonLd data={createJsonLdGraph([homepageSchema, faqSchema])} />
      <CvHome locale="zh" />
    </>
  )
}
