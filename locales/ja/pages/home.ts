import type {
  HOME_CTA as EnCta,
  HOME_FAQ as EnFaq,
  HOME_HERO as EnHero,
  HOME_PILLARS as EnPillars,
  HOME_SCHEMA as EnSchema,
  HOME_SECTIONS as EnSections,
  HOME_STATS as EnStats,
} from '@/data/home'

/**
 * The home page's words in Japanese (/ja). Same shape as data/home.ts;
 * written for Japanese readers, not word for word.
 */

export const HOME_TITLE: string = 'AIエージェントごとのコストとROI'

export const HOME_DESCRIPTION: string =
  'OpenLITはAIのコストとROIを測ります。エージェントの実行ごとのコスト、成果ごとの価値、エージェントごとのROIがわかるので、ムダなAI支出を削り、財務に価値を示せます。'

export const HOME_DEFINITION: string =
  'OpenLITは、AIのコストとROIを測るプラットフォームです。AIエージェントの実行1回ごとに金額を算出し、生まれた成果に結び付け、エージェントごとのROIを示します。チームはムダなAI支出を削り、残すAIの価値を証明できます。'

export const HOME_KEYWORDS: string[] = [
  'AI コスト ROI',
  'AI ROI',
  'AI 費用対効果',
  'AI 投資対効果 測定',
  'AI コスト管理',
  'AI コスト削減',
  'AI コスト最適化',
  '生成AI コスト管理',
  'AIエージェント コスト',
  'AIエージェント ROI',
  'AI 予算管理',
  'AI FinOps',
  'LLM コスト 可視化',
]

export const HOME_APP_CATEGORY: string = 'AIエージェントのコストとROIを測るプラットフォーム'

/** data/home.ts HOME_FEATURE_LIST, in the same order. */
export const HOME_FEATURE_LIST: string[] = [
  'AIエージェントごとのコスト、価値、ROI',
  'キャッシュ、予算、フォールバックを備えたAIゲートウェイ',
  '実行のデバッグから、ダッシュボード、評価、アラートの作成までこなすAIアシスタント',
  'モデルとツールの呼び出しごとにコストがわかる、エージェント実行のエクスプローラー',
  'エージェント、モデル、チーム、顧客別のAIコストダッシュボード',
  'トピック：ユーザーがAIに何を聞き、それぞれいくらかかるか',
  '金額の大きい順に並び、反映前にテスト済みのコスト削減案',
  'Slack、Teams、PagerDuty、メールに届くAIコストのアラート',
  '42種類のプリセットを備えたLLM評価',
  '品質とコストをベースラインと比べる実験',
  '本番トラフィックから作るテスト用データセット',
  '全エージェントで共有するスキル、プロンプト、MCPサーバー',
  'ClickHouse、Grafana Tempo、Prometheus、Lokiをその場で読み取り',
]

/** data/home.ts HOME_SCHEMA: the site-wide JSON-LD on /ja pages. */
export const HOME_SCHEMA: typeof EnSchema = {
  knowsAbout: [
    'AIのコストとROI',
    'AI ROIの測定',
    'AIコスト管理',
    'AI支出の最適化',
    'AI FinOps',
    'AIエージェントのコスト追跡',
    'LLMのコスト追跡',
    'AIゲートウェイ',
    'AIエージェントのオブザーバビリティ',
    'LLMオブザーバビリティ',
    'LLM評価',
    'プロンプト管理',
  ],
  alternateName: [
    'OpenLIT AIコスト・ROIプラットフォーム',
    'OpenLIT AIゲートウェイ',
    'OpenLIT AIエージェントオブザーバビリティプラットフォーム',
    'OpenLIT LLMオブザーバビリティプラットフォーム',
  ],
  docsName: 'OpenLITドキュメント',
  founderTitle: '創業者',
}

export const HOME_HERO: typeof EnHero = {
  line: 'AIは同じ、請求は減る。',
  pixel: 'ROIは上がる',
}

export const HOME_SECTIONS: typeof EnSections = {
  monitor: { title: '実行ごとのコストと価値' },
  stats: { title: '導入チームの成果' },
  why: { title: 'OpenLITを選ぶ理由' },
  team: {
    title: 'あらゆるチームに',
    sub: '2人のスタートアップから、世界規模の大企業まで。',
  },
  faq: { title: 'よくある質問' },
}

export const HOME_STATS: typeof EnStats = [
  {
    value: '47%',
    tag: 'ROI',
    meter: 47,
    label: '全実行を成果に結び付けた後の、AIエージェントごとのROI向上',
  },
  {
    value: '24%',
    tag: 'コスト',
    meter: 24,
    label: '最初の見直し後の、エージェント実行1回あたりのコスト減',
  },
  {
    value: '86%',
    tag: 'ムダ',
    meter: 86,
    label: '何も生まない実行に使っていたAI支出の削減',
  },
]

export const HOME_PILLARS: typeof EnPillars = [
  {
    title: '今あるデータをつなぐ',
    body: 'AI呼び出しをすでに記録しているなら、そのストアをつなぐだけ。移動も書き換えも不要です。',
  },
  {
    title: 'または数分で計装',
    body: 'SDKを1行追加するか、ゲートウェイ経由で呼び出すだけ。初日から全呼び出しの金額がわかります。',
  },
  {
    title: '価値はOpenLITが測定',
    body: '各エージェントのコスト、もたらした価値、AI支出を削れるところまで、まとめて算出します。',
  },
]

export const HOME_FAQ: typeof EnFaq = [
  {
    q: 'AIのROIはどう測ればよいですか？',
    a: 'AIのROIはエージェントごとに測ります。実行ごとのコストを合計し、そこから生まれた成果（解決したチケット、浮いた1時間、見込みの確かなリードなど）をそのエージェントに計上します。OpenLITは実際に支払っている単価で実行ごとの金額を算出し、成果ごとに価値を設定でき、エージェント、チーム、顧客ごとに価値をコストで割ります。だからROIは推定ではなく、検証できる数字になります。',
  },
  {
    q: 'OpenLITはエージェント実行のコストをどう算出しますか？',
    a: '1回の実行に含まれるモデル呼び出し、ツール呼び出し、再試行のすべてを、トークン数とプロバイダーの単価（自社の割引も反映）から金額にし、実行1回のコストとして合計します。OpenLITは、ClickHouse、Grafana、PrometheusにあるAI呼び出しの記録を読み取ります。OpenLIT SDKを1行追加する方法もあります。',
  },
  {
    q: '品質を落とさずにAI支出を減らすには？',
    a: '安いモデルでも同じ回答が得られる実行、キャッシュできる呼び出し、止まらないループを見つけることです。OpenLITはそれぞれを検出して金額を示すので、変更する前に毎月の削減額がわかります。変更後に品質が保たれたかどうかは、エージェントごとのROIで確認できます。',
  },
  {
    q: 'AIコストを測るのにデータの移行は必要ですか？',
    a: 'いいえ。OpenLITはAI呼び出しが今記録されている場所から読み取るため、移行も書き換えも不要です。使っているストアをつなぐか、まだ記録していなければOpenLIT SDKを1行追加してください。ストアにある過去のデータも、最初からコストとROIに反映されます。',
  },
  {
    q: 'AIエージェントを予算内に収めるには？',
    a: 'エージェント、チーム、顧客ごとに月のAI予算を設定すると、OpenLITが実行のたびに支出を予算と照らし合わせます。請求書が届いてからではなく、予算を使い切る前に知らせます。支出を押し上げているエージェントとモデルもわかるので、上限を設ける、安いモデルに振り分ける、原因のループを直すといった対応ができます。',
  },
  {
    q: 'OpenLITの料金は？',
    a: 'OpenLITのセルフホストは無料で、シート数にも利用量にも制限はありません。Enterprise Editionでは、大きな組織向けにRBACや監査ログなどの管理機能が加わります。フルホスト版のOpenLIT Cloudは近日公開です。ウェイトリストに登録すると、公開日と料金をお知らせします。',
  },
]

export const HOME_CTA: typeof EnCta = {
  title: 'AIの価値を確かめよう',
  body: 'OpenLIT Cloudは近日公開。ウェイトリストに登録すると、公開日にお知らせします。',
  waitlist: 'ウェイトリストに登録',
  strip: [
    'エージェント実行のコストをセント単位で',
    '成果ごとの価値',
    'エージェントごとのROI',
    'AI導入前と導入後',
    'AI支出を削減できるところ',
    '超過する前に効くAI予算',
    '財務が信頼できるROIレポート',
  ],
}
