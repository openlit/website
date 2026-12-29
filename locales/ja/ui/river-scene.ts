import type en from '../../en/ui/river-scene'
import { numbers } from 'lib/i18n/numbers'
import { pct, type Bill } from '../../en/ui/river-scene'

const n = numbers('ja')

/** Same shape as locales/en/ui/river-scene.ts. */
const words: typeof en = {
  play: 'プレイ',
  playLabel: 'OpenLIT川下りゲームで遊ぶ',
  lanes: { gateway: 'ゲートウェイ', sdk: 'SDK', source: 'データ' },
  pairs: [
    { before: 'gpt-4o', after: 'キャッシュ', figure: n.usd(0, 4) },
    { before: 'claude-sonnet', after: '安いモデル', figure: '−75%' },
    { before: 'gpt-4o', after: '価値', figure: n.usdSigned(2.4, 2) },
    { before: 'gemini-pro', after: 'ROI', figure: '4.1×' },
    { before: `${n.compact(8000)}トークンの入力`, after: '改善', figure: 'プロンプト −66%' },
  ],
  say: {
    bot: ['うう、また請求書だ。', `gpt-4oを${n.int(9000)}回も呼んだの誰？`],
    laptop: ['トレースなし。手がかりなし。', 'これ、元は取れてる？'],
    flag: ['予算を守れた！', 'やったー！'],
    otter: ['うちはOpenLITで運用中。', '回答は同じ、支出は減！'],
  },
  talk: [
    (b: Bill) => `AIの請求が${n.usd(b.before, 2)}？！`,
    (b: Bill) => `やった！うちは${n.usd(b.after, 2)}`,
    () => 'どのエージェントが使ったの？',
    (b: Bill) => `${pct(b)}%節約。ROIは${n.dec(b.before / b.after, 1)}倍！`,
    () => 'どの呼び出しに価値があるの？',
    () => 'OpenLITが安いモデルを発見！',
    () => `また${n.compact(8000)}トークンのプロンプト…`,
    () => '回答は同じで、支出は激減！',
  ],
}

export default words
