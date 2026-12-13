'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'

/** Shows [data-reveal] elements as they scroll into view (see reveal.ts). Mounted once in app/layout.tsx. */
export function RevealOnScroll() {
  const pathname = usePathname()
  useEffect(() => {
    const items = [...document.querySelectorAll<HTMLElement>('[data-reveal]:not([data-shown])')]
    if (!items.length || !('IntersectionObserver' in window)) return
    // What is on screen already stays put: shown before the hidden state exists.
    const fold = window.innerHeight
    for (const el of items) if (el.getBoundingClientRect().top < fold) el.dataset.shown = ''
    document.documentElement.dataset.reveal = ''

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue
          ;(e.target as HTMLElement).dataset.shown = ''
          io.unobserve(e.target)
        }
      },
      { rootMargin: '0px 0px -12% 0px' }
    )
    for (const el of items) if (!('shown' in el.dataset)) io.observe(el)
    return () => io.disconnect()
  }, [pathname])
  return null
}
