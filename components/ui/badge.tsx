import type { HTMLAttributes } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from 'lib/utils'

/*
 * A small mono tag beside or among other things: an item in a list of
 * names (a feature's library), or a count (the footer's GitHub stars).
 * Not interactive. Hairline border, mono type, the page's quiet ink.
 */
const badgeVariants = cva('border border-fp-line2 font-mono text-[12px] text-fp-ink2', {
  variants: {
    variant: {
      // One of a set, on the raised surface.
      chip: 'bg-fp-surface px-2 py-1 leading-tight',
      // A number that changes: fixed digits, at least a few characters wide.
      count: 'inline-block min-w-[3.5ch] rounded-sm px-1.5 py-0.5 text-center tabular-nums',
    },
  },
  defaultVariants: { variant: 'chip' },
})

type BadgeProps = HTMLAttributes<HTMLElement> &
  VariantProps<typeof badgeVariants> & {
    /** An <li> inside a list of tags; a <span> otherwise. */
    as?: 'span' | 'li'
  }

function Badge({ as: Tag = 'span', className, variant, ...props }: BadgeProps) {
  return <Tag className={cn(badgeVariants({ variant }), className)} {...props} />
}

export { Badge, badgeVariants }
