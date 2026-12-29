'use client'

import { createContext, useContext, type ReactNode } from 'react'
import type { FeatureIcon, FeatureSection } from '@/data/features'

/**
 * The few names the shell shows from the big page data (features, tool
 * comparisons, guides), in the page's language. The server layout reads
 * them, so the data itself never ships to the browser.
 */
export type NavFeature = { slug: string; name: string; icon: FeatureIcon; section: FeatureSection }

export type NavData = {
  compare: { slug: string; name: string }[]
  guides: { slug: string; name: string }[]
  /** Every feature, in the sidebar's order. */
  features: NavFeature[]
  /** The feature groups after the main ones, in order. */
  featureSections: Exclude<FeatureSection, 'main'>[]
}

export const EMPTY_NAV: NavData = { compare: [], guides: [], features: [], featureSections: [] }

const NavDataCtx = createContext<NavData>(EMPTY_NAV)

export function NavDataProvider({ value, children }: { value: NavData; children: ReactNode }) {
  return <NavDataCtx.Provider value={value}>{children}</NavDataCtx.Provider>
}

export const useNavData = () => useContext(NavDataCtx)
