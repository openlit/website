'use client'

import dynamic from 'next/dynamic'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import type { RiveAsset } from 'constants/rive'

// Separate chunk: the Rive JS and its WASM load only when a slot needs them.
const RivePlayer = dynamic(() => import('./rive-player'), { ssr: false })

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

  const showRive = Boolean(asset) && shouldLoad && !failed

  return (
    <div ref={ref} className={`relative ${className}`}>
      {!ready || !showRive ? fallback : null}
      {showRive && asset ? (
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
