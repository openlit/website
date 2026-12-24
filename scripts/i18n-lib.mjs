/**
 * What scripts/check-i18n.mjs and scripts/i18n-synced.mjs share: reading word
 * files (data/*.ts, locales/<code>/**) from their syntax trees, and a
 * fingerprint of the English each translation was made from.
 */
import { createHash } from 'node:crypto'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import ts from 'typescript'

/** Every language but English, from its folder. */
export const LANGS = readdirSync('locales', { withFileTypes: true })
  .filter((d) => d.isDirectory() && d.name !== 'en')
  .map((d) => d.name)

/** The word files: [name in locales/<code>/, its English file]. */
export const FILES = [
  ...readdirSync('locales/en/ui').map((f) => [`ui/${f}`, join('locales/en/ui', f)]),
  ...readdirSync('locales/zh/pages').map((f) => [`pages/${f}`, join('data', f)]),
]

const unwrap = (node) => {
  while (
    node &&
    (ts.isAsExpression(node) ||
      ts.isSatisfiesExpression(node) ||
      ts.isParenthesizedExpression(node) ||
      ts.isTypeAssertionExpression?.(node))
  )
    node = node.expression
  return node
}

export const propName = (p) => (p.name ? p.name.getText().replace(/^['"]|['"]$/g, '') : '')

export function parse(file) {
  return ts.createSourceFile(file, readFileSync(file, 'utf8'), ts.ScriptTarget.Latest, true)
}

/** Top-level constants and functions: { NAME: { node, exported } }. `words` is a ui file's default export. */
export function topLevel(sf) {
  const out = {}
  for (const st of sf.statements) {
    const exported = Boolean(st.modifiers?.some((m) => m.kind === ts.SyntaxKind.ExportKeyword))
    if (ts.isVariableStatement(st)) {
      for (const d of st.declarationList.declarations)
        if (d.initializer) out[d.name.getText(sf)] = { node: unwrap(d.initializer), exported, d }
    } else if (ts.isFunctionDeclaration(st) && st.name) {
      out[st.name.text] = { node: st, exported, d: st, fn: true }
    }
  }
  return out
}

// Fields that hold no words: a change to them asks nothing of a translation.
const NO_WORDS = new Set(
  'slug|id|icon|section|related|relatedSlugs|href|url|to|logo|src|image|updated|openSourceUrl|website|docs|width|height|price|color|tone'.split(
    '|'
  )
)
const hash = (text) => createHash('sha1').update(text).digest('hex').slice(0, 8)
/** Source text without layout, so a reformat isn't a change. */
const flat = (node) =>
  node
    .getText()
    .replace(/\/\*[\s\S]*?\*\/|^\s*\/\/.*$/gm, '')
    .replace(/,(\s*[}\])])/g, '$1')
    .replace(/\s+/g, '')
const hasWords = (node) => {
  let yes = false
  const visit = (n) => {
    if (
      (ts.isStringLiteralLike(n) || ts.isTemplateHead(n) || ts.isTemplateMiddleOrTemplateTail(n)) &&
      /[A-Za-z]{2,}/.test(n.text)
    )
      yes = true
    if (!yes) ts.forEachChild(n, visit)
  }
  visit(node)
  return yes
}

/** Fingerprints of an English file's words: { 'HOME_HERO.line': '1a2b3c4d', … }, three levels deep. */
export function fingerprints(file) {
  const out = {}
  const add = (node, path, depth) => {
    node = unwrap(node)
    if (depth < 3 && ts.isObjectLiteralExpression(node) && node.properties.length) {
      for (const p of node.properties) {
        const name = propName(p)
        if (NO_WORDS.has(name)) continue
        if (ts.isPropertyAssignment(p)) add(p.initializer, `${path}.${name}`, depth + 1)
        else if (hasWords(p)) out[`${path}.${name || '...'}`] = hash(flat(p))
      }
    } else if (
      depth < 3 &&
      ts.isArrayLiteralExpression(node) &&
      node.elements.length &&
      node.elements.every((e) => ts.isObjectLiteralExpression(unwrap(e)))
    ) {
      node.elements.forEach((e, i) => {
        const key = unwrap(e).properties.find((p) => /^(slug|id)$/.test(propName(p)))
        const id =
          key?.initializer && ts.isStringLiteralLike(key.initializer) && key.initializer.text
        add(e, `${path}[${id || i}]`, depth + 1)
      })
    } else if (hasWords(node)) out[path] = hash(flat(node))
  }
  for (const [name, { node }] of Object.entries(topLevel(parse(file)))) add(node, name, 0)
  return out
}

/** The English a language was last translated from: locales/<code>/synced.json. */
export const syncedFile = (lang) => join('locales', lang, 'synced.json')
export const readSynced = (lang) =>
  existsSync(syncedFile(lang)) ? JSON.parse(readFileSync(syncedFile(lang), 'utf8')) : {}

/** What changed in English since a language was last translated: [{ file, path, how }]. */
export function changedSince(lang) {
  const synced = readSynced(lang)
  const out = []
  for (const [name, enFile] of FILES) {
    const now = fingerprints(enFile)
    const then = synced[name] ?? {}
    for (const [path, h] of Object.entries(now))
      if (then[path] !== h)
        out.push({
          file: `locales/${lang}/${name}`,
          enFile,
          path,
          how: then[path] ? 'changed' : 'new',
        })
    for (const path of Object.keys(then))
      if (!(path in now))
        out.push({ file: `locales/${lang}/${name}`, enFile, path, how: 'removed' })
  }
  return out
}
