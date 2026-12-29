'use client'

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from 'react'

/**
 * The sidebar's state, as in openlit-platform's AppShell: pinned open (w-60)
 * or collapsed to icons (w-14). Collapsed, pointing at it (or tabbing into
 * it) opens it over the page until the pointer leaves, unless a menu inside
 * it is open (hold). The pin is remembered; Cmd/Ctrl+B toggles it. Below md
 * it is a drawer (mobileOpen).
 */
type SidebarState = {
  /** Shown open: pinned, peeked at, held by a menu, or the mobile drawer. */
  expanded: boolean
  pinned: boolean
  peeking: boolean
  togglePinned: () => void
  hold: (open: boolean) => void
  mobileOpen: boolean
  setMobileOpen: (open: boolean) => void
  /** Pointer and focus handlers for the <aside>. */
  asideHandlers: {
    onPointerEnter: (e: React.PointerEvent) => void
    onPointerLeave: (e: React.PointerEvent) => void
    onFocus: () => void
    onBlur: (e: React.FocusEvent<HTMLElement>) => void
  }
}

const SidebarContext = createContext<SidebarState | null>(null)

const STORAGE_KEY = 'openlit:sidebar-pinned'
const PEEK_OPEN_MS = 120
const PEEK_CLOSE_MS = 250

// Collapsed by default (hover peeks it open); a saved choice to pin wins.
// Kept in memory too, so it still works for this page when storage is blocked.
let pinnedInMemory: boolean | null = null
const pinnedListeners = new Set<() => void>()
function readPinned() {
  if (pinnedInMemory !== null) return pinnedInMemory
  try {
    return window.localStorage.getItem(STORAGE_KEY) === 'true'
  } catch {
    return false
  }
}
function writePinned(next: boolean) {
  pinnedInMemory = next
  try {
    window.localStorage.setItem(STORAGE_KEY, String(next))
  } catch {
    // Private mode: the choice lasts for this page only.
  }
  pinnedListeners.forEach((fn) => fn())
}
function subscribePinned(fn: () => void) {
  pinnedListeners.add(fn)
  return () => {
    pinnedListeners.delete(fn)
  }
}

export function SidebarLayoutProvider({ children }: { children: ReactNode }) {
  const pinned = useSyncExternalStore(subscribePinned, readPinned, () => false)
  const [peek, setPeek] = useState(false)
  const [holds, setHolds] = useState(0)
  const [mobileOpen, setMobileOpen] = useState(false)
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  const suppress = useRef(false)
  const pointerInside = useRef(false)
  const keyboardInside = useRef(false)
  const tabbing = useRef(false)

  const schedule = useCallback((open: boolean, ms: number) => {
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setPeek(open), ms)
  }, [])
  useEffect(() => () => clearTimeout(timer.current), [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      tabbing.current = e.key === 'Tab'
    }
    const onPointer = () => {
      tabbing.current = false
    }
    window.addEventListener('keydown', onKey, true)
    window.addEventListener('pointerdown', onPointer, true)
    return () => {
      window.removeEventListener('keydown', onKey, true)
      window.removeEventListener('pointerdown', onPointer, true)
    }
  }, [])

  const togglePinned = useCallback(() => {
    const was = readPinned()
    if (was) suppress.current = true
    writePinned(!was)
    clearTimeout(timer.current)
    setPeek(false)
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'b' && !e.shiftKey && !e.altKey) {
        e.preventDefault()
        togglePinned()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [togglePinned])

  const hold = useCallback((open: boolean) => setHolds((n) => Math.max(0, n + (open ? 1 : -1))), [])
  useEffect(() => {
    if (holds === 0 && !pointerInside.current && !keyboardInside.current)
      schedule(false, PEEK_CLOSE_MS)
  }, [holds, schedule])

  const asideHandlers = useMemo(
    () => ({
      onPointerEnter: (e: React.PointerEvent) => {
        if (e.pointerType === 'touch') return
        pointerInside.current = true
        if (pinned || suppress.current) return
        schedule(true, PEEK_OPEN_MS)
      },
      onPointerLeave: (e: React.PointerEvent) => {
        suppress.current = false
        pointerInside.current = false
        if (e.pointerType === 'touch' || pinned) return
        schedule(false, PEEK_CLOSE_MS)
      },
      onFocus: () => {
        if (!tabbing.current) return
        keyboardInside.current = true
        if (!pinned) schedule(true, 0)
      },
      onBlur: (e: React.FocusEvent<HTMLElement>) => {
        if (e.currentTarget.contains(e.relatedTarget as Node | null)) return
        keyboardInside.current = false
        if (!pinned && !pointerInside.current && holds === 0) schedule(false, 0)
      },
    }),
    [pinned, holds, schedule]
  )

  const expanded = pinned || peek || holds > 0 || mobileOpen
  const value = useMemo(
    () => ({
      expanded,
      pinned,
      peeking: expanded && !pinned && !mobileOpen,
      togglePinned,
      hold,
      mobileOpen,
      setMobileOpen,
      asideHandlers,
    }),
    [expanded, pinned, mobileOpen, togglePinned, hold, asideHandlers]
  )

  return <SidebarContext.Provider value={value}>{children}</SidebarContext.Provider>
}

export function useSidebar() {
  const ctx = useContext(SidebarContext)
  if (!ctx) throw new Error('useSidebar must be used within SidebarLayoutProvider')
  return ctx
}
