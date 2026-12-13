import { LANG_TAG, type Locale } from './config'

/*
 * Numbers in the page's language, as openlit-platform formats them
 * (packages/ui/src/lib/locale.ts): Intl.NumberFormat, cached. Digits stay
 * Arabic in every language; what changes is grouping, abbreviations
 * (22M → 2200万), units (412ms → 412毫秒) and currency placement.
 */

const cache = new Map<string, Intl.NumberFormat>()

function nf(locale: Locale, opts: Intl.NumberFormatOptions): Intl.NumberFormat {
  const key = `${locale}|${JSON.stringify(opts)}`
  let f = cache.get(key)
  if (!f) {
    f = new Intl.NumberFormat(LANG_TAG[locale], opts)
    cache.set(key, f)
  }
  return f
}

const USD = { style: 'currency', currency: 'USD', currencyDisplay: 'narrowSymbol' } as const

/** Number formatters for one language: one object per language, so it is safe in hook deps. */
export function numbers(locale: Locale): Numbers {
  let n = sets.get(locale)
  if (!n) {
    n = make(locale)
    sets.set(locale, n)
  }
  return n
}

function make(locale: Locale) {
  return {
    /** 3151 → "3,151". */
    int: (v: number) => nf(locale, { maximumFractionDigits: 0 }).format(v),
    /** 1.82 → "1.82", with a fixed number of decimals when given. */
    dec: (v: number, digits?: number) =>
      nf(locale, { minimumFractionDigits: digits, maximumFractionDigits: digits ?? 2 }).format(v),
    /** 22000000 → "22M" / "2200万". */
    compact: (v: number) => nf(locale, { notation: 'compact', maximumFractionDigits: 1 }).format(v),
    /** 1284 → "$1,284"; digits for cents ("$0.049"). */
    usd: (v: number, digits = 0) =>
      nf(locale, { ...USD, minimumFractionDigits: digits, maximumFractionDigits: digits }).format(
        v
      ),
    /** 48000 → "$48K" / "$4.8万". */
    usdCompact: (v: number) =>
      nf(locale, { ...USD, notation: 'compact', maximumFractionDigits: 1 }).format(v),
    /** -2140 → "-$2,140", +50 → "+$50". */
    usdSigned: (v: number, digits = 0) =>
      nf(locale, {
        ...USD,
        signDisplay: 'exceptZero',
        minimumFractionDigits: digits,
        maximumFractionDigits: digits,
      }).format(v),
    /** 0.5 → "50%". */
    pct: (v: number) => nf(locale, { style: 'percent', maximumFractionDigits: 1 }).format(v),
    /** 412 → "412ms" / "412毫秒". */
    ms: (v: number) =>
      nf(locale, {
        style: 'unit',
        unit: 'millisecond',
        unitDisplay: locale === 'en' ? 'narrow' : 'short',
      }).format(v),
    /** 1.82 → "1.82s" / "1.82秒". */
    sec: (v: number) =>
      nf(locale, {
        style: 'unit',
        unit: 'second',
        unitDisplay: 'narrow',
        maximumFractionDigits: 2,
      }).format(v),
    /** 14 → "14 days" / "14天". */
    days: (v: number) => nf(locale, { style: 'unit', unit: 'day', unitDisplay: 'long' }).format(v),
    /** "$680" → "$680/mo" / "$680/月"; also hr and day. */
    per: (amount: string, unit: 'hr' | 'day' | 'mo') =>
      `${amount}/${locale === 'en' ? unit : { hr: '小时', day: '天', mo: '月' }[unit]}`,
  }
}

export type Numbers = ReturnType<typeof make>

const sets = new Map<Locale, Numbers>()
