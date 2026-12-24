'use client'

import Link from 'next/link'
import { useContext, useMemo } from 'react'
import { ChevronsUpDownIcon, MenuIcon } from 'lucide-react'
import { GithubIcon } from '@/components/ui/brand-icons'
import { GithubContext } from 'contexts/github'
import siteMetadata from '@/data/siteMetadata'
import { cn } from 'lib/utils'
import { Menu, MenuLink, MenuSection, MenuTrigger } from '@/components/ui/menu'
import { Button } from '@/components/ui/button'
import { useSidebar } from './sidebar-layout-context'
import {
  COMPANY,
  HOME,
  PRICING,
  RESOURCES,
  useAllDests,
  useDestText,
  useSitePath,
  type Dest,
} from './site-sidebar'
import { useLocale } from '@/components/i18n/locale'
import { numbers } from 'lib/i18n/numbers'
import { SHELL } from 'lib/i18n/shell'
import { useNavData } from './nav-data'
import { GET_STARTED_URL } from './links'

type Group = {
  key: 'features' | 'resources' | 'company'
  /** The group's own page, when it has one: there the trail shows just the group. */
  href?: string
  dests: Dest[]
}

/** The menu's groups; the features' destinations come from the nav data. */
function groupsFor(featureDests: Dest[]): Group[] {
  return [
    { key: 'features', href: '/features', dests: [...featureDests, PRICING] },
    { key: 'resources', dests: RESOURCES },
    { key: 'company', href: '/about-us', dests: COMPANY },
  ]
}

function titleCase(segment: string) {
  return decodeURIComponent(segment)
    .split('-')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ')
}

/** Where you are: [group ⇅] / page / item, as the app's project switcher and trail. */
function Breadcrumb() {
  const pathname = useSitePath()
  const locale = useLocale()
  const m = SHELL[locale]
  const text = useDestText()
  const { guides, compare } = useNavData()
  const { all: allDests, featureDests } = useAllDests()
  const groups = useMemo(() => groupsFor(featureDests), [featureDests])
  const current = allDests
    .filter((d) => d.key !== 'home' && d.match(pathname))
    .sort((a, b) => b.href.length - a.href.length)[0]
  const group =
    pathname === '/features' || pathname.startsWith('/features/')
      ? groups[0]
      : groups.find((g) => current && g.dests.includes(current))
  const trail: { label: string; href?: string }[] = []
  if (current && current.href !== group?.href) trail.push(text(current))
  // A page inside a section (a post, a guide): its own name, last.
  if (current && pathname !== current.href && pathname.startsWith(`${current.href}/`)) {
    const rest = pathname
      .slice(current.href.length + 1)
      .split('/')
      .filter(Boolean)
    const last = rest[rest.length - 1]
    // A guide's or comparison's own name, in the page's language; else the slug as words.
    const one = rest.length === 1
    const guide = current.key === 'guides' && one ? guides.find((g) => g.slug === last) : null
    const tool = current.key === 'compare' && one ? compare.find((c) => c.slug === last) : null
    // A video's address is only its YouTube id: no name to show, so stop at "Videos".
    const opaque = current.key === 'videos'
    if (last && !opaque)
      trail.push({ label: guide?.name ?? (tool ? m.vs(tool.name) : titleCase(last)) })
  }
  // Outside a group (home, contact…) the selector names the page itself.
  const lastSegment = pathname.split('/').filter(Boolean).pop()
  const switcherLabel =
    (group && m.groups[group.key]) ??
    (current && text(current).label) ??
    (lastSegment ? titleCase(lastSegment) : m.dests.home)

  return (
    <nav aria-label={m.breadcrumb} className="flex min-w-0 items-center gap-1 text-[13px]">
      <Menu
        label={m.switchSection}
        className={cn('-ms-2', trail.length ? 'shrink-0' : 'min-w-0')}
        trigger={
          <MenuTrigger className="outline-hidden flex h-8 w-auto min-w-0 items-center gap-1.5 rounded-md bg-transparent px-2 text-[13px] hover:bg-shell-muted focus-visible:ring-[3px] focus-visible:ring-shell-ring">
            <span className="max-w-56 truncate font-medium text-shell-fg">{switcherLabel}</span>
            <ChevronsUpDownIcon className="size-3.5 shrink-0 text-shell-muted-fg" />
          </MenuTrigger>
        }
      >
        <MenuLink href={text(HOME).href} aria-current={pathname === '/' ? 'page' : undefined}>
          {HOME.icon}
          <span className="flex-1 truncate">{text(HOME).label}</span>
        </MenuLink>
        {groups.map((g) => (
          <MenuSection key={g.key} label={m.groups[g.key]}>
            {g.dests.map((d) => (
              <MenuLink
                key={d.key}
                href={text(d).href}
                aria-current={current?.key === d.key ? 'page' : undefined}
              >
                {d.icon}
                <span className="flex-1 truncate">{text(d).label}</span>
              </MenuLink>
            ))}
          </MenuSection>
        ))}
      </Menu>
      {trail.map((c, i) => {
        const last = i === trail.length - 1
        const cls = cn(
          'max-w-48 truncate no-underline',
          last ? 'font-medium text-shell-fg' : 'leading-6 text-shell-muted-fg hover:text-shell-fg'
        )
        return (
          <span
            key={`${c.label}-${i}`}
            // The page's name gives way on a phone, not the way back: that stays tappable.
            className={cn('flex items-center gap-1', last ? 'min-w-0' : 'shrink-0')}
          >
            <span aria-hidden="true" className="px-1 text-shell-muted-fg opacity-60">
              /
            </span>
            {c.href && !last ? (
              <Link href={c.href} title={c.label} className={cls}>
                {c.label}
              </Link>
            ) : (
              <span title={c.label} aria-current={last ? 'page' : undefined} className={cls}>
                {c.label}
              </span>
            )}
          </span>
        )
      })}
    </nav>
  )
}

function Stars() {
  const { info } = useContext(GithubContext)
  const n = info?.stargazers_count
  const locale = useLocale()
  const fmt = numbers(locale)
  const m = SHELL[locale]
  return (
    <Button
      href={siteMetadata.siteRepo}
      external
      variant="outline"
      aria-label={n ? `openlit/openlit · ${m.stars(fmt.int(n))}` : 'openlit/openlit · GitHub'}
      className="hidden px-2.5 focus-visible:ring-[3px] focus-visible:ring-shell-ring sm:inline-flex"
    >
      <GithubIcon className="size-4" />
      {/* A fixed width, so the bar doesn't move when the count arrives. In em, not
          ch: ch follows the font, so 5ch grew 6px when Geist replaced its stand-in. */}
      <span className="inline-block w-[3.36em] text-center tabular-nums">
        {n ? fmt.int(n) : '—'}
      </span>
    </Button>
  )
}

export default function TopBar() {
  const { setMobileOpen } = useSidebar()
  const m = SHELL[useLocale()]
  return (
    <header className="flex h-12 shrink-0 items-center gap-2 border-b border-shell-border pe-4 ps-3 md:ps-6">
      <Button
        variant="shell"
        size="icon"
        aria-label={m.openMenu}
        onClick={() => setMobileOpen(true)}
        className="md:hidden"
      >
        <MenuIcon className="size-4" />
      </Button>
      <Breadcrumb />
      <div className="ms-auto flex shrink-0 items-center gap-2">
        <Stars />
        <Button
          href={GET_STARTED_URL}
          external
          className="border-0 px-2.5 focus-visible:ring-[3px] focus-visible:ring-shell-ring"
        >
          {m.getStarted}
        </Button>
      </div>
    </header>
  )
}
