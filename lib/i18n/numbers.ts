import type { Locale } from './config'

/*
 * Numbers in the page's language, as openlit-platform formats them
 * (packages/ui/src/lib/locale.ts): Intl.NumberFormat, cached. Digits stay
 * Arabic in every language; what changes is grouping, abbreviations
 * (22M → 2200万), units (412ms → 412毫秒) and currency placement.
 */

/** Tags for Intl: Arabic and Urdu keep 0-9, as the product's own screens do. */
export const FORMAT_TAG: Record<Locale, string> = {
  en: 'en',
  zh: 'zh-Hans',
  vi: 'vi',
  ko: 'ko',
  ja: 'ja',
  es: 'es-419',
  ar: 'ar-u-nu-latn',
  ur: 'ur-u-nu-latn',
}

/** "per hour", "per day" and "per month" after a price: "$680/月". */
const PER: Record<Locale, Record<'hr' | 'day' | 'mo', string>> = {
  en: { hr: 'hr', day: 'day', mo: 'mo' },
  zh: { hr: '小时', day: '天', mo: '月' },
  vi: { hr: 'giờ', day: 'ngày', mo: 'tháng' },
  ko: { hr: '시간', day: '일', mo: '월' },
  ja: { hr: '時間', day: '日', mo: '月' },
  es: { hr: 'h', day: 'día', mo: 'mes' },
  ar: { hr: 'ساعة', day: 'يوم', mo: 'شهر' },
  ur: { hr: 'گھنٹہ', day: 'دن', mo: 'ماہ' },
}

const cache = new Map<string, Intl.NumberFormat>()

function nf(locale: Locale, opts: Intl.NumberFormatOptions): Intl.NumberFormat {
  // Arabic money would read "58,400 US$"; prices on the web there are written "$58,400".
  if (locale === 'ar' && opts.style === 'currency') locale = 'en'
  // Browsers and Node disagree on the Arabic-script percent sign (٪ or %): always "50%".
  if ((locale === 'ar' || locale === 'ur') && opts.style === 'percent') locale = 'en'
  const key = `${locale}|${JSON.stringify(opts)}`
  let f = cache.get(key)
  if (!f) {
    f = new Intl.NumberFormat(FORMAT_TAG[locale], opts)
    cache.set(key, f)
  }
  return f
}

const USD = { style: 'currency', currency: 'USD', currencyDisplay: 'narrowSymbol' } as const

/** A number with these options, put right where Intl's own form reads wrong on this site. */
function format(locale: Locale, opts: Intl.NumberFormatOptions, v: number) {
  const text = nf(locale, opts).format(v)
  // Vietnamese readers know 48K; Intl writes thousands as "48 N".
  if (locale === 'vi') return text.replace(/\sN(?=\s|$)/, 'K')
  return opts.style === 'currency' || opts.style === 'percent' ? ltr(locale, text) : text
}

/** After an Arabic letter "$3.6K" would be drawn "3.6K$": a left-to-right mark keeps its order. */
const ltr = (locale: Locale, text: string) =>
  locale === 'ar' || locale === 'ur' ? `\u200e${text}` : text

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
  const f = (opts: Intl.NumberFormatOptions, v: number) => format(locale, opts, v)
  return {
    /** 3151 → "3,151". */
    int: (v: number) => f({ maximumFractionDigits: 0 }, v),
    /** 1.82 → "1.82", with a fixed number of decimals when given. */
    dec: (v: number, digits?: number) =>
      f({ minimumFractionDigits: digits, maximumFractionDigits: digits ?? 2 }, v),
    /** 22000000 → "22M" / "2200万". */
    compact: (v: number) => f({ notation: 'compact', maximumFractionDigits: 1 }, v),
    /** 1284 → "$1,284"; digits for cents ("$0.049"). */
    usd: (v: number, digits = 0) =>
      f({ ...USD, minimumFractionDigits: digits, maximumFractionDigits: digits }, v),
    /** 48000 → "$48K" / "$4.8万". */
    usdCompact: (v: number) => f({ ...USD, notation: 'compact', maximumFractionDigits: 1 }, v),
    /** -2140 → "-$2,140", +50 → "+$50". */
    usdSigned: (v: number, digits = 0) =>
      f(
        {
          ...USD,
          signDisplay: 'exceptZero',
          minimumFractionDigits: digits,
          maximumFractionDigits: digits,
        },
        v
      ),
    /** 0.5 → "50%". */
    pct: (v: number) => f({ style: 'percent', maximumFractionDigits: 1 }, v),
    /** 412 → "412ms" / "412毫秒". */
    ms: (v: number) =>
      // Vietnamese, Arabic and Urdu spell the unit out; their own tools show "ms".
      locale === 'vi' || locale === 'ar' || locale === 'ur'
        ? ltr(locale, `${f({ maximumFractionDigits: 2 }, v)} ms`)
        : f(
            {
              style: 'unit',
              unit: 'millisecond',
              unitDisplay: locale === 'en' ? 'narrow' : 'short',
            },
            v
          ),
    /** 1.82 → "1.82s" / "1.82秒". */
    sec: (v: number) =>
      f({ style: 'unit', unit: 'second', unitDisplay: 'narrow', maximumFractionDigits: 2 }, v),
    /** 14 → "14 days" / "14天". */
    days: (v: number) => f({ style: 'unit', unit: 'day', unitDisplay: 'long' }, v),
    /** "$680" → "$680/mo" / "$680/月"; also hr and day. */
    per: (amount: string, unit: 'hr' | 'day' | 'mo') => `${amount}/${PER[locale][unit]}`,
  }
}

export type Numbers = ReturnType<typeof make>

const sets = new Map<Locale, Numbers>()
