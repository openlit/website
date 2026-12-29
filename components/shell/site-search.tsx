'use client'

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import dynamic from 'next/dynamic'
import type { SearchItem } from 'lib/search-index'

type SearchContextValue = {
  openSearch: () => void
  closeSearch: () => void
  /** Starts loading the dialog's code: call it when someone heads for a search button. */
  preloadSearch: () => void
}

const SearchContext = createContext<SearchContextValue | null>(null)

export function useSiteSearch() {
  const context = useContext(SearchContext)
  if (!context) {
    throw new Error('useSiteSearch must be used within SiteSearchProvider')
  }
  return context
}

// The dialog's code (the command menu) loads on first open, not with the page.
const loadDialog = () => import('./site-search-dialog')
const SearchDialog = dynamic(loadDialog, { ssr: false })
// Hovering or focusing a search button fetches it ahead of the click.
const preload = () => void loadDialog()

export function SiteSearchProvider({
  children,
  items = [],
}: {
  children: ReactNode
  items?: SearchItem[]
}) {
  const [open, setOpen] = useState(false)

  const openSearch = useCallback(() => setOpen(true), [])
  const closeSearch = useCallback(() => setOpen(false), [])

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setOpen((value) => !value)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const value = useMemo(
    () => ({ openSearch, closeSearch, preloadSearch: preload }),
    [openSearch, closeSearch]
  )

  return (
    <SearchContext.Provider value={value}>
      {children}
      {open ? <SearchDialog open={open} onOpenChange={setOpen} items={items} /> : null}
    </SearchContext.Provider>
  )
}
