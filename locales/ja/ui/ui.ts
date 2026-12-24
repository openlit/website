import type en from '../../en/ui/ui'

/** Same shape as locales/en/ui/ui.ts. */
const words: typeof en = {
  docs: 'ドキュメント',
  howItWorks: '仕組み',
  atAGlance: '早わかり',
  whatsInside: '主な機能',
  questions: 'よくある質問',
  worksWellWith: '一緒に使うと便利な機能',
  allFeatures: 'すべての機能',
  waitlistBlock: 'OpenLIT Cloudのウェイトリストに登録',
  showAnswer: '回答を表示',
  hideAnswer: '回答を隠す',
  answer: '回答',
  measures: 'OpenLITが測るもの',
  playScene: 'シーンを動かしてみる',
  agentConfirm: (what: string) =>
    `AIエージェントが次の操作を求めています：「${what}」。許可しますか？`,
}

export default words
