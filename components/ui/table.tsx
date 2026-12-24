import type { HTMLAttributes, ReactNode } from 'react'
import { cn } from 'lib/utils'

/*
 * A table that scrolls sideways on a narrow screen instead of squeezing.
 * The scroll box is a named region a keyboard can reach (Tab, then the
 * arrow keys), and the caption names the table for screen readers and
 * agents (visually hidden unless you show it). Native table markup: header
 * cells with scope, so every cell reads with its row and column.
 *
 * `boxed` is the light pages' look (guides, comparisons): a rounded box,
 * a tinted header row, hairlines between rows. Use TableHeadRow and
 * TableBody for its parts, and `cell` for each cell's padding.
 */

export function Table({
  caption,
  boxed,
  className,
  tableClassName,
  children,
  ...rest
}: {
  /** Names the table (and its scroll box). */
  caption: string
  boxed?: boolean
  /** The scroll box. */
  className?: string
  tableClassName?: string
  children: ReactNode
} & Omit<HTMLAttributes<HTMLDivElement>, 'children'>) {
  return (
    <div
      {...rest}
      role="region"
      aria-label={caption}
      tabIndex={0}
      className={cn(
        'overflow-x-auto outline-none focus-visible:ring-2 focus-visible:ring-[#fa7904]/60',
        boxed && 'rounded-xl border border-stone-200 dark:border-stone-800',
        className
      )}
    >
      <table className={cn('w-full', boxed && 'text-start text-sm', tableClassName)}>
        <caption className="sr-only">{caption}</caption>
        {children}
      </table>
    </div>
  )
}

/** The boxed table's header row: one column header per label. */
export function TableHeadRow({ columns }: { columns: ReactNode[] }) {
  return (
    <thead className="bg-stone-100 text-stone-700 dark:bg-stone-900 dark:text-stone-200">
      <tr>
        {columns.map((c, i) => (
          <th key={i} scope="col" className="px-4 py-3 font-semibold">
            {c}
          </th>
        ))}
      </tr>
    </thead>
  )
}

/** The boxed table's body: hairlines between rows. */
export function TableBody({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <tbody
      className={cn(
        'divide-y divide-stone-200 text-stone-600 dark:divide-stone-800 dark:text-stone-300',
        className
      )}
    >
      {children}
    </tbody>
  )
}

/** A boxed table cell's padding. */
export const cell = 'px-4 py-3'
