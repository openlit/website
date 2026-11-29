'use client'

import { useEffect, useLayoutEffect, useRef, type CSSProperties, type ReactNode } from 'react'

// useLayoutEffect warns during server rendering; it only matters in the browser.
const useIsomorphicLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect

const FADE_OUT_MS = 450

/**
 * Plays the `.a-*` motion classes inside it on a loop while it is on screen:
 * build in, hold, fade out, repeat. Off screen, the loop and every CSS
 * animation inside it pause.
 *
 * The server HTML has no data-anim attribute, so without JavaScript (and for
 * crawlers) everything renders in its finished state. In the browser, content
 * still below the fold is set to "armed" (hidden start frames) before first
 * paint and starts playing as it enters the viewport. Visitors who prefer
 * reduced motion get no loop and no animation: they see the finished state.
 */
export default function AnimateInView({
  children,
  className,
  delayMs = 0,
  loopMs = 6500,
}: {
  children: ReactNode
  className?: string
  /** Added to every child's own delay, to stagger cards in a row. */
  delayMs?: number
  /** Time from the start of one build to the start of its fade out. */
  loopMs?: number
}) {
  const ref = useRef<HTMLDivElement>(null)

  useIsomorphicLayoutEffect(() => {
    const node = ref.current
    if (!node || typeof IntersectionObserver === 'undefined') return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let timer: number | undefined
    let frame: number | undefined
    let running = false

    const clear = () => {
      window.clearTimeout(timer)
      if (frame !== undefined) window.cancelAnimationFrame(frame)
    }

    // "armed" resets every element to its start frame; switching to "play" on
    // a later frame restarts the CSS animations from the beginning.
    const play = () => {
      delete node.dataset.paused
      node.dataset.anim = 'armed'
      frame = window.requestAnimationFrame(() => {
        frame = window.requestAnimationFrame(() => {
          node.dataset.anim = 'play'
          timer = window.setTimeout(fadeOut, delayMs + loopMs)
        })
      })
    }

    const fadeOut = () => {
      node.dataset.anim = 'out'
      timer = window.setTimeout(play, FADE_OUT_MS)
    }

    const rect = node.getBoundingClientRect()
    const onScreen = rect.top < window.innerHeight && rect.bottom > 0
    node.dataset.anim = onScreen ? 'play' : 'armed'
    if (onScreen) {
      running = true
      timer = window.setTimeout(fadeOut, delayMs + loopMs)
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.some((entry) => entry.isIntersecting)
        if (visible && !running) {
          running = true
          clear()
          play()
        } else if (!visible && running) {
          running = false
          clear()
          // Freeze the CSS loops (pulse, step highlight) while off screen.
          node.dataset.paused = ''
        }
      },
      { rootMargin: '0px 0px -15% 0px' }
    )
    observer.observe(node)

    return () => {
      clear()
      observer.disconnect()
    }
  }, [delayMs, loopMs])

  return (
    <div ref={ref} className={className} style={{ '--anim-base': `${delayMs}ms` } as CSSProperties}>
      {children}
    </div>
  )
}
