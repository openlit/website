import type en from '../../en/ui/dashboards'

/** Same shape as locales/en/ui/dashboards.ts. */
const words: typeof en = {
  filters: ['全エージェント', 'support-agent', 'checkout'],
  change: 'グラフを変える',
  spend: (days: string) => `AI支出 · ${days}`,
  byAgent: 'エージェント別の支出',
  tokens: (days: string) => `トークン · ${days}`,
  byModel: 'モデル別の支出',
  peak: (v: string) => `ピーク ${v}`,
  delta: (v: string) => `先週比 ${v}`,
  says: [
    (p: string) => `今週の支出は${p}減りました。`,
    (p: string) => `サポートの支出は${p}減です。`,
    (p: string) => `checkoutは${p}増。おや？`,
  ],
  showing: (f: string, spend: string, up: boolean, p: string) =>
    `全画面を${f}に切り替えました。今週は${spend}、${p}${up ? '増' : '減'}です。`,
  modes: ['縦棒グラフ', '横棒グラフ', '表'],
  newChart: '数字は同じ、見せ方だけ変更。',
  changed: (mode: string) => `エージェント別の支出を${mode}で表示しています。`,
}

export default words
