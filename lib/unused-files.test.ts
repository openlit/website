import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'
import { basename, join } from 'node:path'

// AGENTS.md rule 4: a file, image or package that nothing names is dead. Delete it.
const walk = (dir: string): string[] =>
  readdirSync(dir, { withFileTypes: true }).flatMap((entry) =>
    entry.isDirectory() ? walk(join(dir, entry.name)) : [join(dir, entry.name)]
  )
const CODE = ['app', 'components', 'constants', 'contexts', 'css', 'layouts', 'lib', 'scripts']
const root = readdirSync('.', { withFileTypes: true })
  .filter((f) => f.isFile() && /\.(ts|m?js|jsonc?|md)$/.test(f.name))
  .map((f) => f.name)
const text = new Map(
  [...root, ...[...CODE, 'data', 'locales', 'public', '.husky'].flatMap(walk)]
    .filter((f) => /\.(tsx?|m?js|jsonc?|css|mdx?|webmanifest)$|pre-commit$/.test(f))
    // Written by scripts, from the images the posts use.
    .filter((f) => !f.endsWith('blog-image-sizes.json'))
    .map((f) => [f, readFileSync(f, 'utf8')])
)
const namedElsewhere = (name: string, file: string) =>
  [...text].some(([f, body]) => f !== file && !f.endsWith('.test.ts') && body.includes(name))

test('every code file is imported or run by another', () => {
  const dead = [...text.keys()].filter((file) => {
    // Next.js finds the files in app/ and node the tests; the languages have yarn check:i18n.
    if (!/^(components|constants|contexts|css|layouts|lib|scripts|data)\//.test(file)) return false
    if (/\.test\.ts$|\.mdx$|^scripts\/blog-shots\/|test-register/.test(file)) return false
    const name = basename(file).replace(/\.\w+$/, '')
    return !namedElsewhere(`/${name === 'index' ? basename(join(file, '..')) : name}`, file)
  })
  assert.deepEqual(dead, [])
})

test('every public file is used by a page', () => {
  // Named by pattern (lib/new-page.test.ts checks the first two, lib/score.test.ts the scores), asked for by address, or built.
  const known =
    /images\/og\/|features\/screens\/|trusted-by\/mono\/|images\/scores\/|static\/resized\/|favicon\.ico|funding|_headers|feed\.xml/
  const dead = walk('public').filter((f) => !known.test(f) && !namedElsewhere(basename(f), f))
  assert.deepEqual(dead, [])
})

test('every package is used', () => {
  const { dependencies, devDependencies, scripts } = JSON.parse(
    readFileSync('package.json', 'utf8')
  )
  // Needed by another package, or run by its command's name (@typescript/native is `yarn typecheck`).
  const indirect = ['@ui-sdk/core', 'eslint-config-prettier']
  const run = `${JSON.stringify(scripts)} ${text.get('.husky/pre-commit')}`
  const dead = Object.keys({ ...dependencies, ...devDependencies }).filter(
    (name) =>
      !indirect.includes(name) &&
      !name.startsWith('@types/') &&
      !run.includes(name) &&
      ![...text].some(([f, body]) => f !== 'package.json' && body.includes(name))
  )
  assert.deepEqual(dead, [])
})
