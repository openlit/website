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
  /** Starts loading the dialog's code and what it searches: call it when someone heads for a search button. */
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

/** What it searches, or 'failed' when that didn't load. */
export type Found = SearchItem[] | 'failed'

// Fetched once, from app/search.json. A failed fetch is tried again the next time.
let items: Promise<Found> | undefined
const loadItems = () =>
  (items ??= fetch('/search.json')
    .then((response) => {
      if (!response.ok) throw new Error(`/search.json answered ${response.status}`)
      return response.json() as Promise<SearchItem[]>
    })
    .catch((error: unknown): Found => {
      console.error('Search did not load', error)
      items = undefined
      return 'failed'
    }))

// Hovering or focusing a search button fetches both ahead of the click.
const preload = () => {
  void loadDialog()
  void loadItems()
}

export function SiteSearchProvider({ children }: { children: ReactNode }) {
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
      {open ? <SearchDialog open={open} onOpenChange={setOpen} load={loadItems} /> : null}
    </SearchContext.Provider>
  )
}
