'use client'

import { useEffect, useRef, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { XIcon } from 'lucide-react'
import { useSidebar } from './sidebar-layout-context'
import { Button } from '@/components/ui/button'
import { useLocale } from '@/components/i18n/locale'
import { SHELL } from 'lib/i18n/shell'

/** Where SidebarPanel draws: a slot on the <aside> itself (site-shell.tsx), outside its scroller. */
export const SIDEBAR_PANEL_SLOT = 'sidebar-panel-slot'

/**
 * A second nav beside the sidebar, as openlit-platform's SidebarPanel (its
 * Apps): it opens from a sidebar row, holds the sidebar open while it shows,
 * and closes on Escape, a click outside or a pick. On phones it covers the
 * drawer instead, since there is no room beside it.
 */
export function SidebarPanel({
  title,
  icon,
  onClose,
  children,
}: {
  title: string
  icon?: ReactNode
  onClose: () => void
  children: ReactNode
}) {
  const { hold } = useSidebar()
  const closeLabel = SHELL[useLocale()].closeNamed(title)
  const panel = useRef<HTMLDivElement>(null)

  useEffect(() => {
    hold(true)
    // Focus moves in, and back to the row that opened it on close.
    const opener = document.activeElement as HTMLElement | null
    panel.current?.querySelector<HTMLElement>('nav a')?.focus({ preventScroll: true })
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => {
      hold(false)
      window.removeEventListener('keydown', onKey)
      opener?.focus({ preventScroll: true })
    }
  }, [hold, onClose])

  const slot = typeof document === 'undefined' ? null : document.getElementById(SIDEBAR_PANEL_SLOT)
  if (!slot) return null
  return createPortal(
    <>
      <button
        type="button"
        aria-label={closeLabel}
        tabIndex={-1}
        className="bg-(--shell-scrim) absolute inset-y-0 start-full w-screen max-md:hidden"
        onClick={onClose}
      />
      <div
        ref={panel}
        role="dialog"
        aria-label={title}
        className="absolute inset-y-0 start-full z-10 flex w-72 flex-col border-e border-shell-border bg-shell-bg shadow-xl max-md:start-0 max-md:w-full max-md:border-e-0"
      >
        <div className="flex h-12 shrink-0 items-center justify-between gap-2 border-b border-shell-border pe-3 ps-5">
          <span className="flex items-center gap-2 text-[13px] font-semibold [&_svg]:size-4">
            {icon}
            {title}
          </span>
          <Button variant="shell" size="iconSm" onClick={onClose} aria-label={closeLabel}>
            <XIcon className="size-4" />
          </Button>
        </div>
        <nav aria-label={title} className="flex min-h-0 flex-1 flex-col overflow-y-auto px-2 py-2">
          {children}
        </nav>
      </div>
    </>,
    slot
  )
}
