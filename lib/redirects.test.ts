import { test } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import REDIRECTS from '../data/redirects.js'
import BEST_GUIDES from '../data/best-guides.ts'
import { FEATURES } from '../data/features.ts'
import { toCanonicalHost } from './canonical-host.ts'

const PAGES = ['/pricing', '/guides', '/blogs', '/about-us', '/privacy-policy']

/** A page, feature, guide, post or public file of today's site. */
function exists(path: string) {
  if (existsSync(`public${path}`)) return true
  const page = path.replace(/\.md$/, '')
  const [, section, slug] = page.split('/')
  if (!slug) return PAGES.includes(page)
  if (section === 'features') return FEATURES.some((f) => f.slug === slug)
  if (section === 'guides') return BEST_GUIDES.some((g) => g.slug === slug)
  return section === 'blogs' && existsSync(`data/blogs/${slug}.mdx`)
}

test('every moved address leads straight to a page that exists', () => {
  for (const [from, to] of Object.entries(REDIRECTS as Record<string, string>)) {
    if (from.includes(':')) continue
    assert.ok(exists(to), `${from} → ${to}: no such page`)
    assert.ok(!exists(from), `${from} is a page, but it redirects`)
    assert.ok(!(to in REDIRECTS), `${from} → ${to} redirects again`)
  }
})

test('www moves to the bare domain, path and query kept', () => {
  const moved = toCanonicalHost(new Request('https://www.openlit.io/pricing?utm_source=x'))
  assert.equal(moved?.status, 308)
  assert.equal(moved?.headers.get('location'), 'https://openlit.io/pricing?utm_source=x')
  // A path can't send anyone to another site.
  const odd = toCanonicalHost(new Request('https://www.openlit.io//evil.com'))
  assert.equal(new URL(odd?.headers.get('location') ?? '').host, 'openlit.io')
  assert.equal(toCanonicalHost(new Request('https://openlit.io/pricing')), null)
})
