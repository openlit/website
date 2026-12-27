import { rtl } from 'lib/i18n/bidi'
import type en from '../../en/ui/gateway'

/** Same shape as locales/en/ui/gateway.ts. */
const words: typeof en = {
  send: 'إرسال استدعاء',
  again: 'تكرار السؤال',
  takeDown: (p: string) => `إيقاف ${p}`,
  bringBack: (p: string) => `إعادة ${p}`,
  isDown: (p: string) => rtl(`توقف ${p}.`),
  isUp: (p: string) => rtl(`عاد ${p} إلى العمل.`),
  spend: 'الإنفاق',
  saved: 'التوفير',
  cache: 'مخزّن',
  cached: (v: string) => `مخزّن ${v}`,
  cacheHit: 'إجابة مخزّنة، ومجانية!',
  refused: 'نفدت الميزانية. رُفض الاستدعاء.',
  reset: 'شهر جديد: تُصفَّر الميزانية.',
  allDown: 'كل المزوّدين متوقفون!',
  fellBack: (from: string, to: string) => rtl(`توقف ${from}. انتقلنا إلى ${to}.`),
  another: 'استدعاء آخر...',
  play: 'لعب',
  playLabel: 'لعب لعبة حامي الميزانية',
}

export default words
