import type en from '../../en/ui/ai-assistant'
import type { Numbers } from 'lib/i18n/numbers'

/** Same shape as locales/en/ui/ai-assistant.ts. */
const words: typeof en = {
  play: '▶ プレイ',
  playLabel: 'AIアシスタントのゲーム「レッキングボット」で遊ぶ',
  approve: '承認する',
  approved: '承認済み',
  waiting: '承認するまで、何も変わりません。',
  panels: {
    dashboard: 'ボード',
    budget: '予算',
    evaluation: '評価',
    alert: 'アラート',
    dataset: 'データセット',
    experiment: '実験',
  },
  asks: (n: Numbers) => [
    {
      ask: '支出が急に増えたのはなぜ？',
      answer: '火曜の再試行です。グラフにする？',
      done: 'これでよく見える。',
      made: '承認しました。ダッシュボードを設置しました。',
    },
    {
      ask: 'サポートを予算内に',
      answer: `1日${n.usd(50)}を上限にする？`,
      done: 'もう驚かない。',
      made: `承認しました。1日${n.usd(50)}の予算を設置しました。`,
    },
    {
      ask: '失敗が多いエージェントは？',
      answer: '決済です。アラートを追加？',
      done: '真っ先にわかるね。',
      made: '承認しました。アラートを設置しました。',
    },
    {
      ask: '安いモデルを試す',
      answer: 'まず実験してみる？',
      done: '数字で決めよう。',
      made: '承認しました。実験を設置しました。',
    },
  ],
}

export default words
