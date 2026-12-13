#!/usr/bin/env node
/**
 * Finds words a visitor reads that aren't translatable. Every visible
 * string comes from the page's words (data/<page>.ts and its .zh twin), a
 * `COPY = messages({ en, zh })` object, or lib/i18n (shell.ts, ui.ts).
 *
 *   node scripts/check-i18n.mjs        exits 1 when it finds any
 *
 * It reads the TypeScript syntax tree of components/, app/, lib/i18n and
 * data/, and flags:
 *
 *   text      JSX text, and string or template literals rendered as JSX
 *             children ({'Save'}, {`${n} items`}, {on ? 'On' : 'Off'}).
 *   prop      Words in props people or assistive tech read: aria-label,
 *             title, alt, placeholder, data-agent-confirm, and label=,
 *             name=, caption= and the like on components (capitalised tags).
 *   field     Words in object fields that end up on screen (label:, title:,
 *             text:, note:, …) written in a component instead of a COPY.
 *   status    Words passed to toasts, live regions and confirm prompts
 *             (toast(), announce(), confirm(), setStatus(), …).
 *   meta      English prose in page metadata and JSON-LD built by the page
 *             modules zh pages share (genPageMetadata(), create*Schema(),
 *             objects with '@type'): those words come from data/*.zh.ts.
 *   copy      An { en, zh } words object that isn't messages({ en, zh })
 *             (so its keys go unchecked), or one with no zh half.
 *   parity    data/<x>.ts and data/<x>.zh.ts exports whose keys differ.
 *   number    English number formats in Chinese words ("$48k", "22M",
 *             "412ms", "/mo", "14 days"): use lib/i18n/numbers.ts.
 *
 * Blog, video and shorts are English only (no /zh routes render them), so
 * their components are skipped; route handlers (robots, sitemap, llms.txt,
 * markdown, OAuth, the API) speak to machines and are skipped too.
 *
 * A line opts out with an `i18n-ignore` comment on it or on the line
 * above (brand, product and model names, code samples).
 */
import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join } from 'node:path'
import ts from 'typescript'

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
    if (ts.isCallExpression(p) && /(^|\.)messages$/.test(p.expression.getText())) return true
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

const propName = (p) => (p.name ? p.name.getText().replace(/^['"]|['"]$/g, '') : '')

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
      // copy: { en, zh } words objects.
    } else if (ts.isObjectLiteralExpression(node)) {
      const keys = node.properties.map(propName)
      if (keys.includes('en')) {
        const call = ts.isCallExpression(node.parent) ? node.parent.expression.getText() : ''
        const enProp = node.properties.find((p) => propName(p) === 'en')
        // Inline words (not a map of imported data objects).
        const inline =
          enProp &&
          ts.isPropertyAssignment(enProp) &&
          ts.isObjectLiteralExpression(enProp.initializer) &&
          /(['"`])[^'"`\n]*[A-Za-z]{2,}[^'"`\n]*\1/.test(enProp.initializer.getText())
        if (!keys.includes('zh')) flag(file, sf, node, 'copy', 'words object with no zh half')
        else if (inline && !/(^|\.)messages$/.test(call))
          flag(
            file,
            sf,
            node,
            'copy',
            'inline { en, zh } words: wrap in messages() so the keys are checked'
          )
      }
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

// parity: data/<x>.ts and data/<x>.zh.ts.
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
    return { str: node.text }
  return null
}
const exportsOf = (file) => {
  const sf = ts.createSourceFile(file, readFileSync(file, 'utf8'), ts.ScriptTarget.Latest, true)
  const out = {}
  for (const st of sf.statements) {
    if (
      !ts.isVariableStatement(st) ||
      !st.modifiers?.some((m) => m.kind === ts.SyntaxKind.ExportKeyword)
    )
      continue
    for (const d of st.declarationList.declarations)
      out[d.name.getText(sf)] = { shape: shapeOf(d.initializer, sf), sf, d }
  }
  return out
}
const diff = (en, zh, path, out) => {
  if (!en || !zh) return
  if (en.obj && zh.obj) {
    if (en.obj['...'] || zh.obj['...']) return // spreads: tsc checks the type
    for (const k of Object.keys(en.obj)) if (!(k in zh.obj)) out.push(`${path}.${k} missing in zh`)
    for (const k of Object.keys(zh.obj)) if (!(k in en.obj)) out.push(`${path}.${k} only in zh`)
    for (const k of Object.keys(en.obj))
      if (k in zh.obj) diff(en.obj[k], zh.obj[k], `${path}.${k}`, out)
  } else if (en.arr && zh.arr) {
    // Search keywords are chosen per language; their count may differ.
    if (en.arr.length !== zh.arr.length && !/keywords$/i.test(path))
      out.push(`${path} has ${en.arr.length} items in en, ${zh.arr.length} in zh`)
    en.arr.forEach((e, i) => diff(e, zh.arr[i], `${path}[${i}]`, out))
  } else if ((en.obj && zh.arr) || (en.arr && zh.obj)) {
    // A zh record keyed by slug or id for an en list.
    const list = en.arr ? en : zh
    const rec = en.arr ? zh : en
    const ids = list.arr.map((e) => (e?.obj?.slug ?? e?.obj?.id)?.str).filter(Boolean)
    if (!ids.length) {
      out.push(`${path} is a list in one language and a record in the other`)
      return
    }
    const byId = Object.fromEntries(list.arr.map((e) => [(e?.obj?.slug ?? e?.obj?.id)?.str, e]))
    for (const id of ids)
      if (!(id in rec.obj)) out.push(`${path}: "${id}" has no ${rec === zh ? 'zh' : 'en'} words`)
    for (const id of Object.keys(rec.obj))
      if (!(id in byId)) out.push(`${path}: "${id}" is only in ${rec === zh ? 'zh' : 'en'}`)
    // A zh entry holds some of the en entry's fields (the ones with words), never others.
    for (const id of Object.keys(rec.obj)) {
      const r = rec.obj[id]?.obj
      const l = byId[id]?.obj
      if (r && l && !r['...'] && !l['...'])
        for (const k of Object.keys(r))
          if (!(k in l)) out.push(`${path}.${id}.${k} is not an en field`)
    }
  }
}
for (const f of readdirSync('data').filter((f) => f.endsWith('.zh.ts'))) {
  const enFile = join('data', f.replace('.zh.ts', '.ts'))
  const zhFile = join('data', f)
  let en
  try {
    en = exportsOf(enFile)
  } catch {
    continue
  }
  const zh = exportsOf(zhFile)
  for (const [name, z] of Object.entries(zh)) {
    const enName = name.replace(/_ZH$/, '')
    const e = en[enName]
    if (!e) continue
    const out = []
    diff(e.shape, z.shape, enName, out)
    for (const o of out) {
      const { line } = z.sf.getLineAndCharacterOfPosition(z.d.getStart(z.sf))
      found.push(`${zhFile}:${line + 1}  [parity] ${o}`)
    }
  }
  // Every en words export needs a twin, unless it's code (functions, types) or a set of slugs.
  for (const [name, e] of Object.entries(en)) {
    if (!e.shape?.obj && !e.shape?.arr) continue
    if (
      /^[A-Z0-9_]+$/.test(name) &&
      !zh[`${name}_ZH`] &&
      !/(COLUMNS|IDS|SLUGS|UPDATED|_URL)$/.test(name)
    ) {
      const text = e.d.getText(e.sf)
      // Only exports that hold words (a string with a space in it).
      if (
        /(['"`])[A-Za-z][^'"`\n]*\s[A-Za-z][^'"`\n]*\1/.test(text) &&
        !/i18n-ignore|en-only/.test(text.split('\n')[0])
      )
        found.push(`${enFile}  [parity] ${name} has words and no ${name}_ZH twin`)
    }
  }
}

// number: English number formats inside Chinese words.
const EN_NUM =
  /(?:\$\d[\d.,]*\s?[kKMB]\b|\b\d[\d.,]*\s?[kKM]\b(?![-\w])|\b\d[\d.,]*\s?(?:ms|days?|hrs?|mins?)\b|\/(?:mo|hr|day)\b)/
const zhFiles = readdirSync('data')
  .filter((f) => f.endsWith('.zh.ts'))
  .map((f) => join('data', f))
const zhLines = (f) => {
  const lines = readFileSync(f, 'utf8').split('\n')
  if (f.endsWith('.zh.ts')) return lines.map((l, i) => [l, i])
  // Only the zh: block of a messages({ en, zh }) object, by its indent.
  const out = []
  let indent = -1
  lines.forEach((l, i) => {
    const open = l.match(/^(\s*)zh: \{\s*$/)
    if (open) indent = open[1].length
    else if (indent >= 0 && new RegExp(`^\\s{${indent}}\\}`).test(l)) indent = -1
    else if (indent >= 0) out.push([l, i])
  })
  return out
}
for (const f of [...files, ...zhFiles]) {
  for (const [line, i] of zhLines(f)) {
    if (line.includes('i18n-ignore') || /^\s*(\/\/|\*|\/\*)/.test(line)) continue
    // Only quoted text: skip code, URLs and model names.
    for (const q of line.matchAll(/(['`"])((?:(?!\1).)*)\1/g)) {
      const t = q[2]
      if (/https?:|gpt-|claude-|\$\{/.test(t) && !/[一-鿿]/.test(t)) continue
      const m = t.match(EN_NUM)
      if (m) found.push(`${f}:${i + 1}  [number] "${m[0]}" in: ${t.trim().slice(0, 60)}`)
    }
  }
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
  process.exit(1)
}
console.log(`No untranslatable text in ${files.length} files and ${zhFiles.length} zh data files.`)
