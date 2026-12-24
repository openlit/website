import type en from '../../en/ui/ai-assistant'
import type { Numbers } from 'lib/i18n/numbers'

/** Same shape as locales/en/ui/ai-assistant.ts. */
const words: typeof en = {
  title: 'OPENLITアシスタント',
  hello: '何でも聞いてください。作業も代行します。',
  approve: '承認する',
  approved: '承認済み',
  asked: (q: string) => `質問：${q}`,
  waiting: '承認するまで、何も変わりません。',
  perAnswer: (c: string) => `1回答 ${c}`,
  days: ['月', '火', '水', '木'],
  qs: (n: Numbers) => [
    {
      ask: 'サポートに予算を設定',
      answer: 'support-agentが今週の支出の半分です。',
      propose: `support-agentに1日${n.usd(50)}の予算アラートを追加？`,
      done: `アラートON。${n.usd(50)}で鳴らします。`,
      made: `承認しました。1日${n.usd(50)}の予算アラートがsupport-agentを見守ります。`,
    },
    {
      ask: '支出が急に増えたのはなぜ？',
      answer: '火曜、gpt-4oの再試行でトークンが倍増。',
      propose: '「支出」にモデル別の再試行パネルを追加？',
      done: 'ボードにパネルを追加しました。',
      made: '承認しました。「支出」ダッシュボードにモデル別の再試行パネルを追加しました。',
    },
    {
      ask: '安いモデルを試す',
      answer: '短いgpt-4oの返信はgpt-4o-miniで足りそうです。',
      propose: `返信${n.int(200)}件をデータセットにして実験？`,
      done: 'データセットを保存。次はテストです。',
      made: `承認しました。短い返信${n.int(200)}件をデータセットとして保存しました。`,
    },
  ],
}

export default words
