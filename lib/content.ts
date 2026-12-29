/**
 * Helpers for blog posts and authors (lib/posts.ts).
 */

const isProduction = process.env.NODE_ENV === 'production'

/** A post or author without its body. */
export type CoreContent<T> = Omit<T, 'body'>

/** Newest first, by `date` (or another date field). Sorts in place. */
export function sortPosts<T extends { date: string }>(posts: T[], dateKey = 'date'): T[] {
  return posts.sort((a, b) => {
    const x = a[dateKey as keyof T]
    const y = b[dateKey as keyof T]
    return x > y ? -1 : x < y ? 1 : 0
  })
}

export function coreContent<T>(content: T): CoreContent<T> {
  const { body: _body, ...rest } = content as T & { body?: unknown }
  return rest as CoreContent<T>
}

/** Every document's core content; drafts are left out in production. */
export function allCoreContent<T>(contents: T[]): CoreContent<T>[] {
  const all = contents.map((c) => coreContent(c))
  if (!isProduction) return all
  return all.filter((c) => !('draft' in (c as object) && (c as { draft?: boolean }).draft === true))
}

/** A date as e.g. "December 13, 2026". */
export function formatDate(date: string, locale = 'en-US') {
  return new Date(date).toLocaleDateString(locale, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}
