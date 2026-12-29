import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { LOCALES } from './i18n/config'

// Comparisons and buyer's guides compare features, value and cost only. No
// tool, OpenLIT included, is called more mature, popular, polished, better at
// scale or the most complete. ("Best" stays in guide titles and questions:
// that is what people search for.)
const PAGES = ['comparisons', 'best-guides', 'compare']
// (Left out where the word is also plain: Vietnamese "phổ biến" is "common", "hàng đầu" is the "Top" in "Top 10".)
const WORDS: Record<string, RegExp> = {
  en: /\b(mature|maturity|community|polished|first-class|widely|popular|enterprise-grade|battle-tested|proven|robust|industry-leading|best-in-class|most complete|deepest|richer|superior|at scale|single pane)\b|\bUX\b/i,
  zh: /成熟|社区|完善|广泛|强大|一流|最完整|最受欢迎|热门|企业级|深度集成|集成最深|体验|生态|最佳体验|很强/,
  vi: /trưởng thành|cộng đồng|mạnh mẽ|vượt trội|hoàn thiện|đẳng cấp|toàn diện nhất|tốt hơn/i,
  ko: /성숙|커뮤니티|인기|강력|최고 수준|업계 최고|탁월|우수|검증된|가장 완전|더 나은|더 좋/,
  ja: /成熟|コミュニティ|人気|強力|一流|業界最高|優れ|洗練|堅牢|最も充実|より良い/,
  es: /\b(madur[oa]s?|madurez|comunidad|populares?|robust[oa]s?|potentes?|superior(es)?|líder(es)?|probad[oa] en batalla|más complet[oa]s?|mejor que)\b/i,
  ar: /ناضج|نضج|مجتمع|قوي|رائد|متفوق|الأكثر اكتمال|أفضل من\s/,
  ur: /پختہ|کمیونٹی|مقبول|طاقتور|مضبوط|صف اول|سب سے مکمل|سے بہتر/,
}
const FILES = Object.keys(WORDS).flatMap((l) =>
  PAGES.map((p) => [l, l === 'en' ? `data/${p}.ts` : `locales/${l}/pages/${p}.ts`])
)

test('comparisons and guides make no judgement claims', () => {
  const found: string[] = []
  for (const [locale, file] of FILES) {
    readFileSync(join(process.cwd(), file), 'utf8')
      .split('\n')
      .forEach((line, i) => {
        if (/^\s*(\/\/|\*|\/\*)/.test(line)) return
        if (WORDS.en.test(line) || WORDS[locale].test(line))
          found.push(`${file}:${i + 1}: ${line.trim()}`)
      })
  }
  assert.deepEqual(found, [], `Judgement wording:\n${found.join('\n')}`)
})

test('every language has its wording rules here', () => {
  assert.deepEqual(Object.keys(WORDS), [...LOCALES])
})
