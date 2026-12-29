import { rtl } from 'lib/i18n/bidi'
import type en from '../../en/ui/experiments'

/** Same shape as locales/en/ui/experiments.ts. */
const words: typeof en = {
  race: 'انطلاق',
  dataset: (v: number) => `مجموعة البيانات v${v}`,
  pinned: (v: number) => rtl(`مجموعة البيانات V${v} · مثبّتة`),
  play: 'لعب',
  playLabel: 'العب سباق النماذج، لعبة صفحة التجارب',
  ci: 'CI',
  pass: 'نجاح',
  fail: 'فشل',
  pin: (v: number) => `ثُبّتت مجموعة البيانات v${v}. زر «انطلاق» يشغّلها.`,
  wins: (name: string, q: string, c: string) => rtl(`الفائز ${name}: ${q} مقابل ${c}`),
  gate: (ok: boolean, b: string): string =>
    ok ? rtl(`نجح CI: تجاوز الفائز خط الأساس ${b}.`) : rtl(`فشل CI: الفائز دون خط الأساس ${b}.`),
}

export default words
