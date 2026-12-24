'use client'

import Link from 'next/link'
import PixelWordmark from './pixel-wordmark'
import { usePathname } from 'next/navigation'
import { useContext } from 'react'
import { ArrowUpRightIcon, BookOpenIcon, ChevronRightIcon, TerminalIcon } from 'lucide-react'
import { GithubIcon } from '@/components/ui/brand-icons'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import siteMetadata from 'data/siteMetadata'
import { useNavData, type NavData } from '@/components/shell/nav-data'
import { GithubContext } from 'contexts/github'
import { DOCS_URL, GET_STARTED_URL } from '@/components/shell/links'
import { useLocale } from '@/components/i18n/locale'
import { numbers } from 'lib/i18n/numbers'
import type { Locale } from 'lib/i18n/config'
import { hrefIn, SHELL } from 'lib/i18n/shell'

/*
 * Every page ends with link columns split by rules, the repo row and the
 * legal line.
 */

type FooterLink = { text: string; link: string; mono?: boolean }

type ShellText = (typeof SHELL)['en']

/** The link columns in a language. Names of features, tools and guides stay as they are. */
function columns(
  m: ShellText,
  locale: Locale,
  nav: NavData
): { heading: string; links: FooterLink[] }[] {
  const f = m.footer
  // Feature names come in the page's language from the nav data.
  const name = (slug: string, en: string) => nav.features.find((x) => x.slug === slug)?.name || en
  return [
    {
      heading: f.product,
      links: [
        { text: f.features, link: '/features' },
        { text: name('gateway', 'Gateway'), link: '/features/gateway' },
        { text: name('roi', 'ROI'), link: '/features/roi' },
        { text: name('improvements', 'Improvements'), link: '/features/improvements' },
        { text: f.pricing, link: '/pricing' },
        { text: f.sandbox, link: '/sandbox' },
      ],
    },
    {
      heading: 'SDK',
      links: [
        {
          text: 'pip install openlit', // i18n-ignore: a command
          link: 'https://docs.openlit.io/latest/sdk/overview',
          mono: true,
        },
        {
          text: 'npm install openlit', // i18n-ignore: a command
          link: 'https://docs.openlit.io/latest/sdk/overview',
          mono: true,
        },
        { text: f.integrations, link: 'https://docs.openlit.io/latest/sdk/integrations/overview' },
        { text: f.selfHosting, link: 'https://docs.openlit.io/latest/openlit/installation' },
      ],
    },
    {
      heading: f.resources,
      links: [
        { text: f.docs, link: DOCS_URL },
        { text: f.blog, link: '/blogs' },
        { text: f.videos, link: '/videos' },
        { text: f.shorts, link: '/shorts' },
        { text: f.guides, link: '/guides' },
      ],
    },
    {
      heading: f.compare,
      links: [
        ...nav.compare.map((c) => ({ text: m.vs(c.name), link: `/compare/${c.slug}` })),
        { text: f.allComparisons, link: '/compare' },
        ...nav.guides.map((g) => ({ text: g.name, link: `/guides/${g.slug}` })),
      ],
    },
    {
      heading: f.company,
      links: [
        { text: f.about, link: '/about-us' },
        { text: f.contact, link: '/contact' },
        { text: 'GitHub', link: siteMetadata.siteRepo },
        { text: 'YouTube', link: siteMetadata.youtube },
        { text: 'Slack', link: siteMetadata.slack },
      ],
    },
  ]
}

function legal(m: ShellText): FooterLink[] {
  return [
    { text: m.footer.privacy, link: '/privacy-policy' },
    { text: m.footer.terms, link: '/terms' },
    { text: m.footer.security, link: 'https://github.com/openlit/openlit/blob/main/SECURITY.md' },
    { text: m.footer.license, link: 'https://github.com/openlit/openlit/blob/main/LICENSE' },
  ]
}

function FLink({ item, className }: { item: FooterLink; className: string }) {
  const locale = useLocale()
  const external = item.link.startsWith('http') || item.link.startsWith('mailto:')
  if (external) {
    return (
      <a href={item.link} target="_blank" rel="noopener noreferrer" className={className}>
        {item.text}
        <ArrowUpRightIcon aria-hidden="true" className="ms-0.5 inline size-3 opacity-60" />
      </a>
    )
  }
  return (
    <Link href={hrefIn(locale, item.link)} className={className}>
      {item.text}
    </Link>
  )
}

function Stars({ locale }: { locale: Locale }) {
  const { info } = useContext(GithubContext)
  const n = info?.stargazers_count
  const label = n == null ? '—' : numbers(locale).compact(n)
  return <Badge variant="count">{label}</Badge>
}

export default function Footer({ locale = 'en' }: { locale?: Locale }) {
  const pathname = usePathname() || ''
  const m = SHELL[locale]
  const nav = useNavData()
  // Immersive Shorts feed: keep the chrome light.
  if (pathname.startsWith('/shorts')) return null

  return (
    <footer id="footer" className="cv bg-fp-bg pt-[clamp(64px,8cqi,120px)] text-fp-ink">
      <div className="cv-px mx-auto max-w-[1400px]">
        <nav
          aria-label={m.footer.label}
          className="grid grid-cols-2 border-b border-fp-line sm:grid-cols-3 lg:grid-cols-5"
        >
          {columns(m, locale, nav).map((col, i) => (
            <div
              key={col.heading}
              className={`min-w-0 py-8 pe-6 ${i > 0 ? 'lg:border-s lg:border-fp-line lg:ps-6' : ''}`}
            >
              <h2 className="text-[15px] text-fp-ink3">{col.heading}</h2>
              <ul className="mt-5 flex flex-col gap-3">
                {col.links.map((item) => (
                  <li key={item.text}>
                    <FLink
                      item={item}
                      className={`text-[16px] leading-[1.4] text-fp-ink transition-colors hover:text-fp-ink2 ${item.mono ? 'font-mono text-[14px]' : ''}`}
                    />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
        <div className="flex flex-col gap-4 border-b border-fp-line py-6 sm:flex-row sm:items-center sm:justify-between">
          <a
            href={siteMetadata.siteRepo}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 text-[15px] text-fp-ink2 hover:text-fp-ink"
          >
            <GithubIcon className="size-5 text-fp-ink" />
            {m.footer.sdk}
            <Stars locale={locale} />
          </a>
          <div className="flex flex-wrap items-center gap-2">
            <span className="me-2 text-[15px] text-fp-ink3">{m.footer.getOpenlit}</span>
            <Button
              href="https://github.com/openlit/openlit-platform"
              external
              variant="surface"
              size="xl"
            >
              <GithubIcon className="size-4" />
              {m.footer.selfHost}
            </Button>
            <Button href={DOCS_URL} external variant="surface" size="xl">
              <BookOpenIcon className="size-4" />
              {m.footer.readDocs}
            </Button>
          </div>
        </div>
      </div>
      <div className="cv-px mx-auto max-w-[1400px] pt-[clamp(2rem,5cqi,4rem)]">
        <PixelWordmark className="mx-auto max-w-6xl" />
        {/* The legal line, under the name. */}
        <div className="flex flex-col gap-3 pb-6 pt-8 text-[13px] text-fp-ink3 sm:flex-row sm:items-center sm:justify-between">
          <ul className="flex flex-wrap gap-x-5 gap-y-1">
            {legal(m).map((item) => (
              <li key={item.text}>
                <FLink item={item} className="hover:text-fp-ink" />
              </li>
            ))}
          </ul>
          <p className="font-mono">© {new Date().getFullYear()} OpenLIT</p>
        </div>
      </div>
    </footer>
  )
}
