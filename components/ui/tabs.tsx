'use client'

import {
  Tabs as TabsPrimitive,
  TabsIndicator,
  TabsList as TabsListPrimitive,
  TabsPanel as TabsPanelPrimitive,
  TabsTab as TabsTabPrimitive,
} from '@ui-sdk/react/tabs'
import type { ComponentProps } from 'react'
import { cn } from 'lib/utils'

/*
 * Tabs: UI SDK's Tabs (arrow keys, Home and End, roving focus, ARIA, and an
 * agent can pick a tab by its name), unstyled but for the site's tab
 * basics: a focus ring for the keyboard, a press on the site's ease-out.
 * Give the list an accessible name. Pass `keepMounted` to a panel that must
 * stay in the server HTML while it's hidden.
 */

function Tabs({ className, ...props }: ComponentProps<typeof TabsPrimitive>) {
  return <TabsPrimitive data-slot="tabs" className={className} {...props} />
}

function TabsList({ className, ...props }: ComponentProps<typeof TabsListPrimitive>) {
  return <TabsListPrimitive data-slot="tabs-list" className={className} {...props} />
}

function TabsTab({ className, ...props }: ComponentProps<typeof TabsTabPrimitive>) {
  return (
    <TabsTabPrimitive
      data-slot="tabs-tab"
      className={cn(
        'ease-(--ease-out) outline-none transition-[color,transform] duration-200 focus-visible:ring-2 focus-visible:ring-[#fa7904] active:scale-[0.97] motion-reduce:transition-none',
        typeof className === 'string' ? className : undefined
      )}
      {...props}
    />
  )
}

function TabsPanel({ className, ...props }: ComponentProps<typeof TabsPanelPrimitive>) {
  return <TabsPanelPrimitive data-slot="tabs-panel" className={className} {...props} />
}

export { Tabs, TabsIndicator, TabsList, TabsPanel, TabsTab }
