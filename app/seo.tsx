import { Metadata } from 'next'
import siteMetadata from 'data/siteMetadata'
import { LANG_TAG, LOCALES, localePath, OG_LOCALE, type Locale } from 'lib/i18n/config'

/**
 * A page's share card, made by scripts/og-images.mjs: public/static/images/og/
 * (English) and og/<code>/ (the other languages), each 1200 × 630.
 */
export function ogImage(name: string, locale: Locale = 'en') {
  const site = siteMetadata.siteUrl.replace(/\/$/, '')
  return `${site}/static/images/og/${locale === 'en' ? '' : `${locale}/`}${name}.png`
}

/** Share images. Without one, the home card in the page's language (1200 × 630). */
export function shareImages(alt: string, image?: string, locale: Locale = 'en') {
  const url = image || ogImage('home', locale)
  // Cards from scripts/og-images.mjs are all 1200 × 630; other images keep their own size.
  const sized = url.includes('/static/images/og/') ? { width: 1200, height: 630 } : {}
  return [{ url, ...sized, alt }]
}

/**
 * A meta description from longer text (a video's YouTube description): its
 * first paragraph, cut at a word to 160 characters at most.
 */
export function clipDescription(text: string, max = 160) {
  const first = text
    .split(/\n\s*\n/)[0]
    .replace(/\s+/g, ' ')
    .trim()
  if (first.length <= max) return first
  const cut = first.slice(0, max - 1)
  return `${cut.slice(0, cut.lastIndexOf(' ')).replace(/[\s,.;:]+$/, '')}…`
}

interface PageSEOProps {
  title: string
  description?: string
  image?: string
  canonicalUrl: string
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  [key: string]: any
  /** With path: the page exists in every language, so canonical and hreflang follow it. */
  locale?: Locale
  /** The page's path without a language prefix, e.g. /features/roi. */
  path?: string
}

export function genPageMetadata({
  title,
  description,
  image,
  canonicalUrl,
  keywords,
  markdownUrl,
  locale,
  path,
  ...rest
}: PageSEOProps): Metadata {
  const desc = description || siteMetadata.description
  const shareTitle = `${title} | ${siteMetadata.title}`
  const site = siteMetadata.siteUrl.replace(/\/$/, '')
  const url = (l: Locale) => `${site}${localePath(l, path ?? '/')}`.replace(/\/$/, '') || site
  const lang = path && locale ? locale : undefined
  if (lang) canonicalUrl = url(lang)
  return {
    title,
    description: desc,
    keywords,
    alternates: {
      canonical: canonicalUrl || siteMetadata.siteUrl,
      ...(lang
        ? {
            languages: {
              ...Object.fromEntries(LOCALES.map((l) => [LANG_TAG[l], url(l)])),
              'x-default': url('en'),
            },
          }
        : {}),
      ...(markdownUrl
        ? {
            types: {
              'text/markdown': markdownUrl,
            },
          }
        : {}),
    },
    openGraph: {
      title: shareTitle,
      description: desc,
      url: canonicalUrl || siteMetadata.siteUrl,
      siteName: siteMetadata.title,
      images: shareImages(shareTitle, image, lang),
      locale: OG_LOCALE[lang ?? 'en'],
      type: 'website',
    },
    twitter: {
      title: shareTitle,
      description: desc,
      card: 'summary_large_image',
      images: shareImages(shareTitle, image, lang),
    },
    ...rest,
  }
}
