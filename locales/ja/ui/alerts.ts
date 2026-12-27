import type en from '../../en/ui/alerts'

/** Same shape as locales/en/ui/alerts.ts. */
const words: typeof en = {
  raise: 'しきい値を上げる',
  lower: 'しきい値を下げる',
  spike: '急増させる',
  lineAt: (v: string) => `しきい値を1時間あたり${v}に変更しました。`,
  fired: (name: string, x: string) => `#ai-costに通知しました：${name}の支出が通常の${x}倍です。`,
  card: (x: string) => `通常の${x}倍`,
  firing: '発生中',
  alertAt: (v: string) => `アラート ${v}`,
  otterFire: '線を超えました。通知は1通だけ。',
  otterDone: '支出は元どおり。',
  otterCalm: '支出が増えています。',
  play: '▶ プレイ',
  playLabel: 'アラートページのゲーム「急増たたき」で遊ぶ',
}

export default words
