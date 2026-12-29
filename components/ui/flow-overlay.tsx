'use client'

import { useRef, type ReactNode } from 'react'
import { XIcon } from 'lucide-react'
import { Logo } from '@/components/shell/openlit-icons'
import { cn } from 'lib/utils'
import { Button } from './button'
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle } from './dialog'

/*
 * The site's one pop-up, as openlit-platform's FlowOverlay: the page stays
 * visible through it, under a bar with the logo and a close button; its title
 * on the left and its box in the middle, between dashed guides. Give `heading`
 * for the box's own title section (an icon, a title, a line under it).
 * Escape, the close button or a press outside the box leave it.
 */
export function FlowOverlay({
  open,
  onOpenChange,
  title,
  heading,
  closeLabel,
  initialFocus,
  compact,
  children,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  /** What the pop-up is, beside the box; also its name for screen readers and agents. */
  title: string
  heading?: { icon: ReactNode; title: string; description: string }
  closeLabel: string
  initialFocus?: () => HTMLElement | null
  /** Higher up with less room around the box: a search. */
  compact?: boolean
  children: ReactNode
}) {
  const box = useRef<HTMLDivElement>(null)
  return (
    <Dialog open={open} onOpenChange={(next) => onOpenChange(next)} closeOnOutsidePress={false}>
      <DialogContent
        initialFocus={initialFocus}
        onPointerDown={(event) => {
          if (!box.current?.contains(event.target as Node)) onOpenChange(false)
        }}
        className="outline-hidden bg-shell-bg/60 fixed inset-0 z-50 flex h-dvh w-full flex-col overflow-hidden text-shell-fg backdrop-blur-[2px]"
      >
        <header className="flex h-12 shrink-0 items-center justify-between pe-3 ps-4">
          <Logo uid="ol-flow" />
          {/* A box of its own, to stand out over the page's top bar. */}
          <DialogClose
            render={<Button variant="outline" size="icon" />}
            aria-label={closeLabel}
            className="bg-shell-bg"
          >
            <XIcon className="size-4" aria-hidden />
          </DialogClose>
        </header>
        <div className="flex min-h-0 flex-1 flex-col overflow-y-auto overscroll-contain pb-[env(safe-area-inset-bottom)]">
          <div
            className={cn(
              'relative grid border-y border-dashed border-shell-border',
              compact
                ? 'mt-3 lg:grid-cols-[1fr_minmax(0,46rem)_1fr]'
                : 'mt-3 sm:mt-[8vh] lg:grid-cols-[1fr_minmax(0,32rem)_1fr]'
            )}
          >
            <div
              className={cn(
                'flex flex-col px-4 pt-3 lg:items-end lg:px-12 lg:text-end',
                compact ? 'lg:pt-5' : 'lg:pt-10',
                // On a phone the box's own title says it.
                !compact && 'max-lg:sr-only'
              )}
            >
              <DialogTitle className="text-sm font-medium text-shell-fg">{title}</DialogTitle>
            </div>
            <div
              className={cn(
                'border-shell-border lg:border-x lg:border-dashed',
                compact ? 'p-3' : 'px-3 py-3 sm:px-4 lg:px-6 lg:py-8'
              )}
            >
              <div ref={box} className="rounded-xl border border-shell-border bg-shell-bg">
                {heading && (
                  <div className="flex items-start gap-3 border-b border-shell-border px-4 py-4 sm:px-6">
                    <span className="bg-shell-muted/40 flex size-9 shrink-0 items-center justify-center rounded-md border border-shell-border [&_svg]:size-4">
                      {heading.icon}
                    </span>
                    <div className="flex min-w-0 flex-col gap-0.5">
                      <h3 className="text-base font-semibold">{heading.title}</h3>
                      <DialogDescription className="wrap-anywhere text-sm text-shell-muted-fg">
                        {heading.description}
                      </DialogDescription>
                    </div>
                  </div>
                )}
                {children}
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
