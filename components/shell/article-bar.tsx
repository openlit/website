import type { ReactNode } from 'react'
import { ArrowLeftIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'

/*
 * An article's title bar (a blog post, a guide): the shell's bar under the
 * top bar, drawn in the article's own HTML so its byline and dates are in
 * the first byte for crawlers. It stays pinned while the article scrolls.
 * The way back is openlit-platform's: a small ghost button before the
 * section's icon and name. Words come translated.
 */
export function ArticleBar({
  back,
  icon,
  section,
  children,
}: {
  back: { href: string; label: string }
  icon: ReactNode
  /** The section the article sits in ("Blog", "Guides"). */
  section: string
  /** The byline: who, when, how long. */
  children?: ReactNode
}) {
  return (
    // Pinned 1px above the top and 1px taller, so no sliver of the page
    // shows above it at fractional zoom levels.
    <div className="scrollbar-none sticky -top-px z-20 flex h-[calc(2.5rem+1px)] shrink-0 items-center gap-2.5 overflow-x-auto overflow-y-hidden border-b border-shell-border bg-shell-bg px-4 pt-px text-[13px] text-shell-muted-fg *:shrink-0">
      <Button
        href={back.href}
        variant="ghost"
        size="iconXs"
        aria-label={back.label}
        title={back.label}
        className="-ms-1 rounded-md text-shell-muted-fg hover:text-shell-fg"
      >
        <ArrowLeftIcon className="size-3.5" aria-hidden />
      </Button>
      <span className="flex size-6 shrink-0 items-center justify-center rounded-md border border-shell-border bg-[color-mix(in_oklch,var(--shell-muted)_40%,transparent)] text-shell-fg [&_svg]:size-3.5">
        {icon}
      </span>
      <p className="text-sm font-semibold text-shell-fg">{section}</p>
      {children ? (
        <>
          <span aria-hidden className="h-4 w-px bg-shell-border" />
          {children}
        </>
      ) : null}
    </div>
  )
}

/** A dot between byline parts. */
export function BarDot() {
  return <span aria-hidden>·</span>
}
