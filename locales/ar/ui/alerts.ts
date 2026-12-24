import { rtl } from 'lib/i18n/bidi'
import type en from '../../en/ui/alerts'

/** Same shape as locales/en/ui/alerts.ts. */
const words: typeof en = {
  raise: 'رفع الحد',
  lower: 'خفض الحد',
  spike: 'إحداث قفزة',
  spikeSoon: 'قفزة في الإنفاق في الطريق.',
  lineAt: (v: string) => `انتقل حد التنبيه إلى ${v} في الساعة.`,
  fired: (x: string) =>
    `أُرسل تنبيه إلى قناة \u200e#ai-cost: إنفاق checkout أعلى من المعتاد ${x} مرات.`,
  card: (x: string) => rtl(`إنفاق checkout: ${x}× المعتاد`),
  grouped: (v: string) => rtl(`فحوص فوق الحد: ${v}، برسالة واحدة`),
  resolved: 'انتهى التنبيه: عاد الإنفاق تحت الحد.',
  firing: 'تنبيه نشط',
  ok: 'انتهى',
  now: 'الآن',
  app: 'تطبيق',
  spend: 'الإنفاق',
  line: 'الحد',
  alertAt: (v: string) => `تنبيه عند ${v}`,
  otterFire: 'قفز الإنفاق. أُرسلت رسالة واحدة.',
  otterCalm: 'عاد تحت الحد.',
}

export default words
