import { Button as ButtonPrimitive } from '@ui-sdk/react/button'
import Link from 'next/link'
import type { ReactNode } from 'react'
import { cn } from 'lib/utils'

/*
 * A whole card that is one link (a feature, a comparison, a guide). It is
 * UI SDK's Button rendering the link, so the agent bridge lists it by its
 * text and can follow it, as it does every other link to act on. The card
 * brings its own look; this adds the keyboard's focus ring, inset so it
 * shows inside the grid's hairlines.
 */
export function CardLink({
  href,
  className,
  children,
  search,
  category,
}: {
  href: string
  className?: string
  children: ReactNode
  /** Its words, for a ListSearch over the list it sits in. */
  search?: string
  /** Its categories (space-separated), for a ListSearch's filter. */
  category?: string
}) {
  const external = /^https?:/.test(href)
  return (
    <ButtonPrimitive
      data-slot="card-link"
      data-search={search}
      data-category={category}
      render={
        external ? (
          <a href={href} target="_blank" rel="noopener noreferrer" />
        ) : (
          <Link href={href} />
        )
      }
      className={cn(
        'outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#fa7904]/60',
        className
      )}
    >
      {children}
    </ButtonPrimitive>
  )
}
