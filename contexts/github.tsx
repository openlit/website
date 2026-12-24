'use client'

import siteMetadata from '@/data/siteMetadata'
import { splitLocale } from 'lib/i18n/config'
import { usePathname } from 'next/navigation'
import { createContext, useEffect, useRef, useState } from 'react'

type GithubInformation = {
  name: string
  full_name: string
  html_url: string
  description: string
  stargazers_count: number
  watchers_count: number
  forks_count: number
  open_issues_count: number
  subscribers_count: number
}

export type GithubContributor = {
  login: string
  id: number
  avatar_url: string
  html_url: string
  contributions: number
  type: string
}

type GithubContextValue = {
  info: GithubInformation | null
  sdk_downloads: number
  contributors: GithubContributor[]
}

export const GithubContext = createContext<GithubContextValue>({
  info: null,
  sdk_downloads: 0,
  contributors: [],
})

const REPO_API = siteMetadata.siteRepo.replace(
  'https://github.com/',
  'https://api.github.com/repos/'
)

function isHumanContributor(contributor: GithubContributor) {
  if (contributor.type !== 'User') return false
  if (contributor.login.endsWith('[bot]')) return false
  if (contributor.login.toLowerCase().includes('dependabot')) return false
  return true
}

async function fetchAllContributors(): Promise<GithubContributor[]> {
  const collected: GithubContributor[] = []
  let page = 1

  while (page <= 10) {
    const response = await fetch(`${REPO_API}/contributors?per_page=100&page=${page}`)
    if (!response.ok) break
    const batch = (await response.json()) as GithubContributor[]
    if (!Array.isArray(batch) || batch.length === 0) break
    collected.push(...batch.filter(isHumanContributor))
    if (batch.length < 100) break
    page += 1
  }

  return collected
}

/** The about page, in any language (/about-us, /zh/about-us). */
const isAbout = (pathname: string | null) => splitLocale(pathname ?? '').path === '/about-us'

export const GithubProvider = ({ children }: { children: React.ReactNode }) => {
  const pathname = usePathname()
  const contributorsLoaded = useRef(false)
  const [github, setGithub] = useState<GithubContextValue>({
    info: null,
    sdk_downloads: 0,
    contributors: [],
  })

  // The star count waits until the page has loaded and the browser is idle, so
  // it never competes with the page for the network or the main thread.
  useEffect(() => {
    const load = () =>
      fetch(REPO_API)
        .then((res) => res.json())
        .then((data) => {
          setGithub((e) => ({ ...e, info: data }))
        })
        .catch(() => {})
    let idle = 0
    const start = () => {
      idle =
        typeof window.requestIdleCallback === 'function'
          ? window.requestIdleCallback(load, { timeout: 2000 })
          : window.setTimeout(load, 200)
    }
    if (document.readyState === 'complete') start()
    else window.addEventListener('load', start, { once: true })
    return () => {
      window.removeEventListener('load', start)
      if (typeof window.cancelIdleCallback === 'function') window.cancelIdleCallback(idle)
      else window.clearTimeout(idle)
    }
  }, [])

  // SDK downloads only show on the about page (components/about/live.tsx).
  const downloadsLoaded = useRef(false)
  useEffect(() => {
    if (!isAbout(pathname) || downloadsLoaded.current) return
    downloadsLoaded.current = true
    const regex = /<text[^>]*>([^<]*)<\/text>(?![\s\S]*<text)/
    Promise.all([
      fetch('https://static.pepy.tech/personalized-badge/openlit?period=total&units=NONE')
        .then((res) => res.text())
        .then((res) => (res || '').match(regex)?.[1])
        .then((res) => parseInt(res || '0', 10))
        .catch(() => 0),
      fetch('https://api.npmjs.org/downloads/point/2015-01-01:2100-01-01/openlit')
        .then((res) => res.json())
        .then((res) => res.downloads as number)
        .catch(() => 0),
    ]).then(([a, b]) => {
      setGithub((e) => ({ ...e, sdk_downloads: a + b }))
    })
  }, [pathname])

  useEffect(() => {
    if (!isAbout(pathname) || contributorsLoaded.current) return
    contributorsLoaded.current = true

    fetchAllContributors()
      .then((contributors) => {
        const sorted = [...contributors].sort((a, b) =>
          a.login.localeCompare(b.login, undefined, { sensitivity: 'base' })
        )
        setGithub((e) => ({ ...e, contributors: sorted }))
      })
      .catch(() => {
        setGithub((e) => ({ ...e, contributors: [] }))
      })
  }, [pathname])

  return <GithubContext.Provider value={github}>{children}</GithubContext.Provider>
}
