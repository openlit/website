import type { HTMLAttributes, ReactNode } from 'react'
import { reveal } from './reveal'
import { cn } from 'lib/utils'
import { pixelFont } from '@/components/home/pixel-font'

/*
 * Page layout: one framed column (rails down both sides), cut into blocks.
 * Each block opens with a rule across the column, and corner brackets mark
 * where the rule meets the rails: the same brackets the product draws
 * around a framed section (`.ui-block` in tailwind.css).
 *
 * Every block is a <section> named by its heading, so screen readers and
 * agents get the page as a list of named regions.
 */

/** The framed column the blocks sit in. */
export function Frame({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn('cv-px', className)}>
      <div className="mx-auto max-w-[1280px] border-x border-fp-line">{children}</div>
    </div>
  )
}

/**
 * One block of the column: a rule on top, and corner brackets at all four
 * corners. `closed` also draws the rule along the bottom, for the last block
 * of a page.
 */
export function Block({
  children,
  className,
  id,
  labelledBy,
  label,
  closed,
}: {
  children: ReactNode
  className?: string
  /** The block's anchor, for links like /#faq. */
  id?: string
  /** The id of the heading that names this block (SectionHead's id). */
  labelledBy?: string
  /** A name for a block without a visible heading. */
  label?: string
  /** Draw the rule along the bottom too (the last block of a page). */
  closed?: boolean
}) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      aria-label={labelledBy ? undefined : label}
      className={cn('ui-block', closed && 'ui-block-closed', className)}
    >
      {children}
      {/* Brackets at the bottom corners too, so every block is closed on all four. */}
      <span aria-hidden="true" className="ui-block-foot left-[-1px] border-l" />
      <span aria-hidden="true" className="ui-block-foot right-[-1px] border-r" />
    </section>
  )
}

/** A short label above a section's title, in the pixel font. */
export function Eyebrow({
  children,
  className,
  ...rest
}: { children: ReactNode; className?: string } & HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p
      {...rest}
      className={cn(
        pixelFont.className,
        'text-(--px-orange) text-[10px] uppercase leading-none tracking-normal',
        className
      )}
    >
      {children}
    </p>
  )
}

/**
 * A block's heading: the eyebrow, the title (an h2, or the page's h1), and
 * one line under it. Every section gets an eyebrow, so headings read the
 * same down the page.
 */
export function SectionHead({
  eyebrow,
  title,
  sub,
  id,
  as: Heading = 'h2',
  align = 'center',
  className,
}: {
  /** Kept short; most sections go without one. */
  eyebrow?: string
  title: ReactNode
  sub?: ReactNode
  /** The heading's id: pass the same value to Block's labelledBy. */
  id?: string
  as?: 'h1' | 'h2'
  align?: 'center' | 'start'
  className?: string
}) {
  return (
    <div className={cn('px-5', align === 'center' ? 'text-center' : 'text-start', className)}>
      {eyebrow ? (
        <Eyebrow className="mb-5" {...reveal(0)}>
          {eyebrow}
        </Eyebrow>
      ) : null}
      <Heading id={id} className="cv-h2 text-balance" {...reveal(1)}>
        {title}
      </Heading>
      {sub && (
        <p
          {...reveal(2)}
          className={cn('mt-3 max-w-xl text-[16px] text-fp-ink2', align === 'center' && 'mx-auto')}
        >
          {sub}
        </p>
      )}
    </div>
  )
}
