import type en from '../../en/ui/dashboards'

/** Same shape as locales/en/ui/dashboards.ts. */
const words: typeof en = {
  play: '▶ プレイ',
  playLabel: 'ダッシュボードのゲーム「バンパーカー」で遊ぶ',
  filters: ['全エージェント', 'support-agent', 'checkout'],
  spend: (days: string) => `AI支出 · ${days}`,
  tokens: (days: string) => `トークン · ${days}`,
  byModel: 'モデル別の支出',
  says: [
    (p: string) => `今週の支出は${p}減りました。`,
    (p: string) => `サポートの支出は${p}減です。`,
    (p: string) => `checkoutは${p}増。おや？`,
  ],
  showing: (f: string, spend: string, up: boolean, p: string) =>
    `すべてのグラフを${f}に切り替えました。今週は${spend}、${p}${up ? '増' : '減'}です。`,
}

export default words
