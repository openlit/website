'use client'

import {
  Menu as MenuRoot,
  MenuContent,
  MenuGroup,
  MenuGroupLabel,
  MenuItem,
  MenuSeparator as MenuSeparatorPrimitive,
  MenuTrigger,
} from '@ui-sdk/react/menu'
import Link from 'next/link'
import type { AnchorHTMLAttributes, ReactNode } from 'react'
import { useLocale } from '@/components/i18n/locale'
import { dirOf } from 'lib/i18n/config'
import { cn } from 'lib/utils'

/**
 * A small menu (trigger + popup), styled as openlit-platform's menus:
 * rounded-lg, a border, a shadow, rows of 13px text with grey corners when
 * highlighted (`menu-row` in tailwind.css). UI SDK's Menu: arrow
 * keys and typeahead move through the rows, Escape or a click outside
 * closes it, focus returns to the trigger, and an agent can open it and
 * pick a row by name. Put a MenuTrigger in `trigger` (render it as your own
 * button with `render`), and MenuLink / MenuAction rows inside.
 */
export function Menu({
  trigger,
  children,
  side = 'bottom',
  align = 'start',
  onOpenChange,
  className,
  label,
}: {
  /** A MenuTrigger, or an element that renders one. */
  trigger: ReactNode
  children: ReactNode
  side?: 'bottom' | 'top' | 'right'
  align?: 'start' | 'end'
  onOpenChange?: (open: boolean) => void
  className?: string
  /** The menu's name. */
  label: string
}) {
  const locale = useLocale()
  return (
    <MenuRoot onOpenChange={(open) => onOpenChange?.(open)}>
      <div className={cn('relative', className)}>{trigger}</div>
      <MenuContent
        aria-label={label}
        // Beside means after: to the left where the page reads right to left.
        side={side === 'right' && dirOf(locale) === 'rtl' ? 'left' : side}
        align={side === 'right' ? 'end' : align}
        sideOffset={side === 'right' ? 8 : 4}
        // Pressable even where what's around the trigger lets presses through (a game's end screen).
        className="outline-hidden pointer-events-auto z-50 m-0 min-w-56 origin-top rounded-lg border border-shell-border bg-shell-bg p-1 text-shell-fg shadow-lg"
      >
        {children}
      </MenuContent>
    </MenuRoot>
  )
}

export { MenuTrigger }

const menuItemClass =
  'menu-row flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-start text-[13px] text-shell-fg no-underline outline-hidden [&_svg]:size-4 [&_svg]:shrink-0 [&_svg]:text-shell-muted-fg'

/**
 * A row that goes somewhere: a site path (Next's Link) or another site (a new
 * tab). Give the page you're on `aria-current="page"`: it's drawn as selected.
 */
export function MenuLink({
  href,
  children,
  ...rest
}: { href: string; children: ReactNode } & Omit<
  AnchorHTMLAttributes<HTMLAnchorElement>,
  'href' | 'children' | 'className'
>) {
  const external = /^https?:/.test(href)
  return (
    <MenuItem
      className={menuItemClass}
      render={
        external ? (
          <a {...rest} href={href} target="_blank" rel="noopener noreferrer" />
        ) : (
          <Link {...rest} href={href} />
        )
      }
    >
      {children}
    </MenuItem>
  )
}

/** A row that does something here (switch the theme). */
export function MenuAction({ onSelect, children }: { onSelect: () => void; children: ReactNode }) {
  return (
    <MenuItem className={menuItemClass} onSelect={() => onSelect()}>
      {children}
    </MenuItem>
  )
}

/** A named group of rows. */
export function MenuSection({ label, children }: { label: ReactNode; children: ReactNode }) {
  return (
    <MenuGroup>
      <MenuGroupLabel className="px-2 pb-1 pt-1.5 text-xs font-medium text-shell-muted-fg">
        {label}
      </MenuGroupLabel>
      {children}
    </MenuGroup>
  )
}

export function MenuSeparator() {
  return <MenuSeparatorPrimitive className="-mx-1 my-1 h-px bg-shell-border" />
}
