#!/usr/bin/env node
/**
 * Two promises: every word a visitor reads can be translated, and every
 * language says what English says today. Rules: locales/README.md.
 *
 *   node scripts/check-i18n.mjs           everything; exits 1 when it finds any
 *   node scripts/check-i18n.mjs ko ja     only those languages' own files
 *
 * It reads the TypeScript syntax trees of components/, app/ and lib/i18n for
 * words written in the wrong place:
 *
 *   text      JSX text, and string or template literals rendered as JSX
 *             children ({'Save'}, {`${n} items`}, {on ? 'On' : 'Off'}).
 *   prop      Words in props people or assistive tech read: aria-label,
 *             title, alt, placeholder, data-agent-confirm, and label=,
 *             name=, caption= and the like on components (capitalised tags).
 *   field     Words in object fields that end up on screen (label:, title:,
 *             text:, note:, …) written in a component.
 *   status    Words passed to toasts, live regions and confirm prompts
 *             (toast(), announce(), confirm(), setStatus(), …).
 *   meta      English prose in page metadata and JSON-LD built by the page
 *             modules every language shares.
 *   copy      Words for several languages written inside a component.
 *
 * and compares locales/<code> with English (data/ and locales/en/ui):
 *
 *   missing   A file that isn't translated yet.
 *   parity    Keys, list lengths or exports that differ.
 *   english   A sentence left exactly as it is in English.
 *   number    English number formats ("$48k", "/mo", "14 days"): use
 *             lib/i18n/numbers.ts.
 *   stale     English changed after this language was translated
 *             (locales/<code>/synced.json).
 *
 * Blog, video and shorts are English only, so their components are skipped;
 * route handlers (robots, sitemap, llms.txt, markdown, OAuth, the API) speak
 * to machines and are skipped too.
 *
 * A line opts out with an `i18n-ignore` comment on it or on the line
 * above (brand, product and model names, code samples).
 */
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { join } from 'node:path'
import ts from 'typescript'
import { changedSince, FILES, LANGS, parse, propName, topLevel } from './i18n-lib.mjs'

const ROOTS = ['components', 'app', 'lib/i18n']
const SKIP = /(\/blog|video|shorts|\.test\.|\/route\.ts$|sitemap|robots|\.d\.ts$)/

/** Names that read the same in every language. */
const NAMES = new Set(
  (
    'OpenLIT|OpenLIT Cloud|GitHub|Slack|YouTube|Discord|LinkedIn|X|Twitter|SDK|CI|MCP|URL|ROI|API|AI|LLM|' +
    'OpenAI|Anthropic|Docs|⌘K|OpenTelemetry|OTel|OTLP|Grafana|ClickHouse|Kubernetes|Helm|Docker|Python|' +
    'TypeScript|JavaScript|Go|Java|Ctrl|Esc|Enter|Tab|Shift|Alt|Cmd|vs|Langfuse|Datadog|Helicone|Arize|' +
    'LangSmith|Braintrust|Phoenix|Opik|Laminar|AgentOps|Portkey|LiteLLM|Weave|PostHog|Gemini|Claude|' +
    'Mistral|Bedrock|Azure|Vertex|Ollama|Groq|Cohere|Llama|DeepSeek|Qwen|LangChain|LlamaIndex|CrewAI|' +
    'AutoGen|vLLM|NVIDIA|GPU|Zero-code|OK'
  ).split('|')
)

// Props people or assistive tech read, on any element.
const TEXT_PROPS = new Set([
  'aria-label',
  'aria-description',
  'aria-roledescription',
  'aria-valuetext',
  'aria-placeholder',
  'title',
  'alt',
  'placeholder',
  'data-agent-confirm',
])
// Props that carry words on components (capitalised tags) only: on a native
// element `name=` is a form field's key, not text.
const COMPONENT_TEXT_PROPS = new Set([
  'label',
  'name',
  'caption',
  'heading',
  'description',
  'text',
  'tooltip',
  'hint',
  'note',
  'confirm',
  'emptyText',
  'summary',
])
// Object fields whose values end up on screen.
const TEXT_FIELDS = new Set([
  'label',
  'title',
  'text',
  'note',
  'caption',
  'heading',
  'description',
  'desc',
  'placeholder',
  'tooltip',
  'hint',
  'message',
  'sub',
  'subtitle',
  'cta',
  'alt',
  'ariaLabel',
  'confirm',
  'body',
  'detail',
  'summary',
])
const STATUS_CALLS =
  /^(toast|announce|alert|confirm|notify|say|speak|set(Status|Message|Announcement|Live|Notice|Error|Hint|Toast|Caption|Label|Text))$/

const files = []
const walk = (p) => {
  if (statSync(p).isDirectory()) readdirSync(p).forEach((f) => walk(join(p, f)))
  else if (/\.(tsx?|mjs)$/.test(p) && !SKIP.test(p)) files.push(p)
}
ROOTS.forEach((r) => {
  try {
    walk(r)
  } catch {
    /* a root that doesn't exist yet */
  }
})

const found = []
const flag = (file, sf, node, kind, text) => {
  const { line } = sf.getLineAndCharacterOfPosition(node.getStart(sf))
  const lines = sf.text.split('\n')
  if (lines[line]?.includes('i18n-ignore') || lines[line - 1]?.includes('i18n-ignore')) return
  found.push(`${file}:${line + 1}  [${kind}] ${text.replace(/\s+/g, ' ').trim().slice(0, 80)}`)
}

/** The words of a literal, with ${...} placeholders taken out. */
function literalText(node) {
  if (ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node)) return node.text
  if (ts.isTemplateExpression(node))
    return [node.head.text, ...node.templateSpans.map((s) => s.literal.text)].join(' ')
  return null
}

/** Words a person reads, not code, a name, a number or punctuation. */
function isWords(raw, { prose = false } = {}) {
  const t = raw
    .replace(/&[a-z]+;|&#\d+;/g, ' ')
    .replace(/https?:\S+|mailto:\S+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
  if (!t || NAMES.has(t)) return false
  if (/[㐀-鿿]/.test(t)) return false
  if (!/[A-Za-z]{2,}/.test(t)) return false
  // Code: paths, ids, classes, keys, model names, file names, units.
  if (!/\s/.test(t)) {
    if (/^[a-z0-9]+([-_.:/#@][a-z0-9]+)+$/i.test(t) && !/^[A-Z][a-z]+-[a-z]+$/.test(t)) return false
    if (/^[a-z]+[A-Z]/.test(t) || /^[a-z0-9_]+$/.test(t)) return false
    if (/^[A-Z0-9_]+$/.test(t)) return false
    if (/^[/.#@$]/.test(t) || /\.(tsx?|png|svg|webp|jpe?g|json|md)$/.test(t)) return false
  }
  // Tailwind and other class lists.
  if (/^[a-z0-9:[\]()\-_/.!%#&>*~,= ]+$/.test(t) && /[-:[]/.test(t)) return false
  // Natural words: letters, maybe an apostrophe or a hyphen, maybe trailing punctuation.
  const words = t
    .split(' ')
    .map((w) => w.replace(/^[("'“‘+]+|[)"'”’.,!?:;…]+$/g, ''))
    .filter((w) => /^[A-Za-z][A-Za-z’'-]*[a-z][A-Za-z’'-]*$/.test(w) && !NAMES.has(w))
  if (!words.length) return false
  return prose ? words.length >= 2 : true
}

/** String parts of an expression that can be rendered: literals, and the branches of ?:, && and ||. */
function renderedLiterals(node, out = []) {
  if (!node) return out
  if (ts.isParenthesizedExpression(node) || ts.isAsExpression(node))
    return renderedLiterals(node.expression, out)
  if (ts.isConditionalExpression(node)) {
    renderedLiterals(node.whenTrue, out)
    renderedLiterals(node.whenFalse, out)
    return out
  }
  if (ts.isBinaryExpression(node)) {
    const op = node.operatorToken.kind
    if (
      op === ts.SyntaxKind.AmpersandAmpersandToken ||
      op === ts.SyntaxKind.BarBarToken ||
      op === ts.SyntaxKind.QuestionQuestionToken
    ) {
      renderedLiterals(node.right, out)
      if (op !== ts.SyntaxKind.AmpersandAmpersandToken) renderedLiterals(node.left, out)
    } else if (op === ts.SyntaxKind.PlusToken) {
      renderedLiterals(node.left, out)
      renderedLiterals(node.right, out)
    }
    return out
  }
  if (literalText(node) !== null) out.push(node)
  return out
}

const tagName = (el) => el.tagName.getText()
const isComponentTag = (name) => /^[A-Z]/.test(name) || name.includes('.')

/** Inside messages({...}), or under an en: / zh: key: words already in a COPY. */
function inCopy(node) {
  for (let p = node.parent; p; p = p.parent) {
    if (ts.isPropertyAssignment(p) && /^(en|zh)$/.test(p.name.getText())) return true
  }
  return false
}

/** In page metadata or JSON-LD: an argument of genPageMetadata / create*Schema, or an object with '@type'. */
function inMeta(node) {
  for (let p = node.parent; p; p = p.parent) {
    if (
      ts.isCallExpression(p) &&
      /^(genPageMetadata|create\w*(Schema|Graph))$/.test(p.expression.getText())
    )
      return true
    if (
      ts.isObjectLiteralExpression(p) &&
      p.properties.some((q) => q.name && /^['"]?@type['"]?$/.test(q.name.getText()))
    )
      return true
  }
  return false
}

/** Inside <script>, <style>, <code> or <pre>: code, not words. */
function inCode(node) {
  for (let p = node.parent; p; p = p.parent)
    if (ts.isJsxElement(p) && /^(script|style|code|pre|Script)$/.test(tagName(p.openingElement)))
      return true
  return false
}

function checkSource(file) {
  const src = readFileSync(file, 'utf8')
  const sf = ts.createSourceFile(
    file,
    src,
    ts.ScriptTarget.Latest,
    true,
    file.endsWith('x') ? ts.ScriptKind.TSX : ts.ScriptKind.TS
  )
  // A module that builds a page's metadata or JSON-LD, which zh pages share.
  const pageModule = /\b(genPageMetadata|create\w*Schema|create\w*Graph)\(/.test(src)
  const visit = (node) => {
    // text: JSX text.
    if (ts.isJsxText(node)) {
      if (isWords(node.text) && !inCode(node)) flag(file, sf, node, 'text', node.text)
    }
    // text: literals rendered as children.
    else if (
      ts.isJsxExpression(node) &&
      node.expression &&
      (ts.isJsxElement(node.parent) || ts.isJsxFragment(node.parent)) &&
      !inCode(node)
    ) {
      for (const lit of renderedLiterals(node.expression))
        if (isWords(literalText(lit))) flag(file, sf, lit, 'text', literalText(lit))
    }
    // prop: words in props.
    else if (ts.isJsxAttribute(node) && node.initializer) {
      const name = node.name.getText()
      const tag = tagName(node.parent.parent)
      if (TEXT_PROPS.has(name) || (COMPONENT_TEXT_PROPS.has(name) && isComponentTag(tag))) {
        const init = node.initializer
        const lits = ts.isStringLiteral(init) ? [init] : renderedLiterals(init.expression)
        for (const lit of lits)
          if (isWords(literalText(lit))) flag(file, sf, lit, 'prop', `${name}=${literalText(lit)}`)
      }
    }
    // field / meta: object fields with words.
    else if (ts.isPropertyAssignment(node) && !inCopy(node)) {
      const key = propName(node)
      const lits = renderedLiterals(node.initializer)
      if (inMeta(node)) {
        for (const lit of lits)
          if (isWords(literalText(lit), { prose: true }))
            flag(file, sf, lit, 'meta', `${key}: ${literalText(lit)}`)
      } else if (TEXT_FIELDS.has(key) && file.endsWith('.tsx')) {
        for (const lit of lits)
          if (isWords(literalText(lit))) flag(file, sf, lit, 'field', `${key}: ${literalText(lit)}`)
      }
      // copy: words in several languages inside a component.
    } else if (ts.isObjectLiteralExpression(node) && file.startsWith('components/')) {
      const keys = node.properties.map(propName)
      if (keys.includes('en') && keys.some((k) => LANGS.includes(k)))
        flag(file, sf, node, 'copy', 'words in a component: move them to locales/<code>/ui')
    }
    // meta: prose passed straight to the helpers a page module builds its
    // metadata and JSON-LD with (offer names, categories, descriptions).
    else if (
      pageModule &&
      ts.isCallExpression(node) &&
      !/^(cn|clsx|console\.\w+|require|import|t)$/.test(node.expression.getText())
    ) {
      for (const arg of node.arguments)
        for (const lit of renderedLiterals(arg))
          if (isWords(literalText(lit), { prose: true }) && !inCopy(lit))
            flag(file, sf, lit, 'meta', literalText(lit))
      ts.forEachChild(node, visit)
      return
    }
    // field: a sentence held in a constant or a list in a component, to be
    // rendered later ("const EMPTY = 'Nothing here yet'").
    else if (
      file.endsWith('.tsx') &&
      (ts.isStringLiteral(node) ||
        ts.isNoSubstitutionTemplateLiteral(node) ||
        ts.isTemplateExpression(node)) &&
      (ts.isVariableDeclaration(node.parent) ||
        ts.isArrayLiteralExpression(node.parent) ||
        ts.isReturnStatement(node.parent)) &&
      !inCopy(node) &&
      /^[A-Z]/.test(literalText(node).trim()) &&
      isWords(literalText(node), { prose: true })
    ) {
      flag(file, sf, node, 'field', literalText(node))
    }
    // status: toasts, live regions, confirm prompts.
    else if (ts.isCallExpression(node)) {
      const callee = node.expression.getText().split('.').pop()
      if (STATUS_CALLS.test(callee) && !inCopy(node))
        for (const arg of node.arguments)
          for (const lit of renderedLiterals(arg))
            if (isWords(literalText(lit)))
              flag(file, sf, lit, 'status', `${callee}(${literalText(lit)})`)
    }
    ts.forEachChild(node, visit)
  }
  visit(sf)
}

// Files the SEO work owns (metadata, JSON-LD, sitemaps, llms.txt): what
// they find is listed as a warning for that work, not a failure here.
const SEO_OWNED =
  /^(app\/seo\.tsx|components\/structuredData\.ts|app\/sitemap\.ts|app\/robots|app\/llms|lib\/llms\/)/

// Components no checked file imports are dead or blog-only (English by design).
const imported = new Set()
for (const f of files) {
  for (const m of readFileSync(f, 'utf8').matchAll(/(?:from|import)\s*\(?\s*['"]([^'"]+)['"]/g))
    imported.add(m[1].replace(/^(@\/|\.\.?\/)+/, '').replace(/\.(tsx?|mjs)$/, ''))
}
const unused = files.filter((f) => {
  if (!f.startsWith('components/')) return false
  const bare = f.replace(/\.(tsx?|mjs)$/, '').replace(/\/index$/, '')
  return ![...imported].some(
    (i) => bare === i || bare.endsWith(`/${i}`) || i.endsWith(bare.replace(/^components\//, ''))
  )
})

const warnings = []
for (const f of files.filter((f) => !f.endsWith('.mjs') && !unused.includes(f))) {
  const before = found.length
  checkSource(f)
  if (SEO_OWNED.test(f)) warnings.push(...found.splice(before))
}

// Languages to check: all, or those named (node scripts/check-i18n.mjs ko ja).
const named = process.argv.slice(2).filter((a) => LANGS.includes(a))
const langs = named.length ? named : LANGS
if (named.length) found.length = 0

const shapeOf = (node, sf) => {
  while (
    node &&
    (ts.isAsExpression(node) ||
      ts.isSatisfiesExpression(node) ||
      ts.isParenthesizedExpression(node) ||
      ts.isTypeAssertionExpression?.(node))
  )
    node = node.expression
  if (!node) return null
  if (ts.isObjectLiteralExpression(node)) {
    const out = {}
    for (const p of node.properties) {
      if (ts.isSpreadAssignment(p)) out['...'] = { spread: p.expression.getText(sf) }
      else if (ts.isPropertyAssignment(p)) out[propName(p)] = shapeOf(p.initializer, sf)
      else if (ts.isShorthandPropertyAssignment(p) || ts.isMethodDeclaration(p))
        out[propName(p)] = null
    }
    return { obj: out }
  }
  if (ts.isArrayLiteralExpression(node)) return { arr: node.elements.map((e) => shapeOf(e, sf)) }
  if (ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node))
    return { str: node.text, node }
  return null
}
const idOf = (e) => (e?.obj?.slug ?? e?.obj?.id)?.str
const itemOf = (e) => (e?.obj ? e : null)

/** Differences between an English value and its translation. */
const diff = (en, tr, path, out) => {
  if (!en || !tr) return
  if (en.obj && tr.obj) {
    if (en.obj['...'] || tr.obj['...']) return // spreads: tsc checks the type
    for (const k of Object.keys(en.obj)) if (!(k in tr.obj)) out.push(`${path}.${k} is missing`)
    for (const k of Object.keys(tr.obj))
      if (!(k in en.obj)) out.push(`${path}.${k} is not in English`)
    for (const k of Object.keys(en.obj))
      if (k in tr.obj) diff(en.obj[k], tr.obj[k], `${path}.${k}`, out)
  } else if (en.arr && tr.arr) {
    // Search keywords are chosen per language; their count may differ.
    if (en.arr.length !== tr.arr.length && !/keywords$/i.test(path))
      out.push(`${path} has ${en.arr.length} items in English, ${tr.arr.length} here`)
    en.arr.forEach((e, i) => diff(e, tr.arr[i], `${path}[${i}]`, out))
  } else if (en.arr && tr.obj) {
    // A record of words keyed by slug, for an English list.
    const byId = Object.fromEntries(en.arr.filter(itemOf).map((e) => [idOf(e), e.obj]))
    const ids = Object.keys(byId).filter((id) => id !== 'undefined')
    for (const id of ids) if (!(id in tr.obj)) out.push(`${path}: "${id}" has no words`)
    for (const [id, words] of Object.entries(tr.obj)) {
      if (!(id in byId)) {
        out.push(`${path}: "${id}" is not in English`)
        continue
      }
      // An entry holds some of the English entry's fields (the ones with words), never others.
      for (const [k, v] of Object.entries(words?.obj ?? {})) {
        if (!(k in byId[id])) out.push(`${path}.${id}.${k} is not an English field`)
        else if (!(path === 'BEST_GUIDES' && k === 'tools'))
          diff(byId[id][k], v, `${path}.${id}.${k}`, out)
      }
    }
  }
}

/** Sentences left exactly as they are in English. */
const leftInEnglish = (en, tr, path, out) => {
  if (!en || !tr) return
  if (en.str !== undefined && tr.str !== undefined) {
    const words = en.str.split(/\s+/).filter((w) => /^[a-z][a-z’'-]*[.,!?:;]?$/.test(w))
    if (en.str === tr.str && words.length >= 2 && !/keywords|\.(pre|code)$/i.test(path))
      out.push([path, tr])
  } else if (en.obj && tr.obj)
    for (const k of Object.keys(en.obj)) leftInEnglish(en.obj[k], tr.obj[k], `${path}.${k}`, out)
  else if (en.arr && tr.arr)
    en.arr.forEach((e, i) => leftInEnglish(e, tr.arr[i], `${path}[${i}]`, out))
  else if (en.arr && tr.obj)
    for (const e of en.arr.filter(itemOf))
      leftInEnglish(e, tr.obj[idOf(e)], `${path}.${idOf(e)}`, out)
}

// The English list each record of words belongs to.
const LISTS = {
  FEATURE_WORDS: 'FEATURES',
  COMPETITOR_WORDS: 'competitors',
  GUIDE_WORDS: 'BEST_GUIDES',
}
const shapes = (file) => {
  const sf = parse(file)
  return Object.fromEntries(
    Object.entries(topLevel(sf)).map(([name, t]) => [
      name,
      { shape: t.fn ? null : shapeOf(t.node, sf), exported: t.exported, sf, d: t.d },
    ])
  )
}

// English number formats: Chinese, Japanese and Korean count in 万 / 만, and no
// other language writes "/mo" or "14 days" (lib/i18n/numbers.ts does all this).
const EN_UNITS = /\b\d[\d.,]*\s?(?:days?|hrs?|mins?)\b|\/(?:mo|hr|day)\b/
const EN_COUNTS = /\$\d[\d.,]*\s?[kKMB]\b|\b\d[\d.,]*\s?[kKM]\b(?![-\w])/

for (const [name, enFile] of FILES) {
  const en = shapes(enFile)
  for (const lang of langs) {
    const file = join('locales', lang, name)
    if (!existsSync(file)) {
      found.push(`${file}:1  [missing] no such file; its English is ${enFile}`)
      continue
    }
    const src = readFileSync(file, 'utf8')
    if (/TODO translate/.test(src)) {
      found.push(`${file}:1  [missing] not translated yet; its English is ${enFile}`)
      continue
    }
    const tr = shapes(file)
    const at = (t, node = t.d) => t.sf.getLineAndCharacterOfPosition(node.getStart(t.sf)).line + 1
    const skip = (t, line) =>
      /i18n-ignore/.test(
        t.sf.text
          .split('\n')
          .slice(Math.max(0, line - 2), line)
          .join(' ')
      )
    for (const [key, t] of Object.entries(tr)) {
      const e = en[LISTS[key] ?? key]
      // A file's own helpers (not exported) can share a name with English ones.
      if (!e || (name.startsWith('pages/') && !t.exported)) continue
      const out = []
      diff(e.shape, t.shape, LISTS[key] ?? key, out)
      for (const o of out) found.push(`${file}:${at(t)}  [parity] ${o}`)
      const same = []
      leftInEnglish(e.shape, t.shape, key, same)
      for (const [path, s] of same) {
        const line = at(t, s.node)
        if (!skip(t, line)) found.push(`${file}:${line}  [english] ${path}: ${s.str.slice(0, 70)}`)
      }
    }
    // What the Chinese file exports, every language exports.
    if (name.startsWith('pages/')) {
      for (const [key, z] of Object.entries(shapes(join('locales/zh', name))))
        if (z.exported && !tr[key]?.exported)
          found.push(`${file}:1  [parity] ${key} is not exported`)
      for (const [key, e] of Object.entries(en))
        if (
          e.exported &&
          (e.shape?.obj || e.shape?.arr) &&
          !tr[key]?.exported &&
          !Object.values(LISTS).includes(key) &&
          !/(COLUMNS|IDS|SLUGS|SECTIONS|UPDATED|_URL)$/.test(key) | (key === 'HOME_SECTIONS') &&
          !/i18n-ignore|en-only/.test(e.d.getText(e.sf).split('\n')[0])
        )
          found.push(`${file}:1  [parity] ${key} has no translation`)
    }
    // number: English number formats inside another language's words.
    src.split('\n').forEach((line, i) => {
      if (line.includes('i18n-ignore') || /^\s*(\/\/|\*|\/\*)/.test(line)) return
      for (const q of line.matchAll(/(['`"])((?:(?!\1).)*)\1/g)) {
        const text = q[2]
        if (/https?:|gpt-|claude-|\$\{/.test(text) && !/[^\x00-\x7f]/.test(text)) continue
        const m = text.match(EN_UNITS) ?? (/^(zh|ja|ko)$/.test(lang) ? text.match(EN_COUNTS) : null)
        if (m) found.push(`${file}:${i + 1}  [number] "${m[0]}" in: ${text.trim().slice(0, 60)}`)
      }
    })
  }
}

// stale: English that changed after a language was translated.
for (const lang of langs) {
  if (found.some((f) => f.startsWith(`locales/${lang}/`) && f.includes('[missing]'))) continue
  const changed = changedSince(lang)
  for (const c of changed.slice(0, 60))
    found.push(`${c.file}:1  [stale] English ${c.how}: ${c.enFile}  ${c.path}`)
  if (changed.length > 60) found.push(`locales/${lang}  [stale] and ${changed.length - 60} more`)
}

if (unused.length)
  console.log(
    `Skipped ${unused.length} components no checked page imports (dead, or used only by the English-only blog): ${unused.join(', ')}`
  )
if (warnings.length)
  console.log(
    `\nWarnings, in files the SEO work owns (${warnings.length}):\n${warnings.join('\n')}\n`
  )
if (found.length) {
  const byKind = {}
  for (const f of found) {
    const k = f.match(/\[(\w+)\]/)[1]
    byKind[k] = (byKind[k] ?? 0) + 1
  }
  console.log(
    `Untranslatable text (${found.length}: ${Object.entries(byKind)
      .map(([k, n]) => `${k} ${n}`)
      .join(', ')}):\n${found.join('\n')}`
  )
  if (byKind.stale)
    console.log(
      '\n[stale]: translate each of those changes in that language, then record it: yarn i18n:synced <code> (locales/README.md)'
    )
  process.exit(1)
}
console.log(
  `No untranslatable text in ${files.length} files; ${langs.length} languages (${langs.join(', ')}) match English.`
)
