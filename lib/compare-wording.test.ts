import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'

// Comparisons and buyer's guides compare features, value and cost only. No
// tool, OpenLIT included, is called more mature, popular, polished, better at
// scale or the most complete. ("Best" stays in guide titles and questions:
// that is what people search for.)
const FILES = [
  'data/comparisons.ts',
  'data/comparisons.zh.ts',
  'data/best-guides.ts',
  'data/best-guides.zh.ts',
  'data/compare.ts',
  'data/compare.zh.ts',
]
const EN =
  /\b(mature|maturity|community|polished|first-class|widely|popular|enterprise-grade|battle-tested|proven|robust|industry-leading|best-in-class|most complete|deepest|richer|superior|at scale|single pane)\b|\bUX\b/i
const ZH =
  /成熟|社区|完善|广泛|强大|一流|最完整|最受欢迎|热门|企业级|深度集成|集成最深|体验|生态|最佳体验|很强/

test('comparisons and guides make no judgement claims', () => {
  const found: string[] = []
  for (const file of FILES) {
    readFileSync(join(process.cwd(), file), 'utf8')
      .split('\n')
      .forEach((line, i) => {
        if (/^\s*(\/\/|\*|\/\*)/.test(line)) return
        if (EN.test(line) || ZH.test(line)) found.push(`${file}:${i + 1}: ${line.trim()}`)
      })
  }
  assert.deepEqual(found, [], `Judgement wording:\n${found.join('\n')}`)
})
