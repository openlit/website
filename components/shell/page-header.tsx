'use client'

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { createPortal } from 'react-dom'

/**
 * The page's title bar under the top bar (h-10), as in openlit-platform:
 * the shell owns the bar, a page fills it with <PageHeader>. With no
 * PageHeader on the page the bar is hidden.
 */
type Slots = {
  icon: HTMLElement | null
  title: HTMLElement | null
  actions: HTMLElement | null
  setIcon: (el: HTMLElement | null) => void
  setTitle: (el: HTMLElement | null) => void
  setActions: (el: HTMLElement | null) => void
  shown: number
  setShown: (fn: (n: number) => number) => void
}

const PageSlots = createContext<Slots | null>(null)

export function PageSlotsProvider({ children }: { children: ReactNode }) {
  const [icon, setIcon] = useState<HTMLElement | null>(null)
  const [title, setTitle] = useState<HTMLElement | null>(null)
  const [actions, setActions] = useState<HTMLElement | null>(null)
  const [shown, setShown] = useState(0)
  const value = useMemo(
    () => ({ icon, title, actions, setIcon, setTitle, setActions, shown, setShown }),
    [icon, title, actions, shown]
  )
  return <PageSlots.Provider value={value}>{children}</PageSlots.Provider>
}

/** The bar itself, drawn by the shell. */
export function PageTitleBar() {
  const slots = useContext(PageSlots)
  if (!slots) return null
  const { shown, setIcon, setTitle, setActions } = slots
  return (
    <div
      className={
        shown > 0
          ? 'scrollbar-none flex h-10 shrink-0 items-center gap-2.5 overflow-x-auto overflow-y-hidden border-b border-shell-border px-4 *:shrink-0'
          : // Before hydration: shown when the page in <main> has a PageHeader (its
            // marker below), so the bar is there from the first paint and the page
            // doesn't drop 40px when it fills in.
            'scrollbar-none hidden h-10 shrink-0 items-center gap-2.5 overflow-x-auto overflow-y-hidden border-b border-shell-border px-4 *:shrink-0 [:has(>main_[data-page-header])>&]:flex'
      }
    >
      <span
        ref={setIcon}
        className="flex size-6 shrink-0 items-center justify-center rounded-md border border-shell-border bg-[color-mix(in_oklch,var(--shell-muted)_40%,transparent)] text-shell-fg empty:hidden [&_svg]:size-3.5"
      />
      <div ref={setTitle} className="flex h-full flex-[1_0_auto] items-center gap-3" />
      <div ref={setActions} className="flex shrink-0 items-center gap-2" />
    </div>
  )
}

/** Fills the title bar: an icon, the page's name, and actions on the right. */
export function PageHeader({
  icon,
  title,
  meta,
  actions,
}: {
  icon?: ReactNode
  title: string
  meta?: ReactNode
  actions?: ReactNode
}) {
  const slots = useContext(PageSlots)
  const setShown = slots?.setShown
  useMountCount(setShown)
  if (!slots) return null
  return (
    <>
      <span data-page-header="" hidden />
      {slots.icon && icon ? createPortal(icon, slots.icon) : null}
      {slots.title
        ? createPortal(
            <>
              <p className="text-sm font-semibold text-shell-fg">{title}</p>
              {meta}
            </>,
            slots.title
          )
        : null}
      {slots.actions && actions ? createPortal(actions, slots.actions) : null}
    </>
  )
}

function useMountCount(setShown?: (fn: (n: number) => number) => void) {
  useEffect(() => {
    if (!setShown) return
    setShown((n) => n + 1)
    return () => setShown((n) => n - 1)
  }, [setShown])
}
