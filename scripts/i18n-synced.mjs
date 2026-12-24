#!/usr/bin/env node
/**
 * Records that a language's words match today's English. Run it after you have
 * translated a change, never to silence the check:
 *
 *   yarn i18n:synced ko        one language
 *   yarn i18n:synced ko ja     some
 *   yarn i18n:synced --all     every language
 *
 * It lists what it is about to record, so read the list: each line is an
 * English text whose translation you have just checked or written.
 */
import { writeFileSync } from 'node:fs'
import { changedSince, FILES, fingerprints, LANGS, syncedFile } from './i18n-lib.mjs'

const args = process.argv.slice(2)
const langs = args.includes('--all') ? LANGS : args
const unknown = langs.filter((l) => !LANGS.includes(l))
if (!langs.length || unknown.length) {
  console.error(`Name one or more of: ${LANGS.join(', ')}, or --all.`)
  process.exit(1)
}
const now = Object.fromEntries(FILES.map(([name, enFile]) => [name, fingerprints(enFile)]))
for (const lang of langs) {
  const changed = changedSince(lang)
  writeFileSync(syncedFile(lang), `${JSON.stringify(now, null, 2)}\n`)
  console.log(
    `${lang}: ${changed.length ? `${changed.length} texts recorded` : 'already up to date'}`
  )
  if (changed.length <= 40)
    for (const c of changed) console.log(`  ${c.how.padEnd(7)} ${c.enFile}  ${c.path}`)
}
