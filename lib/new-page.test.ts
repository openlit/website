import { test } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import BEST_GUIDES from '../data/best-guides.ts'
import { FEATURES } from '../data/features.ts'
import { LOCALES } from './i18n/config.ts'

// The steps of "Adding a page" (AGENTS.md) that are done by hand and easy to forget.
const missing = (files: string[]) => files.filter((f) => !existsSync(join(process.cwd(), f)))
const images = 'public/static/images'

test('every feature has its scene, screenshots, share images and links', () => {
  const scenes = readFileSync('components/features/scenes/index.tsx', 'utf8')
  const data = readFileSync('data/features.ts', 'utf8')
  const sizes = data.slice(
    data.indexOf('const SHOT_SIZE'),
    data.indexOf('export function featureShot')
  )
  const slugs = FEATURES.map((f) => f.slug)

  for (const { slug, related } of FEATURES) {
    assert.ok(scenes.includes(`import('./${slug}')`), `${slug}: no scene in scenes/index.tsx`)
    assert.match(sizes, new RegExp(`^  '?${slug}'?: \\[`, 'm'), `${slug}: not in SHOT_SIZE`)
    assert.deepEqual(
      missing([
        ...['dark', 'light'].flatMap((theme) =>
          [960, 1600].map((w) => `${images}/features/screens/${slug}-${theme}-${w}.webp`)
        ),
        ...LOCALES.map((l) => `${images}/og/${l === 'en' ? '' : `${l}/`}features-${slug}.png`),
      ]),
      []
    )
    assert.deepEqual(
      related.filter((r) => !slugs.includes(r)),
      [],
      `${slug}: related features that don't exist`
    )
    assert.ok(
      FEATURES.some((f) => f.related.includes(slug)),
      `${slug}: no other feature links to it`
    )
  }
})

test('every guide links to guides that exist', () => {
  const slugs = BEST_GUIDES.map((g) => g.slug)
  for (const g of BEST_GUIDES) {
    assert.deepEqual(
      g.relatedSlugs.filter((s) => !slugs.includes(s)),
      [],
      g.slug
    )
  }
})
