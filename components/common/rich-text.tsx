import { Fragment } from 'react'
import Link from 'next/link'
import { hrefIn } from 'lib/i18n/shell'
import type { Locale } from 'lib/i18n/config'
import { cn } from 'lib/utils'

/**
 * A run of text with links, code and bold in it, kept as data so a page's
 * words can live in data/<page>.ts in every language.
 * - `{ text, href }`: site paths go through hrefIn (Chinese pages link to
 *   Chinese pages, posts stay English); `raw` keeps the path as it is (files
 *   such as /openapi.json); `newTab` opens it in a new tab.
 */
type RichPart =
  | string
  | { text: string; href: string; raw?: boolean; newTab?: boolean }
  | { code: string }
  | { strong: string }
export type Rich = RichPart[]

/** A block of a long text page: a paragraph, a bullet list or a code sample. */
type DocBlock = { p: Rich; className?: string } | { list: Rich[] } | { pre: string }
export type DocSection = { title: string; blocks: DocBlock[] }

const LINK = 'text-(--px-orange) underline'

export function RichText({
  parts,
  locale = 'en',
  linkClassName = LINK,
}: {
  parts: Rich
  locale?: Locale
  linkClassName?: string
}) {
  return (
    <>
      {parts.map((part, i) => {
        if (typeof part === 'string') return <Fragment key={i}>{part}</Fragment>
        if ('code' in part) return <code key={i}>{part.code}</code>
        if ('strong' in part) return <strong key={i}>{part.strong}</strong>
        const tab = part.newTab ? { target: '_blank', rel: 'noopener noreferrer' } : {}
        if (part.href.startsWith('/') && !part.raw) {
          return (
            <Link key={i} href={hrefIn(locale, part.href)} className={linkClassName} {...tab}>
              {part.text}
            </Link>
          )
        }
        return (
          <a key={i} href={part.href} className={linkClassName} {...tab}>
            {part.text}
          </a>
        )
      })}
    </>
  )
}

/** Sections of a long text page (contact, sandbox, privacy, terms). */
export function DocSections({
  sections,
  locale = 'en',
  pClassName = 'mb-4',
}: {
  sections: DocSection[]
  locale?: Locale
  pClassName?: string
}) {
  return (
    <>
      {sections.map((section) => (
        <section key={section.title} className="mb-8">
          <h2 className="mb-4 text-2xl font-semibold">{section.title}</h2>
          {section.blocks.map((block, i) => {
            if ('pre' in block) {
              return (
                <pre
                  key={i}
                  className="mb-4 overflow-x-auto rounded-md bg-stone-100 p-4 text-sm dark:bg-stone-900"
                >
                  <code>{block.pre}</code>
                </pre>
              )
            }
            if ('list' in block) {
              return (
                <ul key={i} className="mb-4 list-disc ps-6">
                  {block.list.map((item, j) => (
                    <li key={j}>
                      <RichText parts={item} locale={locale} />
                    </li>
                  ))}
                </ul>
              )
            }
            return (
              <p key={i} className={cn(block.className ?? pClassName)}>
                <RichText parts={block.p} locale={locale} />
              </p>
            )
          })}
        </section>
      ))}
    </>
  )
}
