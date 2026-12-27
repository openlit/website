'use client'

import dynamic from 'next/dynamic'
import type { ComponentType } from 'react'
import type { Locale } from 'lib/i18n/config'

/*
 * Each feature's hero scene, in its own chunk: a page loads only its scene.
 * A client file on purpose: dynamic() in a server one doesn't split the scenes,
 * and every feature page would load all of them.
 * Server-rendered for the first frame (no layout shift), then hydrated.
 */

export type SceneProps = { locale: Locale; label: string }

const SCENES: Record<string, ComponentType<SceneProps>> = {
  gateway: dynamic(() => import('./gateway')),
  'ai-assistant': dynamic(() => import('./ai-assistant')),
  explore: dynamic(() => import('./explore')),
  dashboards: dynamic(() => import('./dashboards')),
  topics: dynamic(() => import('./topics')),
  improvements: dynamic(() => import('./improvements')),
  alerts: dynamic(() => import('./alerts')),
  roi: dynamic(() => import('./roi')),
  evaluations: dynamic(() => import('./evaluations')),
  experiments: dynamic(() => import('./experiments')),
  datasets: dynamic(() => import('./datasets')),
  toolkit: dynamic(() => import('./toolkit')),
  'data-sources': dynamic(() => import('./data-sources')),
}

export default function FeatureScene({ slug, ...props }: SceneProps & { slug: string }) {
  const Scene = SCENES[slug]
  return Scene ? <Scene {...props} /> : null
}
