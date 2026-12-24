'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useCallback, useContext, useMemo, useState, type ReactNode } from 'react'
import {
  ArrowUpRightIcon,
  Building2Icon,
  ChevronRightIcon,
  ChevronsUpDownIcon,
  ClapperboardIcon,
  FileTextIcon,
  GitCompareIcon,
  HomeIcon,
  InfoIcon,
  LanguagesIcon,
  LayoutGridIcon,
  ListOrderedIcon,
  LogInIcon,
  MoonIcon,
  NewspaperIcon,
  SearchIcon,
  SunIcon,
  TagIcon,
} from 'lucide-react'
import { GithubIcon } from '@/components/ui/brand-icons'
import { GithubContext } from 'contexts/github'
import siteMetadata from '@/data/siteMetadata'
import { useNavData, type NavFeature } from './nav-data'
import { useTheme } from '@/components/theme-toggle'
import { useSiteSearch } from './site-search'
import { useSidebar } from './sidebar-layout-context'
import {
  SidebarContent,
  SidebarFooter,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarItem,
  SidebarSubLabel,
} from './sidebar-parts'
import { FeatureIcon, Logo } from './openlit-icons'
import { SidebarPanel } from './sidebar-panel'
import { ButtonBase } from '@/components/ui/button'
import {
  Menu,
  MenuAction,
  MenuLink,
  MenuSection,
  MenuSeparator,
  MenuTrigger,
} from '@/components/ui/menu'

import { DOCS_URL, GET_STARTED_URL } from './links'
import { useLocale } from '@/components/i18n/locale'
import { numbers } from 'lib/i18n/numbers'
import { LANG_NAME, LANG_TAG, LOCALES, localePath, splitLocale, type Locale } from 'lib/i18n/config'
import { hrefIn, SHELL } from 'lib/i18n/shell'

/** A place the nav goes. `match` says when it's the page you're on. */
export type Dest = {
  key: string
  href: string
  label: string
  icon: ReactNode
  match: (path: string) => boolean
}

const under = (prefix: string) => (path: string) => path === prefix || path.startsWith(`${prefix}/`)

/** A feature's destination; its name is already in the page's language (nav data). */
const featureDest = (f: NavFeature): Dest => ({
  key: f.slug,
  href: `/features/${f.slug}`,
  label: f.name,
  icon: <FeatureIcon name={f.icon} />,
  match: under(`/features/${f.slug}`),
})

/** English words, the fallback label of each destination; useDestText gives the page's language. */
const EN = SHELL.en

export const HOME: Dest = {
  key: 'home',
  href: '/',
  label: EN.dests['home'],
  icon: <HomeIcon />,
  match: (p) => p === '/',
}
export const PRICING: Dest = {
  key: 'pricing',
  href: '/pricing',
  label: EN.dests['pricing'],
  icon: <TagIcon />,
  match: under('/pricing'),
}

export const RESOURCES: Dest[] = [
  {
    key: 'blogs',
    href: '/blogs',
    label: EN.dests['blogs'],
    icon: <NewspaperIcon />,
    match: under('/blogs'),
  },
  {
    key: 'compare',
    href: '/compare',
    label: EN.dests['compare'],
    icon: <GitCompareIcon />,
    match: under('/compare'),
  },
  {
    key: 'videos',
    href: '/videos',
    label: EN.dests['videos'],
    icon: <ClapperboardIcon />,
    match: (p) => under('/videos')(p) || under('/shorts')(p),
  },
  {
    key: 'guides',
    href: '/guides',
    label: EN.dests['guides'],
    icon: <ListOrderedIcon />,
    match: under('/guides'),
  },
]
export const COMPANY: Dest[] = [
  {
    key: 'about',
    href: '/about-us',
    label: EN.dests['about'],
    icon: <InfoIcon />,
    match: under('/about-us'),
  },
]

/** Each tool comparison, for the Compare panel. */
const compareDest = (c: { slug: string; name: string }): Dest => ({
  key: c.slug,
  href: `/compare/${c.slug}`,
  label: EN.vs(c.name),
  icon: <GitCompareIcon />,
  match: under(`/compare/${c.slug}`),
})
const ALL_COMPARISONS: Dest = {
  key: 'compare-all',
  href: '/compare',
  label: EN.dests['compare-all'],
  icon: <GitCompareIcon />,
  match: (p) => p === '/compare',
}

const ALL_FEATURES: Dest = {
  key: 'features-all',
  href: '/features',
  label: EN.dests['features-all'],
  icon: <LayoutGridIcon />,
  match: (p) => p === '/features',
}

const FEATURES_DEST: Dest = {
  key: 'features',
  href: '/features',
  label: EN.dests['features'],
  icon: <LayoutGridIcon />,
  match: (p) => p === '/features',
}

/** Every destination, the features' from the server's nav data. */
export function useAllDests() {
  const { features } = useNavData()
  return useMemo(() => {
    const featureDests = features.map(featureDest)
    return {
      featureDests,
      all: [HOME, ...featureDests, FEATURES_DEST, PRICING, ...RESOURCES, ...COMPANY] as Dest[],
    }
  }, [features])
}

/** The page's path without its language prefix. */
export function useSitePath() {
  return splitLocale(usePathname() || '/').path
}

/** A destination's label and link in the page's language. */
export function useDestText() {
  const locale = useLocale()
  const m = SHELL[locale]
  const { compare } = useNavData()
  return useCallback(
    (d: Dest) => {
      const vs = compare.find((c) => c.slug === d.key && d.href === `/compare/${c.slug}`)
      const label = (vs && m.vs(vs.name)) || m.dests[d.key] || d.label
      return { label, href: hrefIn(locale, d.href) }
    },
    [locale, m, compare]
  )
}

function NavRow({ dest, onNavigate }: { dest: Dest; onNavigate?: () => void }) {
  const pathname = useSitePath()
  const text = useDestText()(dest)
  const { setMobileOpen } = useSidebar()
  const active = dest.match(pathname)
  return (
    <SidebarItem
      icon={dest.icon}
      label={text.label}
      active={active}
      render={
        <Link
          href={text.href}
          // Fetched on hover, not as soon as the sidebar renders: the sidebar
          // links to every feature page, and preloading them all slows first load.
          prefetch={false}
          aria-current={active ? 'page' : undefined}
          onClick={() => {
            onNavigate?.()
            setMobileOpen(false)
          }}
        />
      }
    />
  )
}

/** The product name, which switches between OpenLIT's places (as the app's org switcher). */
function ProductSwitcher() {
  const { expanded, hold } = useSidebar()
  const locale = useLocale()
  const m = SHELL[locale]
  return (
    <Menu
      label={m.switchProduct}
      className={`min-w-0 flex-1 transition-opacity ${!expanded ? 'pointer-events-none opacity-0' : ''}`}
      onOpenChange={hold}
      trigger={
        <MenuTrigger
          aria-label={m.switchProduct}
          tabIndex={expanded ? undefined : -1}
          className="outline-hidden flex h-8 w-full min-w-0 items-center gap-1.5 rounded-md bg-transparent px-2 text-start text-sm font-semibold text-shell-fg transition-colors hover:bg-shell-accent focus-visible:ring-[3px] focus-visible:ring-shell-ring"
        >
          <span className="min-w-0 flex-1 truncate">{m.website}</span>
          <ChevronsUpDownIcon className="size-4 shrink-0 text-shell-muted-fg" />
        </MenuTrigger>
      }
    >
      <MenuSection label="OpenLIT">
        <MenuLink href={localePath(locale, '/')}>
          <HomeIcon />
          {m.website}
        </MenuLink>
        <MenuLink href={localePath(locale, '/pricing')}>
          <TagIcon />
          {m.cloud}
        </MenuLink>
        <MenuLink href={DOCS_URL}>
          <FileTextIcon />
          {m.documentation}
        </MenuLink>
      </MenuSection>
    </Menu>
  )
}

function formatStars(locale: Locale, n?: number) {
  if (n == null) return null
  return numbers(locale).compact(n)
}

/** This page in another language, or that language's home page when this one is only in English. */
function languageHref(locale: Locale, path: string) {
  if (locale === 'en') return path
  const href = hrefIn(locale, path)
  return href === path ? localePath(locale, '/') : href
}

/** The footer's last row, where the app has the person's menu. */
function CommunityMenu() {
  const { hold } = useSidebar()
  const locale = useLocale()
  const m = SHELL[locale]
  const path = useSitePath()
  const { toggleTheme } = useTheme()
  const { info } = useContext(GithubContext)
  const stars = formatStars(locale, info?.stargazers_count)
  return (
    <Menu
      label={m.github}
      side="right"
      onOpenChange={hold}
      trigger={
        <SidebarItem
          icon={
            <span className="[&_svg]:size-3.5! [&_svg]:text-shell-fg! -mx-1 flex size-6 shrink-0 items-center justify-center rounded-md bg-shell-accent text-shell-fg">
              <GithubIcon />
            </span>
          }
          label={
            <span className="flex min-w-0 flex-col leading-tight">
              <span className="truncate text-shell-fg">openlit/openlit</span>
              <span className="truncate text-xs font-normal text-shell-muted-fg">
                {stars ? m.stars(stars) : 'GitHub'}
              </span>
            </span>
          }
          trailing={<ChevronsUpDownIcon />}
          render={<MenuTrigger aria-label={m.github} className="h-11" />}
        />
      }
    >
      <MenuAction onSelect={toggleTheme}>
        <MoonIcon className="dark:hidden" />
        <SunIcon className="hidden dark:block" />
        <span className="dark:hidden">{m.darkMode}</span>
        <span className="hidden dark:inline">{m.lightMode}</span>
      </MenuAction>
      <MenuSeparator />
      <MenuSection
        label={
          <span className="flex items-center gap-1.5">
            <LanguagesIcon className="size-3.5" aria-hidden />
            {m.language}
          </span>
        }
      >
        {LOCALES.map((l) => (
          <MenuLink
            key={l}
            href={languageHref(l, path)}
            lang={LANG_TAG[l]}
            hrefLang={LANG_TAG[l]}
            aria-current={l === locale ? 'page' : undefined}
          >
            {LANG_NAME[l]}
          </MenuLink>
        ))}
      </MenuSection>
      <MenuSeparator />
      <MenuLink href={siteMetadata.siteRepo}>
        <GithubIcon />
        {m.starOnGithub}
      </MenuLink>
      <MenuLink href={GET_STARTED_URL}>
        <LogInIcon />
        {m.getStarted}
      </MenuLink>
    </Menu>
  )
}

/** A row that opens a second nav. Selected while it is open, or while you're on one of its pages. */
function PanelRow({
  label,
  icon,
  open,
  here,
  onToggle,
}: {
  label: string
  icon: ReactNode
  open: boolean
  here: boolean
  onToggle: () => void
}) {
  return (
    <SidebarItem
      icon={icon}
      label={label}
      active={open || here}
      trailing={<ChevronRightIcon />}
      render={<ButtonBase aria-expanded={open} aria-haspopup="dialog" onClick={onToggle} />}
    />
  )
}

export default function SiteSidebar() {
  const { openSearch, preloadSearch } = useSiteSearch()
  const { setMobileOpen } = useSidebar()
  const pathname = useSitePath()
  const locale = useLocale()
  const m = SHELL[locale]
  const text = useDestText()
  const { compare, features, featureSections } = useNavData()
  // A second nav beside the sidebar (as Apps in openlit-platform): every
  // feature, or every tool comparison. One at a time.
  const [panel, setPanel] = useState<'features' | 'compare' | null>(null)
  const closePanel = useCallback(() => setPanel(null), [])
  return (
    <>
      <SidebarHeader>
        <Link
          href={localePath(locale, '/')}
          className="shrink-0"
          aria-label="OpenLIT"
          onClick={() => setMobileOpen(false)}
        >
          <Logo uid="ol-side" />
        </Link>
        <ProductSwitcher />
      </SidebarHeader>

      {/* Search stays in view however far the list scrolls. */}
      <SidebarItem
        icon={<SearchIcon />}
        label={m.search}
        trailing={
          <kbd className="rounded-sm border border-shell-border px-1 text-[10px] text-shell-muted-fg">
            ⌘K
          </kbd>
        }
        render={
          <ButtonBase
            className="my-0! rounded-none! px-5! h-10 border-b border-shell-border"
            onPointerEnter={preloadSearch}
            onFocus={preloadSearch}
            onTouchStart={preloadSearch}
            onClick={() => {
              setMobileOpen(false)
              openSearch()
            }}
          />
        }
      />

      <SidebarContent label={m.main}>
        <NavRow dest={HOME} />
        <PanelRow
          label={m.groups.features}
          icon={<LayoutGridIcon />}
          open={panel === 'features'}
          here={under('/features')(pathname)}
          onToggle={() => setPanel((p) => (p === 'features' ? null : 'features'))}
        />
        <NavRow dest={PRICING} />

        <SidebarGroupLabel>{m.groups.resources}</SidebarGroupLabel>
        {RESOURCES.map((d) =>
          d.key === 'compare' ? (
            <PanelRow
              key={d.key}
              label={text(d).label}
              icon={d.icon}
              open={panel === 'compare'}
              here={d.match(pathname)}
              onToggle={() => setPanel((p) => (p === 'compare' ? null : 'compare'))}
            />
          ) : (
            <NavRow key={d.key} dest={d} />
          )
        )}

        <SidebarGroupLabel>{m.groups.company}</SidebarGroupLabel>
        {COMPANY.map((d) => (
          <NavRow key={d.key} dest={d} />
        ))}
      </SidebarContent>

      {panel === 'features' ? (
        <SidebarPanel title={m.groups.features} icon={<LayoutGridIcon />} onClose={closePanel}>
          <NavRow dest={ALL_FEATURES} onNavigate={closePanel} />
          <div className="mt-2 flex flex-col">
            {features
              .filter((f) => f.section === 'main')
              .map((f) => (
                <NavRow key={f.slug} dest={featureDest(f)} onNavigate={closePanel} />
              ))}
          </div>
          {featureSections.map((sec) => (
            <div key={sec} className="mt-2 flex flex-col">
              <SidebarSubLabel>{m.sections[sec]}</SidebarSubLabel>
              {features
                .filter((f) => f.section === sec)
                .map((f) => (
                  <NavRow key={f.slug} dest={featureDest(f)} onNavigate={closePanel} />
                ))}
            </div>
          ))}
        </SidebarPanel>
      ) : null}

      {panel === 'compare' ? (
        <SidebarPanel title={m.dests.compare} icon={<GitCompareIcon />} onClose={closePanel}>
          <NavRow dest={ALL_COMPARISONS} onNavigate={closePanel} />
          <div className="mt-2 flex flex-col">
            {compare.map((c) => (
              <NavRow key={c.slug} dest={compareDest(c)} onNavigate={closePanel} />
            ))}
          </div>
        </SidebarPanel>
      ) : null}

      <SidebarFooter>
        <SidebarItem
          icon={<FileTextIcon />}
          label={m.documentation}
          trailing={<ArrowUpRightIcon />}
          render={
            <a
              href={DOCS_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={m.documentation}
            />
          }
        />
        <CommunityMenu />
      </SidebarFooter>
    </>
  )
}
