import { GithubProvider } from 'contexts/github'

import Footer from '@/components/common/footer'
import SiteShell from '@/components/shell/site-shell'
import competitors from '@/data/comparisons'
import { bestGuidesIn } from '@/data/best-guides'
import { FEATURES, FEATURE_SECTIONS, featureWords } from '@/data/features'
import type { Locale } from 'lib/i18n/config'

/** Every page's frame (sidebar, bars, footer), in a language. */
export default function WrappedLayout({
  locale,
  children,
}: {
  locale: Locale
  children: React.ReactNode
}) {
  const nav = {
    compare: competitors.map((c) => ({ slug: c.slug, name: c.name })),
    guides: bestGuidesIn(locale).map((g) => ({ slug: g.slug, name: g.name })),
    // Only the names: the feature pages' copy stays on the server.
    features: FEATURES.map((f) => ({
      slug: f.slug,
      name: featureWords(locale)[f.slug]?.name ?? f.name,
      icon: f.icon,
      section: f.section,
    })),
    featureSections: FEATURE_SECTIONS.map((s) => s.key),
  }

  return (
    <GithubProvider>
      <SiteShell nav={nav} locale={locale}>
        <div className="relative flex min-h-full flex-col bg-white text-black dark:bg-stone-950 dark:text-white">
          <div className="flex-1">{children}</div>
          <Footer locale={locale} />
        </div>
      </SiteShell>
    </GithubProvider>
  )
}
