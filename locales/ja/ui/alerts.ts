import type en from '../../en/ui/alerts'

/** Same shape as locales/en/ui/alerts.ts. */
const words: typeof en = {
  raise: 'しきい値を上げる',
  lower: 'しきい値を下げる',
  spike: '急増させる',
  spikeSoon: 'まもなく支出が急増します。',
  lineAt: (v: string) => `しきい値を1時間あたり${v}に変更しました。`,
  fired: (x: string) => `#ai-costに通知しました：checkoutの支出が通常の${x}倍です。`,
  card: (x: string) => `checkoutの支出が通常の${x}倍`,
  grouped: (v: string) => `しきい値超え${v}回、通知は1通`,
  resolved: '解消：支出がしきい値を下回りました。',
  firing: '発生中',
  ok: '解消',
  now: '今',
  app: 'アプリ',
  spend: '支出',
  line: 'しきい値',
  alertAt: (v: string) => `アラート ${v}`,
  otterFire: '支出が急増。通知は1通だけ。',
  otterCalm: 'しきい値の下に戻りました。',
}

export default words
