import { rtl } from 'lib/i18n/bidi'
import type en from '../../en/ui/alerts'

/** Same shape as locales/en/ui/alerts.ts. */
const words: typeof en = {
  raise: 'رفع الحد',
  lower: 'خفض الحد',
  spike: 'إحداث قفزة',
  lineAt: (v: string) => `انتقل حد التنبيه إلى ${v} في الساعة.`,
  fired: (name: string, x: string) =>
    `أُرسل تنبيه إلى قناة \u200e#ai-cost: إنفاق ${name} أعلى من المعتاد ${x} مرات.`,
  card: (x: string) => rtl(`${x}× المعتاد`),
  firing: 'تنبيه نشط',
  alertAt: (v: string) => `تنبيه عند ${v}`,
  otterFire: 'تجاوز الخط. أُرسلت رسالة واحدة.',
  otterDone: 'عاد الإنفاق إلى المعتاد.',
  otterCalm: 'الإنفاق يرتفع.',
  play: 'لعب',
  playLabel: 'العب اضرب القفزة، لعبة صفحة التنبيهات',
}

export default words
