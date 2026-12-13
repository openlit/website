import { GithubProvider } from 'contexts/github'
import { allBlogs } from 'contentlayer/generated'
import { allCoreContent, sortPosts } from 'lib/content'

import Footer from '@/components/common/footer'
import SiteShell from '@/components/shell/site-shell'
import { STATIC_SEARCH_ITEMS, type SearchItem } from 'lib/search-index'
import competitors from '@/data/comparisons'
import { bestGuidesIn } from '@/data/best-guides'
import { FEATURES, FEATURE_SECTIONS } from '@/data/features'
import { FEATURES_ZH } from '@/data/features.zh'
import type { Locale } from 'lib/i18n/config'

/** Every page's frame (sidebar, bars, footer), in a language. */
export default function WrappedLayout({
  locale,
  children,
}: {
  locale: Locale
  children: React.ReactNode
}) {
  const blogItems: SearchItem[] = allCoreContent(sortPosts(allBlogs))
    .filter((post) => !('draft' in post && post.draft))
    .map((post) => ({
      id: `blog-${post.slug}`,
      title: post.title,
      description: post.summary,
      href: `/blogs/${post.slug}`,
      category: 'Blog' as const,
      keywords: Array.isArray(post.tags) ? post.tags.join(' ') : undefined,
    }))

  const nav = {
    compare: competitors.map((c) => ({ slug: c.slug, name: c.name })),
    guides: bestGuidesIn(locale).map((g) => ({ slug: g.slug, name: g.name })),
    // Only the names: the feature pages' copy stays on the server.
    features: FEATURES.map((f) => ({
      slug: f.slug,
      name: (locale === 'zh' && FEATURES_ZH[f.slug]?.name) || f.name,
      icon: f.icon,
      section: f.section,
    })),
    featureSections: FEATURE_SECTIONS.map((s) => s.key),
  }

  return (
    <GithubProvider>
      <SiteShell searchItems={[...STATIC_SEARCH_ITEMS, ...blogItems]} nav={nav} locale={locale}>
        <div className="relative flex min-h-full flex-col bg-white text-black dark:bg-stone-950 dark:text-white">
          <div className="flex-1">{children}</div>
          <Footer locale={locale} />
        </div>
      </SiteShell>
    </GithubProvider>
  )
}
