'use client'
import { get, set } from 'tiny-cookie'
import { useCallback, useEffect, useSyncExternalStore } from 'react'

type THEME = 'dark' | 'light'

/** The phone's browser bar takes this colour: keep it on the top bar's. */
const BAR: Record<THEME, string> = { dark: '#0a0a0a', light: '#fafaf9' }
function paintBar(theme: THEME) {
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', BAR[theme])
}

// The theme lives on <html> (a class) and in a cookie; read it from there.
function subscribe(onChange: () => void) {
  const o = new MutationObserver(onChange)
  o.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })
  return () => o.disconnect()
}
const readTheme = (): THEME =>
  (get('theme') as unknown as THEME) ||
  (document.documentElement.classList.contains('dark') ? 'dark' : 'light')

export function useTheme() {
  // Server and first paint say dark (the default); then the page's own value.
  const theme = useSyncExternalStore(subscribe, readTheme, () => 'dark' as THEME)

  useEffect(() => paintBar(theme), [theme])

  const toggleTheme = useCallback(() => {
    const value: THEME = theme === 'dark' ? 'light' : 'dark'
    set('theme', value)
    document.documentElement.classList.remove(theme)
    document.documentElement.classList.add(value)
  }, [theme])

  return { toggleTheme, theme }
}
