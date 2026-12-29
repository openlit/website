import type en from '../../en/ui/game'

/** Same shape as locales/en/ui/game.ts. */
const words: typeof en = {
  wave: 'ウェーブ',
  saved: '節約',
  record: '新記録！',
  best: '自己ベスト',
  paused: '一時停止中',
  again: 'もう一度遊ぶ',
  resume: '続ける',
  exit: 'ゲームを終了',
  games: {
    about: '釣りに行こう',
    alerts: '急増たたき',
    bumper: 'バンパーカー',
    'data-sources': 'パイプつなぎ',
    datasets: '箱づめゲーム',
    evaluations: 'あなたが審査員',
    experiments: 'モデルレース',
    gateway: '予算ディフェンダー',
    ghost: 'ゴーストハント',
    improvements: '漏れパトロール',
    pricing: 'プランピンボール',
    river: '川下りゲーム',
    roi: 'バランスポイント',
    toolkit: 'ツール投げ',
    topics: 'トピック・スラッシュ',
    wreck: 'レッキングボット',
  },
  brag: {
    about: (score: string) =>
      `ムダなAIコストを釣りに行って、${score}分を釣り上げました。想定外の請求書には逃げられました。`,
    alerts: (score: string) => `経理に気づかれる前に、AIコストの急増を${score}分たたきました。`,
    bumper: (score: string) =>
      `バンパーカーでAIの請求書を${score}分はじき飛ばしました。保険の請求はまだ来ていません。`,
    'data-sources': (score: string) =>
      `無免許のデータ配管工として${score}節約しました。足元の水たまりにご注意を。`,
    datasets: (score: string) =>
      `良いサンプルを箱に詰めて${score}節約しました。引っ越し業者さん、ご連絡ください。`,
    evaluations: (score: string) =>
      `時間に追われながらAIの回答を審査して${score}節約しました。ロボットたちは控訴中です。`,
    experiments: (score: string) =>
      `レース中にAIモデルを乗り換えて${score}節約しました。ピットクルーが昇給を求めています。`,
    gateway: (score: string) =>
      `AIの請求書をブラスターで${score}分撃ち落としました。先に手を出したのは請求書です。`,
    ghost: (score: string) =>
      `AI予算に取りついたおばけを退治して${score}節約しました。もうどんな請求書も怖くありません。`,
    improvements: (score: string) =>
      `予算の漏れをハンマーでたたいて${score}節約しました。配管工さんには内緒です。`,
    pricing: (score: string) => `ピンボールで${score}節約し、これを予算計画と呼んでいます。`,
    river: (score: string) =>
      `ロケットを背負ったカワウソと、AIトークンを${score}個計測しました。働いたのはほぼカワウソです。`,
    roi: (score: string) =>
      `高給取りのAIエージェントをシーソーから蹴り落として${score}節約しました。人事に呼ばれています。`,
    toolkit: (score: string) =>
      `AIエージェントに道具を投げつけて${score}節約しました。お礼を言われました。`,
    topics: (score: string) =>
      `AIへの質問をフルーツみたいに斬って${score}節約しました。文句を言ったのはスパムだけです。`,
    wreck: (score: string) => `コストの虫に鉄球をぶつけて${score}節約しました。自業自得です。`,
  },
  title: (score: string, game: string) => `${game}で${score}`,
  challenge: '超えられる？',
  star: 'スターする',
  starNow: '次はスターを！',
  share: {
    button: 'シェア',
    menu: 'スコアをシェア',
    copy: 'メッセージをコピー',
    more: 'その他のアプリ',
    copied: 'コピーしました',
    notCopied: 'コピーできませんでした',
    message: {
      x: (brag: string) => `${brag}このスコアを超えてみて：`,
      linkedin: (brag: string) =>
        `キャリアに関するご報告です。${brag}\n\nブラウザゲームの話ですが、職務経歴書に書くつもりです。このスコアを超えられますか？`,
      reddit: (brag: string) => `${brag}このブラウザゲームで私のスコアを超えられる人はいますか？`,
      whatsapp: (brag: string) => `${brag}このスコアは超えられないと思うな 😏`,
      telegram: (brag: string) => `🕹️ ${brag}次はあなたの番です。`,
    },
  },
}

export default words
