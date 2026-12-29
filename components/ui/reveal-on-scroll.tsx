'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'

/** Shows [data-reveal] elements as they scroll into view (see reveal.ts). Mounted once in app/layout.tsx. */
export function RevealOnScroll() {
  const pathname = usePathname()
  useEffect(() => {
    const items = [...document.querySelectorAll<HTMLElement>('[data-reveal]:not([data-shown])')]
    if (!items.length || !('IntersectionObserver' in window)) return
    // The observer's first report covers every item, measured without forcing a
    // layout. What is on screen already stays put: shown before the hidden state
    // exists. (A block not laid out yet reports an empty box: it's off screen.)
    let first = true
    const io = new IntersectionObserver(
      (entries) => {
        const fold = window.innerHeight
        for (const e of entries) {
          const box = e.boundingClientRect
          const onScreen = first && box.height > 0 && box.top < fold
          if (!e.isIntersecting && !onScreen) continue
          ;(e.target as HTMLElement).dataset.shown = ''
          io.unobserve(e.target)
        }
        first = false
        document.documentElement.dataset.reveal = ''
      },
      { rootMargin: '0px 0px -12% 0px' }
    )
    for (const el of items) io.observe(el)
    return () => io.disconnect()
  }, [pathname])
  return null
}
