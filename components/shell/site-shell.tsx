'use client'

import type { ReactNode } from 'react'
import { ChevronsLeftIcon, ChevronsRightIcon } from 'lucide-react'
import { cn } from 'lib/utils'
import { ButtonBase } from '@/components/ui/button'
import { SidebarLayoutProvider, useSidebar } from './sidebar-layout-context'
import SiteSidebar from './site-sidebar'
import { SIDEBAR_PANEL_SLOT } from './sidebar-panel'
import TopBar from './top-bar'
import { PageSlotsProvider, PageTitleBar } from './page-header'
import { SiteSearchProvider } from './site-search'
import { WaitlistProvider } from './waitlist'
import { NavigationLoaderProvider } from './navigation-loader'
import type { SearchItem } from 'lib/search-index'
import type { Locale } from 'lib/i18n/config'
import { SHELL } from 'lib/i18n/shell'
import { LocaleProvider, useLocale } from '@/components/i18n/locale'
import { EMPTY_NAV, NavDataProvider, type NavData } from './nav-data'

/**
 * The site's frame, drawn as openlit-platform's AppShell: a sidebar pinned
 * open (w-60) or collapsed to icons (w-14) that peeks open on hover, a top
 * bar (h-12) and the page's title bar (h-10) above the scrolling page.
 * Below md the sidebar is a drawer.
 */
function Frame({ children }: { children: ReactNode }) {
  const { expanded, pinned, peeking, togglePinned, mobileOpen, setMobileOpen, asideHandlers } =
    useSidebar()
  const m = SHELL[useLocale()]

  return (
    <div className="flex h-dvh overflow-hidden bg-shell-bg font-sans text-shell-fg">
      {/* Holds the pinned width; a peeked sidebar opens over the page. */}
      <div
        aria-hidden="true"
        className={cn(
          'hidden shrink-0 transition-[width] duration-200 md:block',
          pinned ? 'w-60' : 'w-14'
        )}
      />
      {mobileOpen ? (
        <button
          type="button"
          aria-label={m.closeMenu}
          tabIndex={-1}
          className="bg-(--shell-scrim) fixed inset-0 z-40 md:hidden"
          onClick={() => setMobileOpen(false)}
        />
      ) : null}
      <aside
        data-state={expanded ? 'expanded' : 'collapsed'}
        {...asideHandlers}
        className={cn(
          'inset-s-0 fixed inset-y-0 z-40 flex flex-col border-e border-shell-border bg-shell-bg pb-[env(safe-area-inset-bottom,0px)] transition-[width,box-shadow,transform] duration-200 ease-out',
          expanded ? 'w-60' : 'w-14',
          peeking && 'shadow-[4px_0_24px_-4px_var(--shell-scrim)]',
          mobileOpen
            ? 'max-md:translate-x-0'
            : 'max-md:-translate-x-full rtl:max-md:translate-x-full'
        )}
      >
        <ButtonBase
          onClick={togglePinned}
          aria-label={pinned ? m.collapseSidebar : m.pinSidebar}
          aria-expanded={pinned}
          className="-inset-e-3 outline-hidden absolute top-3 z-50 hidden size-6 items-center justify-center rounded-full border border-shell-border bg-shell-bg text-shell-muted-fg hover:text-shell-fg focus-visible:ring-[3px] focus-visible:ring-shell-ring md:flex"
        >
          {pinned ? (
            <ChevronsLeftIcon className="size-3.5" />
          ) : (
            <ChevronsRightIcon className="size-3.5" />
          )}
        </ButtonBase>
        <div className="flex min-h-0 flex-1 flex-col overflow-x-hidden">
          <SiteSidebar />
        </div>
        {/* A second nav (Features) opens here, beside the sidebar: sidebar-panel.tsx. */}
        <div id={SIDEBAR_PANEL_SLOT} className="contents" />
      </aside>
      <div className="flex min-w-0 flex-1 flex-col">
        <TopBar />
        <PageTitleBar />
        <main id="main" className="relative min-h-0 flex-1 overflow-y-auto overflow-x-hidden">
          {children}
        </main>
      </div>
    </div>
  )
}

export default function SiteShell({
  children,
  searchItems = [],
  nav = EMPTY_NAV,
  locale = 'en',
}: {
  children: ReactNode
  /** Everything search finds, built on the server. */
  searchItems?: SearchItem[]
  nav?: NavData
  locale?: Locale
}) {
  return (
    <LocaleProvider locale={locale}>
      <NavDataProvider value={nav}>
        <SidebarLayoutProvider>
          <PageSlotsProvider>
            <NavigationLoaderProvider>
              <SiteSearchProvider items={searchItems}>
                <WaitlistProvider>
                  <Frame>{children}</Frame>
                </WaitlistProvider>
              </SiteSearchProvider>
            </NavigationLoaderProvider>
          </PageSlotsProvider>
        </SidebarLayoutProvider>
      </NavDataProvider>
    </LocaleProvider>
  )
}
