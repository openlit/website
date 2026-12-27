import { Button as ButtonPrimitive } from '@ui-sdk/react/button'
import { cva, type VariantProps } from 'class-variance-authority'
import Link from 'next/link'
import type { ComponentProps, ReactElement, ReactNode } from 'react'
import { cn } from 'lib/utils'

/*
 * OpenLIT's button: UI SDK's Button (so an agent bridge lists it and can
 * press it, links included) with the product's look: a plain rounded box at
 * rest, corner brackets inside it on hover (`.cta` and `.cta-quiet` in
 * tailwind.css). Give `href` to make it a link: site paths use Next's Link,
 * anything else (https:, mailto:) a plain <a>. To render another element,
 * pass it as `render`, as UI SDK documents.
 *
 * Every variant presses in (scale 0.97 on the site's ease-out), shows a
 * focus ring for the keyboard, and is at least 44px to a finger (`hit`).
 */

const buttonVariants = cva(
  "hit relative inline-flex shrink-0 items-center justify-center gap-1.5 rounded-md border border-transparent text-sm font-medium whitespace-nowrap transition-[transform,background-color,color,border-color] duration-150 ease-(--ease-out) outline-none select-none focus-visible:ring-3 focus-visible:ring-[#fa7904]/40 active:scale-[0.97] data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        // The call to action: filled; corners on hover.
        default: 'cta',
        // Any other action: bordered; grey corners on hover.
        outline: 'cta-quiet border-shell-border',
        // No box: the same corners on hover.
        ghost: 'cta-quiet',
        link: 'bg-transparent text-(--px-orange) underline-offset-4 hover:underline',
        // A raised box on the dark pages (the footer's ways in).
        surface: 'border-fp-line2 bg-fp-surface hover:bg-fp-raised',
        // The light pages' look (404, guides, comparisons): brand fill, or a quiet outline.
        brand: 'border-0 bg-brandPrimary font-semibold text-white hover:bg-primary-700',
        // The shell's icon buttons (close, menu): muted until hovered.
        shell:
          'text-shell-muted-fg hover:bg-shell-muted hover:text-shell-fg focus-visible:ring-[3px] focus-visible:ring-shell-ring',
        brandOutline:
          'border-stone-200 text-stone-700 hover:border-brandPrimary/40 dark:border-stone-700 dark:text-stone-200',
      },
      size: {
        default: 'h-8 px-3',
        sm: 'h-7 rounded-sm px-2.5 text-[0.8rem]',
        lg: 'h-10 px-4 text-[15px]',
        xl: 'h-11 gap-2 px-4 text-[15px]',
        // Height from padding, for the light pages' buttons.
        block: 'gap-2 px-5 py-2.5',
        icon: 'size-8',
        iconSm: 'size-7',
        // The title bar's way back, as openlit-platform draws it.
        iconXs: 'size-6 rounded-sm',
      },
    },
    defaultVariants: { variant: 'default', size: 'default' },
  }
)

type ButtonProps = ComponentProps<typeof ButtonPrimitive> &
  VariantProps<typeof buttonVariants> & {
    /** Makes the button a link. */
    href?: string
    /** Opens the link in a new tab. */
    external?: boolean
    /** A brand-coloured line that goes slowly round it: the page's one main action. */
    ring?: boolean
    children?: ReactNode
  }

function linkFor(href: string, external?: boolean): ReactElement {
  if (href.startsWith('/') || href.startsWith('#')) return <Link href={href} />
  return external ? <a href={href} target="_blank" rel="noopener noreferrer" /> : <a href={href} />
}

function Button({
  className,
  variant,
  size,
  href,
  external,
  render,
  ring,
  children,
  ...props
}: ButtonProps) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, size }), className)}
      render={href ? linkFor(href, external) : render}
      {...props}
    >
      {ring ? <span aria-hidden="true" className="cta-ring" /> : null}
      {children}
    </ButtonPrimitive>
  )
}

/**
 * UI SDK's Button with no look of its own, for controls that bring theirs
 * (sidebar rows, scene buttons): still a button an agent can press.
 */
const ButtonBase = ButtonPrimitive

export { Button, ButtonBase }
