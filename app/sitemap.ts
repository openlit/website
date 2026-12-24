import { MetadataRoute } from 'next'
import { allBlogs } from 'contentlayer/generated'
import siteMetadata from 'data/siteMetadata'
import competitors from 'data/comparisons'
import BEST_GUIDES from 'data/best-guides'
import { FEATURES, FEATURES_UPDATED } from 'data/features'
import { COMPARE_UPDATED, HOME_UPDATED } from 'constants/site-dates'
import { getYoutubeCatalog } from 'lib/youtube'
import { LANG_TAG, LOCALES, localePath } from 'lib/i18n/config'

const SITE = siteMetadata.siteUrl.replace(/\/$/, '')
/** Stable content date for evergreen marketing pages (avoid build-time "today"). */
const CONTENT_UPDATED = '2026-10-01'

function toDate(value: string | Date | undefined) {
  if (!value) return undefined
  const date = value instanceof Date ? value : new Date(value)
  if (Number.isNaN(date.getTime())) return undefined
  return date.toISOString().slice(0, 10)
}

function entry({
  path,
  lastModified,
  changeFrequency,
  priority,
}: {
  path: string
  lastModified?: string | Date
  changeFrequency?: MetadataRoute.Sitemap[number]['changeFrequency']
  priority?: number
}): MetadataRoute.Sitemap[number] {
  return {
    url: path ? `${SITE}/${path.replace(/^\//, '')}` : SITE,
    lastModified: toDate(lastModified) || CONTENT_UPDATED,
    changeFrequency,
    priority,
  }
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const published = allBlogs.filter((post) => !post.draft)
  // Reposts whose canonical is the partner's site are not ours to index.
  const ownPosts = published.filter(
    (post) => !post.canonicalUrl || post.canonicalUrl.startsWith(`${SITE}/`)
  )
  const latestPostDate = published.reduce<string | undefined>((latest, post) => {
    const date = toDate(post.lastmod || post.date)
    if (!date) return latest
    return !latest || date > latest ? date : latest
  }, undefined)

  let youtubeVideoRoutes: MetadataRoute.Sitemap = []
  try {
    const catalog = await getYoutubeCatalog()
    youtubeVideoRoutes = [
      ...catalog.videos.map((video) =>
        entry({
          path: `videos/${video.id}`,
          lastModified: video.publishedAt || CONTENT_UPDATED,
          changeFrequency: 'weekly',
          priority: 0.7,
        })
      ),
      ...catalog.shorts.map((video) =>
        entry({
          path: `shorts/${video.id}`,
          lastModified: video.publishedAt || CONTENT_UPDATED,
          changeFrequency: 'weekly',
          priority: 0.6,
        })
      ),
    ]
  } catch {
    youtubeVideoRoutes = []
  }

  const routes: MetadataRoute.Sitemap = [
    entry({
      path: '',
      lastModified: HOME_UPDATED,
      changeFrequency: 'weekly',
      priority: 1,
    }),
    entry({
      path: 'features',
      lastModified: FEATURES_UPDATED,
      changeFrequency: 'monthly',
      priority: 0.9,
    }),
    ...FEATURES.map((f) =>
      entry({
        path: `features/${f.slug}`,
        lastModified: FEATURES_UPDATED,
        changeFrequency: 'monthly',
        priority: 0.8,
      })
    ),
    entry({
      path: 'pricing',
      lastModified: CONTENT_UPDATED,
      changeFrequency: 'weekly',
      priority: 0.9,
    }),
    entry({
      path: 'compare',
      lastModified: COMPARE_UPDATED,
      changeFrequency: 'weekly',
      priority: 0.9,
    }),
    entry({
      path: 'guides',
      lastModified: BEST_GUIDES.reduce((d, g) => (g.updated > d ? g.updated : d), CONTENT_UPDATED),
      changeFrequency: 'weekly',
      priority: 0.9,
    }),
    entry({
      path: 'blogs',
      lastModified: latestPostDate || CONTENT_UPDATED,
      changeFrequency: 'weekly',
      priority: 0.8,
    }),
    entry({
      path: 'about-us',
      lastModified: CONTENT_UPDATED,
      changeFrequency: 'monthly',
      priority: 0.6,
    }),
    entry({
      path: 'contact',
      lastModified: CONTENT_UPDATED,
      changeFrequency: 'yearly',
      priority: 0.5,
    }),
    entry({
      path: 'sandbox',
      lastModified: CONTENT_UPDATED,
      changeFrequency: 'monthly',
      priority: 0.7,
    }),
    // /shorts itself redirects to the latest short, so only the short pages are listed.
    entry({
      path: 'videos',
      lastModified: CONTENT_UPDATED,
      changeFrequency: 'daily',
      priority: 0.8,
    }),
    entry({
      path: 'privacy-policy',
      lastModified: CONTENT_UPDATED,
      changeFrequency: 'yearly',
      priority: 0.3,
    }),
    entry({
      path: 'terms',
      lastModified: CONTENT_UPDATED,
      changeFrequency: 'yearly',
      priority: 0.3,
    }),
  ]

  const compareRoutes = competitors.map((competitor) =>
    entry({
      path: `compare/${competitor.slug}`,
      lastModified: COMPARE_UPDATED,
      changeFrequency: 'monthly',
      priority: 0.8,
    })
  )

  const guideRoutes = BEST_GUIDES.map((guide) =>
    entry({
      path: `guides/${guide.slug}`,
      lastModified: guide.updated,
      changeFrequency: 'weekly',
      priority: 0.9,
    })
  )

  const blogRoutes = ownPosts.map((post) =>
    entry({
      path: post.path,
      lastModified: post.lastmod || post.date,
      changeFrequency: 'monthly',
      priority: 0.7,
    })
  )

  // Every page but posts and videos is also in every other language (/zh/...): list
  // each version, naming the others as its alternates.
  const translated = [...routes, ...guideRoutes, ...compareRoutes]
    .filter((r) => !/^\/(blogs|videos|shorts)(\/|$)/.test(r.url.slice(SITE.length)))
    .flatMap((r) => {
      const path = r.url.slice(SITE.length) || '/'
      const url = (l: (typeof LOCALES)[number]) =>
        `${SITE}${localePath(l, path)}`.replace(/\/$/, '')
      const languages = Object.fromEntries([
        ...LOCALES.map((l) => [LANG_TAG[l], url(l) || SITE]),
        ['x-default', url('en') || SITE],
      ])
      return LOCALES.map((l) => ({ ...r, url: url(l) || SITE, alternates: { languages } }))
    })
  const englishOnly = [...routes, ...blogRoutes, ...youtubeVideoRoutes].filter((r) =>
    /^\/(blogs|videos|shorts)(\/|$)/.test(r.url.slice(SITE.length))
  )

  return [...translated, ...englishOnly]
}

// Must stay static (no edge). Contentlayer in an edge sitemap breaks the
// Vercel/Cloudflare edge bundler: "Can't build edge function /sitemap.xml".
