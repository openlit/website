'use client'

import { cloneElement, useEffect, useRef, useState, type ReactElement, type ReactNode } from 'react'
import { cn } from 'lib/utils'
import { useSidebar } from './sidebar-layout-context'

/*
 * The sidebar's parts, as openlit-platform's AppShell draws them
 * (packages/ui/src/components/app-shell.tsx): same sizes, borders, type and
 * selection, so the site's frame reads as the app's.
 */

/** The top of the sidebar, level with the top bar (h-12). */
export function SidebarHeader({ children }: { children: ReactNode }) {
  return (
    <div className="flex h-12 shrink-0 items-center gap-2 border-b border-shell-border pe-4 ps-3.5">
      {children}
    </div>
  )
}

const FADE = '1.5rem'

/** The scrolling list: no scrollbar; an edge with more beyond it fades out. */
export function SidebarContent({ label, children }: { label: string; children: ReactNode }) {
  const ref = useRef<HTMLElement>(null)
  const [fade, setFade] = useState<[boolean, boolean]>([false, false])
  useEffect(() => {
    const nav = ref.current
    const list = nav?.firstElementChild
    if (!nav || !list) return
    const update = () => {
      const top = nav.scrollTop > 0
      const bottom = nav.scrollTop + nav.clientHeight < nav.scrollHeight - 1
      setFade((f) => (f[0] === top && f[1] === bottom ? f : [top, bottom]))
    }
    update()
    const ro = new ResizeObserver(update)
    ro.observe(nav)
    ro.observe(list)
    nav.addEventListener('scroll', update, { passive: true })
    return () => {
      ro.disconnect()
      nav.removeEventListener('scroll', update)
    }
  }, [])
  return (
    <nav
      ref={ref}
      aria-label={label}
      className="scrollbar-none min-h-0 flex-1 overflow-y-auto overflow-x-hidden overscroll-contain [&::-webkit-scrollbar]:hidden"
      style={
        fade[0] || fade[1]
          ? {
              maskImage: `linear-gradient(to bottom, transparent, #000 ${fade[0] ? FADE : '0px'}, #000 calc(100% - ${fade[1] ? FADE : '0px'}), transparent)`,
            }
          : undefined
      }
    >
      <div className="flex flex-col p-2">{children}</div>
    </nav>
  )
}

export function SidebarFooter({ children }: { children: ReactNode }) {
  return <div className="flex flex-col border-t border-shell-border p-2">{children}</div>
}

/** A group heading (e.g. FEATURES), with an optional action; a short rule when collapsed. */
export function SidebarGroupLabel({
  children,
  icon,
  action,
}: {
  children: ReactNode
  icon?: ReactNode
  action?: ReactNode
}) {
  const { expanded } = useSidebar()
  return (
    <div
      className={cn(
        'relative flex shrink-0 items-center overflow-hidden transition-[height,margin] duration-200 ease-out [&:first-child>span:first-child]:hidden',
        expanded ? 'mt-3 h-7 first:mt-0' : 'h-2 first:h-0'
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          'pointer-events-none absolute inset-x-0 top-1/2 mx-auto h-px w-5 bg-shell-border transition-opacity',
          expanded && 'opacity-0'
        )}
      />
      <div
        className={cn(
          'flex w-full items-center justify-between gap-2 px-3 text-[11px] font-semibold uppercase tracking-wider text-shell-muted-fg transition-opacity [&_svg]:size-3.5',
          !expanded && 'pointer-events-none invisible opacity-0'
        )}
        aria-hidden={!expanded || undefined}
      >
        <span className="flex min-w-0 items-center gap-1.5">
          {icon}
          <span className="truncate">{children}</span>
        </span>
        {action}
      </div>
    </div>
  )
}

/** A smaller heading inside a group (Monitor, Evaluate…); hidden when collapsed. */
export function SidebarSubLabel({ children }: { children: ReactNode }) {
  const { expanded } = useSidebar()
  return (
    <p
      aria-hidden={!expanded || undefined}
      className={cn(
        'h-6 shrink-0 truncate px-3 pt-2 text-xs font-medium leading-4 text-shell-muted-fg transition-[height,padding,opacity] duration-200 ease-out',
        !expanded && 'h-0 pt-0 opacity-0'
      )}
    >
      {children}
    </p>
  )
}

/**
 * A nav row: a grey icon and its label. `render` is the element to use (a link or a
 * button); it gets the row's class and children. The icon stays put as the
 * sidebar collapses; the label fades.
 */
export function SidebarItem({
  icon,
  label,
  active = false,
  trailing,
  render,
}: {
  icon: ReactNode
  label: ReactNode
  active?: boolean
  trailing?: ReactNode
  render: ReactElement<{ className?: string; children?: ReactNode }>
}) {
  const { expanded } = useSidebar()
  return cloneElement(render, {
    className: cn(
      'my-px flex h-9 w-full min-w-0 shrink-0 items-center justify-start gap-2.5 whitespace-nowrap rounded-xs px-3 text-start text-[13px] font-medium text-shell-fg no-underline outline-hidden transition-colors focus-visible:ring-[3px] focus-visible:ring-shell-ring [&_svg]:size-4 [&_svg]:shrink-0 [&_svg]:text-shell-muted-fg',
      // Selected: hatched, with corner brackets; hovered: the same brackets in
      // grey, as a quiet button's.
      active ? 'nav-selected' : 'cta-quiet',
      render.props.className
    ),
    children: (
      <>
        {icon}
        <span
          className={cn('min-w-0 flex-1 truncate transition-opacity', !expanded && 'opacity-0')}
        >
          {label}
        </span>
        {trailing && expanded && <span className="ms-auto flex items-center">{trailing}</span>}
      </>
    ),
  })
}
