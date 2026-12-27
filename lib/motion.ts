import { useEffect, useState, useSyncExternalStore, type RefObject } from 'react'

/** What every moving part shares: whether the visitor asked for less motion, whether it can be seen, and typed-out lines. */

const REDUCED = '(prefers-reduced-motion: reduce)'
export const prefersReducedMotion = () => window.matchMedia(REDUCED).matches
function subscribe(fn: () => void) {
  const mq = window.matchMedia(REDUCED)
  mq.addEventListener('change', fn)
  return () => mq.removeEventListener('change', fn)
}
export const useReducedMotion = () =>
  useSyncExternalStore(subscribe, prefersReducedMotion, () => false)

/** Whether the element is on screen. */
export function useOnScreen(ref: RefObject<Element | null>) {
  const [seen, setSeen] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting))
    io.observe(el)
    return () => io.disconnect()
  }, [ref])
  return seen
}

const TYPE_MS = 56
const TYPE_LETTERS = 2

/**
 * How many of a line's letters show as it types out; the timer stops once it's
 * out. Two letters at a time: the same pace as one, for half the redraws.
 * Reduced motion: the whole line at once.
 */
export function useTyped(line: string) {
  const reduce = useReducedMotion()
  const [typed, setTyped] = useState(0)
  const done = typed >= line.length
  useEffect(() => {
    if (reduce || done) return
    const id = window.setInterval(() => setTyped((n) => n + TYPE_LETTERS), TYPE_MS)
    return () => window.clearInterval(id)
  }, [line, reduce, done])
  return reduce ? line.length : Math.min(typed, line.length)
}
