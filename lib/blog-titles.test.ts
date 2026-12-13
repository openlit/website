import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'

// The tab title is the post's seoTitle (or title) plus " | OpenLIT". Search
// results cut titles near 60 characters, so the post's part stays within 50.
const DIR = join(process.cwd(), 'data/blogs')
const field = (head: string, key: string) =>
  head
    .match(new RegExp(`^${key}:\\s*(.+)$`, 'm'))?.[1]
    .trim()
    .replace(/^(['"])(.*)\1$/, '$2')

test('every published post has a search title of at most 50 characters', () => {
  const long: string[] = []
  for (const file of readdirSync(DIR).filter((f) => f.endsWith('.mdx'))) {
    const head = readFileSync(join(DIR, file), 'utf8').split('---')[1] ?? ''
    if (field(head, 'draft') === 'true') continue
    const title = field(head, 'seoTitle') ?? field(head, 'title') ?? ''
    if (title.length > 50) long.push(`${file}: ${title.length} chars`)
  }
  assert.deepEqual(long, [], 'Add a seoTitle of 50 characters or fewer')
})
