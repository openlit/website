import { MetadataRoute } from 'next'
import { allBlogs } from 'lib/posts'
import siteMetadata from 'data/siteMetadata'
import competitors from 'data/comparisons'
import BEST_GUIDES from 'data/best-guides'
import { FEATURES, FEATURES_UPDATED } from 'data/features'
import { COMPARE_UPDATED, HOME_UPDATED, LEGAL_UPDATED, REBUILT } from 'constants/site-dates'
import { getYoutubeCatalog } from 'lib/youtube'
import { LANG_TAG, LOCALES, localePath } from 'lib/i18n/config'

/*
 * Every page a search engine should index, at its canonical address, with the day its
 * content last changed. No priority or changefreq: Google ignores both, and trusts
 * lastmod only while it is true, so a page with no known date gets none.
 */

const SITE = siteMetadata.siteUrl.replace(/\/$/, '')

/** The newest of some dates, as YYYY-MM-DD. */
const newest = (...dates: (string | undefined)[]) =>
  dates
    .filter((date): date is string => Boolean(date))
    .map((date) => new Date(date).toISOString().slice(0, 10))
    .sort()
    .at(-1)

/** A page in every language: each version is listed, naming the others as its alternates. */
function translated(path: string, lastModified?: string): MetadataRoute.Sitemap {
  const url = (locale: (typeof LOCALES)[number]) =>
    `${SITE}${localePath(locale, path)}`.replace(/\/$/, '')
  const languages = {
    ...Object.fromEntries(LOCALES.map((locale) => [LANG_TAG[locale], url(locale)])),
    'x-default': url('en'),
  }
  return LOCALES.map((locale) => ({ url: url(locale), lastModified, alternates: { languages } }))
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { videos, shorts } = await getYoutubeCatalog()
  const posts = allBlogs.filter((post) => !post.draft)
  // Reposts whose canonical is the partner's site are not ours to index.
  const ownPosts = posts.filter(
    (post) => !post.canonicalUrl || post.canonicalUrl.startsWith(`${SITE}/`)
  )
  const guideDates = BEST_GUIDES.map((guide) => guide.updated)

  return [
    ...translated('/', newest(HOME_UPDATED, REBUILT)),
    ...translated('/features', newest(FEATURES_UPDATED, REBUILT)),
    ...FEATURES.flatMap((feature) =>
      translated(`/features/${feature.slug}`, newest(FEATURES_UPDATED, REBUILT))
    ),
    ...translated('/pricing', REBUILT),
    ...translated('/compare', newest(COMPARE_UPDATED, REBUILT)),
    ...competitors.flatMap((competitor) =>
      translated(`/compare/${competitor.slug}`, newest(COMPARE_UPDATED, REBUILT))
    ),
    ...translated('/guides', newest(...guideDates, REBUILT)),
    ...BEST_GUIDES.flatMap((guide) =>
      translated(`/guides/${guide.slug}`, newest(guide.updated, REBUILT))
    ),
    ...['/about-us', '/contact', '/sandbox'].flatMap((path) => translated(path, REBUILT)),
    ...['/privacy-policy', '/terms'].flatMap((path) => translated(path, LEGAL_UPDATED)),

    // English only.
    {
      url: `${SITE}/blogs`,
      lastModified: newest(...posts.map((post) => post.lastmod || post.date), REBUILT),
    },
    ...ownPosts.map((post) => ({
      url: `${SITE}/${post.path}`,
      lastModified: newest(post.lastmod || post.date),
    })),
    {
      url: `${SITE}/videos`,
      lastModified: newest(...videos.map((video) => video.publishedAt), REBUILT),
    },
    // /shorts itself redirects to the latest short, so only the short pages are listed.
    ...videos.map((video) => ({
      url: `${SITE}/videos/${video.id}`,
      lastModified: newest(video.publishedAt),
    })),
    ...shorts.map((video) => ({
      url: `${SITE}/shorts/${video.id}`,
      lastModified: newest(video.publishedAt),
    })),
  ]
}
