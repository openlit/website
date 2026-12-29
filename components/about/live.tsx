'use client'

import { useContext } from 'react'
import { GithubContext } from 'contexts/github'
import siteMetadata from '@/data/siteMetadata'
import { ABOUT } from '@/data/about'
import { pageWords } from 'lib/i18n/words'
import { StatBand } from '@/components/ui/stat'
import { pixelFont } from '@/components/home/pixel-font'
import { hasPixelFont, type Locale } from 'lib/i18n/config'
import { numbers } from 'lib/i18n/numbers'

/*
 * The About page's live parts, read from GitHub in the browser: the numbers
 * band and the contributors, drawn as pixel portraits (each avatar loaded
 * tiny and scaled up with hard edges).
 */

const copy = (locale: Locale) => pageWords(locale, 'about', { ABOUT }).ABOUT

export function AboutNumbers({ locale }: { locale: Locale }) {
  const t = copy(locale).numbers
  const { info, sdk_downloads, contributors } = useContext(GithubContext)
  const n = numbers(locale)
  const show = (v: number | null | undefined) => (v ? n.compact(v) : '…')
  return (
    <StatBand
      className="mt-12 border-t border-fp-line"
      items={[
        { value: show(info?.stargazers_count), ...t.stars },
        { value: show(contributors.length), ...t.contributors },
        { value: show(sdk_downloads), ...t.downloads },
      ]}
    />
  )
}

/** A GitHub avatar at 20 pixels, for the pixel look. */
const tiny = (url: string) => `${url}${url.includes('?') ? '&' : '?'}s=20`

export function Contributors({ locale }: { locale: Locale }) {
  const t = copy(locale).contributors
  const { contributors } = useContext(GithubContext)
  const n = numbers(locale)
  const grid =
    'mx-auto grid max-w-[66rem] grid-cols-[repeat(auto-fill,minmax(2.75rem,1fr))] gap-2.5 border-t border-fp-line px-5 py-10 sm:grid-cols-[repeat(auto-fill,minmax(3.25rem,1fr))] sm:px-8'
  const frame =
    'relative block aspect-square w-full overflow-hidden border-2 border-fp-line2 bg-fp-surface shadow-[3px_3px_0_rgba(0,0,0,0.35)] transition-[border-color,transform] duration-150 ease-(--ease-out) group-hover:-translate-y-0.5 group-hover:border-[#fa7904] group-focus-visible:border-[#fa7904] group-active:scale-[0.97] motion-reduce:transition-none'
  return (
    <>
      {contributors.length > 0 && (
        <p className="px-5 pb-6 text-center text-[13px] text-fp-ink3">
          {t.count(n.int(contributors.length))}
        </p>
      )}
      {contributors.length === 0 ? (
        <ul aria-label={t.loading} className={grid}>
          {Array.from({ length: 40 }, (_, i) => (
            <li key={i}>
              <span className={`${frame} animate-pulse motion-reduce:animate-none`} />
            </li>
          ))}
        </ul>
      ) : (
        <ul className={grid}>
          {contributors.map((c) => (
            <li key={c.id}>
              <a
                href={c.html_url}
                target="_blank"
                rel="noopener noreferrer"
                title={t.tooltip(c.login, n.int(c.contributions))}
                className="group block outline-none focus-visible:ring-2 focus-visible:ring-[#fa7904]/60"
              >
                <span className={frame}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={tiny(c.avatar_url)}
                    alt={c.login}
                    width={20}
                    height={20}
                    loading="lazy"
                    decoding="async"
                    className="size-full object-cover [image-rendering:pixelated]"
                  />
                </span>
              </a>
            </li>
          ))}
          <li>
            <a
              href={`${siteMetadata.siteRepo}/blob/main/CONTRIBUTING.md`}
              target="_blank"
              rel="noopener noreferrer"
              title={t.become}
              aria-label={t.become}
              className="group block outline-none focus-visible:ring-2 focus-visible:ring-[#fa7904]/60"
            >
              <span
                className={`${frame} text-(--px-orange) flex items-center justify-center border-dashed`}
              >
                <span
                  aria-hidden="true"
                  className={
                    hasPixelFont(locale)
                      ? `${pixelFont.className} text-[10px]`
                      : 'text-[13px] font-bold'
                  }
                >
                  {t.you}
                </span>
              </span>
            </a>
          </li>
        </ul>
      )}
    </>
  )
}
