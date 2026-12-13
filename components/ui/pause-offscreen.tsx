'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'

/**
 * Holds looping motion still where nobody can see it. Every element marked
 * `data-loop` gets `.rv-paused` (css/tailwind.css: its descendants' CSS
 * animations pause) while it is off screen or the tab is hidden, and loses
 * it the moment it scrolls back. On screen nothing changes. Mounted once in
 * app/root-html.tsx, next to RevealOnScroll.
 */
export function PauseOffscreen() {
  const pathname = usePathname()
  useEffect(() => {
    const items = [...document.querySelectorAll<HTMLElement>('[data-loop]')]
    if (!items.length || !('IntersectionObserver' in window)) return
    const seen = new Map<Element, boolean>(items.map((el) => [el, true]))
    const apply = (el: Element) =>
      el.classList.toggle('rv-paused', document.hidden || !seen.get(el))
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        seen.set(e.target, e.isIntersecting)
        apply(e.target)
      }
    })
    for (const el of items) io.observe(el)
    const onVisibility = () => items.forEach(apply)
    document.addEventListener('visibilitychange', onVisibility)
    return () => {
      io.disconnect()
      document.removeEventListener('visibilitychange', onVisibility)
      for (const el of items) el.classList.remove('rv-paused')
    }
  }, [pathname])
  return null
}
