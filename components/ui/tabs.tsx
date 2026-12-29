'use client'

import {
  Tabs as TabsPrimitive,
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
 * stay in the server HTML while it's hidden, or `keepSpace` for one that
 * must hold its height too.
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

type TabsPanelProps = ComponentProps<typeof TabsPanelPrimitive> & {
  /**
   * While closed, stay mounted and hold its space: invisible and inert rather
   * than `hidden`. For panels stacked in one grid cell, so the box is as tall
   * as the longest and holds still from tab to tab.
   */
  keepSpace?: boolean
}

function TabsPanel({ className, keepSpace, ...props }: TabsPanelProps) {
  return (
    <TabsPanelPrimitive
      data-slot="tabs-panel"
      className={className}
      {...(keepSpace && {
        keepMounted: true,
        render: ({ hidden, className: classes, ...panel }: ComponentProps<'div'>) => (
          <div {...panel} inert={!!hidden} className={cn(classes, hidden && 'invisible')} />
        ),
      })}
      {...props}
    />
  )
}

export { Tabs, TabsList, TabsPanel, TabsTab }
