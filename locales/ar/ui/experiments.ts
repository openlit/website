import { rtl } from 'lib/i18n/bidi'
import type en from '../../en/ui/experiments'

/** Same shape as locales/en/ui/experiments.ts. */
const words: typeof en = {
  race: 'انطلاق',
  racing: 'السباق جارٍ...',
  dataset: (v: number) => `مجموعة البيانات v${v}`,
  pinned: (v: number) => rtl(`مجموعة البيانات V${v} · مثبّتة`),
  baseline: 'خط الأساس',
  ci: 'CI',
  pass: 'نجاح',
  fail: 'فشل',
  wait: '...',
  finish: 'النهاية',
  off: 'بدأ السباق.',
  pin: (v: number) => `ثُبّتت مجموعة البيانات v${v}. زر «انطلاق» يشغّلها.`,
  wins: (name: string, q: string, c: string) => rtl(`الفائز ${name}: ${q} مقابل ${c}`),
  gate: (ok: boolean, b: string): string =>
    ok ? rtl(`نجح CI: تجاوز الفائز خط الأساس ${b}.`) : rtl(`فشل CI: الفائز دون خط الأساس ${b}.`),
  first: (name: string) => rtl(`وصل ${name} أولًا، لكن السرعة ليست الدرجة.`),
}

export default words
