import type { HTMLAttributes, ReactNode } from 'react'
import { cn } from 'lib/utils'
import { pixelFont } from '@/components/home/pixel-font'

/*
 * Tiles: a grid of equal cells divided by hairlines (the grid's 1px gaps
 * show the line colour through), under a rule. The steps of "How it works",
 * values, capabilities, plans, related features. Pick the element: an <ol>
 * for steps, a <ul> for a set, a <div> when each tile is its own landmark.
 */

/** A two-digit step number, as the pixel tags show it: 1 → "01". */
export function stepNumber(i: number) {
  return String(i).padStart(2, '0')
}

export function TileGrid({
  as: Tag = 'ul',
  rule = true,
  className,
  children,
  ...rest
}: {
  as?: 'ul' | 'ol' | 'div'
  /** The rule along the top (on by default). */
  rule?: boolean
  className?: string
  children: ReactNode
} & HTMLAttributes<HTMLElement>) {
  return (
    <Tag
      {...rest}
      className={cn('grid gap-px bg-fp-line', rule && 'border-t border-fp-line', className)}
    >
      {children}
    </Tag>
  )
}

export function Tile({
  as: Tag = 'li',
  className,
  children,
  ...rest
}: {
  as?: 'li' | 'div' | 'article'
  className?: string
  children: ReactNode
} & HTMLAttributes<HTMLElement>) {
  return (
    <Tag {...rest} className={cn('bg-fp-bg px-6 py-8 sm:px-8', className)}>
      {children}
    </Tag>
  )
}

/** A tile's heading (h3), with an optional pixel tag before it: a step number or a count. */
export function TileTitle({
  mark,
  className,
  children,
  id,
}: {
  mark?: ReactNode
  className?: string
  children: ReactNode
  id?: string
}) {
  return (
    <h3
      id={id}
      className={cn(
        'text-[17px] font-medium',
        mark != null && 'flex items-baseline gap-3',
        className
      )}
    >
      {mark != null && (
        <span
          aria-hidden="true"
          className={`${pixelFont.className} text-(--px-orange) text-[9px] leading-none`}
        >
          {mark}
        </span>
      )}
      {children}
    </h3>
  )
}

/** A tile's words under its heading. */
export function TileBody({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <p className={cn('mt-1.5 text-[15px] leading-relaxed text-fp-ink2', className)}>{children}</p>
  )
}
