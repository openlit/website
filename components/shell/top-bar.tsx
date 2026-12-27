'use client'

import { useContext, Fragment, useMemo, type ReactNode } from 'react'
import { ChevronsUpDownIcon, MenuIcon } from 'lucide-react'
import { GithubIcon } from '@/components/ui/brand-icons'
import { GithubContext } from 'contexts/github'
import siteMetadata from '@/data/siteMetadata'
import { cn } from 'lib/utils'
import { Menu, MenuLink, MenuTrigger } from '@/components/ui/menu'
import { Button } from '@/components/ui/button'
import { useSidebar } from './sidebar-layout-context'
import {
  ALL_FEATURES,
  COMPANY,
  HOME,
  PRICING,
  RESOURCES,
  useAllDests,
  useDestText,
  under,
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
  icon: ReactNode
  /** The group's own page, first in its menu; a group without one opens its first page. */
  own?: Dest
  dests: Dest[]
}

/** The site's groups; the features' destinations come from the nav data. */
function groupsFor(featureDests: Dest[]): Group[] {
  return [
    { key: 'features', icon: ALL_FEATURES.icon, own: ALL_FEATURES, dests: featureDests },
    { key: 'resources', icon: RESOURCES[0].icon, dests: RESOURCES },
    { key: 'company', icon: COMPANY[0].icon, dests: COMPANY },
  ]
}

function titleCase(segment: string) {
  return decodeURIComponent(segment)
    .split('-')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ')
}

/** A step of the trail that opens a menu of the places beside it. */
function Crumb({
  label,
  text,
  strong,
  className,
  children,
}: {
  label: string
  text: string
  /** The page you're on, rather than a way back. */
  strong: boolean
  className?: string
  children: ReactNode
}) {
  return (
    <Menu
      label={label}
      className={className}
      trigger={
        <MenuTrigger className="outline-hidden flex h-8 w-auto min-w-0 max-w-full items-center gap-1.5 rounded-md bg-transparent px-2 text-[13px] hover:bg-shell-muted focus-visible:ring-[3px] focus-visible:ring-shell-ring">
          <span
            className={cn(
              'max-w-56 truncate',
              strong ? 'font-medium text-shell-fg' : 'text-shell-muted-fg'
            )}
          >
            {text}
          </span>
          <ChevronsUpDownIcon className="size-3.5 shrink-0 text-shell-muted-fg" />
        </MenuTrigger>
      }
    >
      {children}
    </Menu>
  )
}

function CrumbRow({
  icon,
  href,
  here,
  children,
}: {
  icon: ReactNode
  href: string
  here: boolean
  children: ReactNode
}) {
  return (
    <MenuLink href={href} aria-current={here ? 'page' : undefined}>
      {icon}
      <span className="flex-1 truncate">{children}</span>
    </MenuLink>
  )
}

const Slash = () => (
  <span aria-hidden="true" className="text-shell-muted-fg opacity-60">
    /
  </span>
)

/** Where you are: [section ⇅] / [page ⇅] / item. The first menu has the site's sections, the second the section's pages. */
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
  const group = under('/features')(pathname)
    ? groups[0]
    : groups.find((g) => current && g.dests.includes(current))
  const pages = group ? [...(group.own ? [group.own] : []), ...group.dests] : []
  const page = pages.find((d) => d.key === current?.key) ?? group?.own
  let item: string | null = null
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
    if (last && !opaque) item = guide?.name ?? (tool ? m.vs(tool.name) : titleCase(last))
  }
  // Outside a group (home, contact…) the selector names the page itself.
  const lastSegment = pathname.split('/').filter(Boolean).pop()
  const section =
    (group && m.groups[group.key]) ??
    (current && text(current).label) ??
    (lastSegment ? titleCase(lastSegment) : m.dests.home)

  const sectionRow = (g: Group) => (
    <CrumbRow
      key={g.key}
      icon={g.icon}
      href={text(g.own ?? g.dests[0]).href}
      here={g.key === group?.key}
    >
      {m.groups[g.key]}
    </CrumbRow>
  )

  return (
    <nav aria-label={m.breadcrumb} className="flex min-w-0 items-center text-[13px]">
      <Crumb
        label={m.switchSection}
        text={section}
        strong={!page}
        className={cn('-ms-2', page ? 'shrink-0' : 'min-w-0')}
      >
        {[HOME, PRICING].map((d, i) => (
          <Fragment key={d.key}>
            <CrumbRow icon={d.icon} href={text(d).href} here={d.match(pathname)}>
              {text(d).label}
            </CrumbRow>
            {/* Features come between Home and Pricing, as in the sidebar. */}
            {i === 0 ? sectionRow(groups[0]) : null}
          </Fragment>
        ))}
        {groups.slice(1).map(sectionRow)}
      </Crumb>
      {page ? (
        <>
          <Slash />
          {pages.length > 1 ? (
            <Crumb
              label={m.switchPage}
              text={text(page).label}
              strong={!item}
              className={item ? 'shrink-0' : 'min-w-0'}
            >
              {pages.map((d) => (
                <CrumbRow key={d.key} icon={d.icon} href={text(d).href} here={d.key === page.key}>
                  {text(d).label}
                </CrumbRow>
              ))}
            </Crumb>
          ) : (
            <span aria-current="page" className="truncate px-2 font-medium text-shell-fg">
              {text(page).label}
            </span>
          )}
        </>
      ) : null}
      {item ? (
        <>
          <Slash />
          <span
            title={item}
            aria-current="page"
            className="min-w-0 max-w-48 truncate px-2 font-medium text-shell-fg"
          >
            {item}
          </span>
        </>
      ) : null}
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
