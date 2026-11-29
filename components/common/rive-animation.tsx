'use client'

import { useEffect, useRef, useState, type ComponentType, type ReactNode } from 'react'
import type { RiveAsset } from 'constants/rive'

type RivePlayerProps = { asset: RiveAsset; onReady: () => void; onError: () => void }

// Separate chunk: the Rive JS and its WASM load only when a slot needs them.
// A plain import() in an effect, not next/dynamic({ ssr: false }): on
// Cloudflare, next-on-pages rewrote that loader into a reference to a chunk
// it never emitted, and the homepage returned HTTP 500.
const loadRivePlayer = () =>
  import('./rive-player').then((mod) => mod.default as ComponentType<RivePlayerProps>)

function prefersStatic() {
  if (typeof window === 'undefined') return true
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return true
  const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection
  return Boolean(connection?.saveData)
}

/**
 * Renders `fallback` on the server and until the Rive file has loaded, so the
 * slot is never blank and crawlers see the same content. The Rive runtime is
 * fetched only when the slot nears the viewport, and never for visitors who
 * ask for reduced motion or reduced data.
 */
export function RiveAnimation({
  asset,
  fallback,
  label,
  className = '',
}: {
  asset: RiveAsset | null
  fallback: ReactNode
  label: string
  className?: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [shouldLoad, setShouldLoad] = useState(false)
  const [ready, setReady] = useState(false)
  const [failed, setFailed] = useState(false)
  const [RivePlayer, setRivePlayer] = useState<ComponentType<RivePlayerProps> | null>(null)

  useEffect(() => {
    const node = ref.current
    if (!asset || !node || prefersStatic()) return
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoad(true)
          observer.disconnect()
        }
      },
      { rootMargin: '200px' }
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [asset])

  useEffect(() => {
    if (!shouldLoad || RivePlayer) return
    let cancelled = false
    loadRivePlayer()
      .then((Player) => {
        if (!cancelled) setRivePlayer(() => Player)
      })
      .catch(() => {
        if (!cancelled) setFailed(true)
      })
    return () => {
      cancelled = true
    }
  }, [shouldLoad, RivePlayer])

  const showRive = Boolean(asset) && shouldLoad && !failed

  return (
    <div ref={ref} className={`relative ${className}`}>
      {!ready || !showRive ? fallback : null}
      {showRive && asset && RivePlayer ? (
        <div
          role="img"
          aria-label={label}
          className={ready ? 'absolute inset-0' : 'pointer-events-none absolute inset-0 opacity-0'}
        >
          <RivePlayer
            asset={asset}
            onReady={() => setReady(true)}
            onError={() => setFailed(true)}
          />
        </div>
      ) : null}
    </div>
  )
}
