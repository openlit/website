'use client'

import { usePathname } from 'next/navigation'
import {
  ArrowRight,
  BookOpen,
  BookText,
  Building2,
  Clapperboard,
  Cpu,
  FlaskConical,
  GitCompare,
  Home,
  KeyRound,
  Newspaper,
  Search,
  ShieldCheck,
  Tag,
  Workflow,
  FileText,
  type LucideIcon,
} from 'lucide-react'
import { GithubIcon } from '@/components/ui/brand-icons'
import { Button } from '@/components/ui/button'
import { CardLink } from '@/components/ui/card-link'
import { NOT_FOUND } from '@/data/not-found'
import { useLocale } from '@/components/i18n/locale'
import { pageWords } from 'lib/i18n/words'
import { hrefIn } from 'lib/i18n/shell'
import type { Locale } from 'lib/i18n/config'
import { useSiteSearch } from '@/components/shell/site-search'
import { MarkedWord } from '@/components/common/marker-underline'

type QuickLink = {
  label: string
  description: string
  href: string
  icon: LucideIcon
}

type Copy = typeof NOT_FOUND

const siteLinks = (t: Copy, locale: Locale): QuickLink[] => [
  { ...t.site.home, href: hrefIn(locale, '/'), icon: Home },
  { ...t.site.pricing, href: hrefIn(locale, '/pricing'), icon: Tag },
  { ...t.site.compare, href: hrefIn(locale, '/compare'), icon: GitCompare },
  { ...t.site.blogs, href: hrefIn(locale, '/blogs'), icon: Newspaper },
  { ...t.site.videos, href: hrefIn(locale, '/videos'), icon: Clapperboard },
]

const productLinks = (t: Copy): QuickLink[] => [
  {
    ...t.product.observability,
    href: 'https://docs.openlit.io/latest/openlit/quickstart-ai-observability',
    icon: Workflow,
  },
  {
    ...t.product.evals,
    href: 'https://docs.openlit.io/latest/openlit/quickstart-evals',
    icon: FlaskConical,
  },
  {
    ...t.product.guardrails,
    href: 'https://docs.openlit.io/latest/openlit/quickstart-guard',
    icon: ShieldCheck,
  },
  {
    ...t.product.prompts,
    href: 'https://docs.openlit.io/latest/openlit/prompts-experiments/prompt-hub',
    icon: FileText,
  },
  {
    ...t.product.vault,
    href: 'https://docs.openlit.io/latest/openlit/developer-resources/vault',
    icon: KeyRound,
  },
  {
    ...t.product.gpu,
    href: 'https://docs.openlit.io/latest/openlit/quickstart-gpu',
    icon: Cpu,
  },
]

function LinkCard({ link }: { link: QuickLink }) {
  const Icon = link.icon
  const className =
    'group flex items-start gap-3 rounded-lg border border-stone-200 bg-white p-4 transition hover:border-brandPrimary/40 dark:border-stone-800 dark:bg-stone-950'
  const content = (
    <>
      <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-md border border-stone-200 bg-stone-50 text-stone-700 group-hover:text-brandPrimary dark:border-stone-800 dark:bg-stone-900 dark:text-stone-200">
        <Icon className="size-4" />
      </span>
      <span className="min-w-0">
        <span className="block text-sm font-semibold text-stone-950 dark:text-stone-50">
          {link.label}
        </span>
        <span className="mt-0.5 block text-xs leading-relaxed text-stone-500 dark:text-stone-400">
          {link.description}
        </span>
      </span>
    </>
  )

  return (
    <CardLink href={link.href} className={className}>
      {content}
    </CardLink>
  )
}

export default function NotFoundContent() {
  const locale = useLocale()
  const pathname = usePathname()
  const { openSearch } = useSiteSearch()
  const t = pageWords(locale, 'not-found', { NOT_FOUND }).NOT_FOUND

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-12 md:px-6 md:py-16">
      <div className="max-w-3xl">
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-brandPrimary">
          {t.eyebrow}
        </p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-stone-950 dark:text-stone-50 md:text-4xl">
          {t.title.before}
          <MarkedWord>{t.title.marked}</MarkedWord>
        </h1>
        <p className="mt-3 text-base leading-relaxed text-stone-600 dark:text-stone-300">
          {t.body.before}
          {pathname ? (
            <code className="break-all rounded-sm bg-stone-100 px-1.5 py-0.5 font-mono text-sm text-stone-800 dark:bg-stone-900 dark:text-stone-200">
              {pathname}
            </code>
          ) : (
            t.body.fallback
          )}
          {t.body.after}
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <Button onClick={openSearch} variant="brand" size="block">
            <Search className="h-4 w-4" />
            {t.search}
          </Button>
          <Button
            href={hrefIn(locale, '/')}
            variant="brandOutline"
            size="block"
            className="bg-white dark:bg-stone-950"
          >
            {t.home}
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <section className="mt-12">
        <h2 className="text-xl font-semibold text-stone-950 dark:text-stone-50">{t.popular}</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {siteLinks(t, locale).map((link) => (
            <LinkCard key={link.href} link={link} />
          ))}
        </div>
      </section>

      <section className="mt-12">
        <h2 className="text-xl font-semibold text-stone-950 dark:text-stone-50">
          {t.productTitle}
        </h2>
        <p className="mt-1 max-w-3xl text-sm leading-relaxed text-stone-500 dark:text-stone-400">
          {t.definition}
        </p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {productLinks(t).map((link) => (
            <LinkCard key={link.href} link={link} />
          ))}
        </div>
      </section>

      <section className="mt-12 grid gap-4 rounded-xl border border-stone-200 bg-white p-6 dark:border-stone-800 dark:bg-stone-950 md:grid-cols-[minmax(0,1fr)_auto] md:items-center">
        <div className="min-w-0">
          <h2 className="text-lg font-semibold text-stone-950 dark:text-stone-50">
            {t.start.title}
          </h2>
          <p className="mt-1 text-sm text-stone-600 dark:text-stone-300">{t.start.body}</p>
          {/* i18n-ignore: code */}
          <pre className="mt-4 overflow-x-auto rounded-md border border-stone-200 bg-stone-50 px-3 py-2.5 font-mono text-xs leading-relaxed text-stone-800 dark:border-stone-800 dark:bg-stone-900 dark:text-stone-200">
            {'pip install openlit\n\nimport openlit\nopenlit.init()'}
          </pre>
        </div>
        <div className="flex flex-col gap-2 md:w-56">
          <Button
            href="https://docs.openlit.io/latest/openlit/quickstart-ai-observability"
            external
            variant="brand"
            size="block"
            className="px-4"
          >
            <BookOpen className="h-4 w-4" />
            {t.start.quickstart}
          </Button>
          <Button
            href="https://github.com/openlit/openlit"
            external
            variant="brandOutline"
            size="block"
            className="px-4"
          >
            <GithubIcon className="h-4 w-4" />
            GitHub
          </Button>
        </div>
      </section>
    </div>
  )
}
