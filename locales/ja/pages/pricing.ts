import type {
  CompareGroup,
  Plan,
  PlanColumn,
  PricingFaqItem,
  PRICING as En_PRICING,
  PRICING_SCHEMA as En_PRICING_SCHEMA,
  PRICING_SEO as En_PRICING_SEO,
} from '@/data/pricing'

/** /ja/pricing. Same shapes, prices and links as data/pricing.ts. */

export const PRICING_SCHEMA: typeof En_PRICING_SCHEMA = {
  categories: {
    self: 'セルフホスト型ソフトウェア',
    selfEnterprise: 'ライセンス制のセルフホスト型ソフトウェア',
    cloud: 'ホスト型ソフトウェア',
  },
  catalog: 'OpenLITの料金',
  freeOffer:
    'AIのコストとROIを測るプラットフォーム、OpenLITの無料セルフホスト版。自社サーバーで動きます。',
  selfService: {
    name: 'OpenLIT セルフホスト',
    type: 'セルフホスト型のAIコスト・ROIプラットフォーム',
    description:
      'OpenLITを自社サーバーで無料で運用できます。Enterpriseライセンスを追加することもできます。',
  },
  cloudService: {
    name: 'OpenLIT Cloud',
    type: 'ホスト型のAIコスト・ROIプラットフォーム',
    description:
      'OpenLITがホストするOpenLIT。Free、月額$49のPro、月額$199のMax、Enterprise。近日公開。',
  },
}

export const PRICING_SEO: typeof En_PRICING_SEO = {
  title: '料金：無料のセルフホスト、Cloud、Enterprise',
  description:
    'OpenLITは自社サーバーなら無料。OpenLIT Cloudはウェイトリスト受付中です。Freeは$0、Proは月額$49、Maxは月額$199、Enterpriseは個別見積もり。',
  keywords: [
    'OpenLIT 料金',
    'OpenLIT 価格',
    'OpenLIT Cloud',
    'OpenLIT Enterprise',
    'AI コスト管理 ツール 料金',
    'AI ROI プラットフォーム',
    'AI コスト監視 セルフホスト',
    'AIゲートウェイ 料金',
    'LLM コスト管理 料金',
  ],
}

const T = true
const F = false

export const PRICING: typeof En_PRICING = {
  crumbs: { home: 'ホーム', page: '料金' },
  title: '料金',
  hero: {
    line: '無料で始め、成果で次へ。',
    pixel: 'レベルアップ',
    sub: 'OpenLITを自社サーバーで無料で動かすか、OpenLIT Cloudのウェイトリストに登録できます。Free、Pro、Maxの各プランと、全社向けのEnterpriseがあります。',
    play: 'プランを登っていく',
  },
  switch: {
    label: 'OpenLITの使い方',
    cloud: { name: 'Cloud', note: 'OpenLITがホスト' },
    self: { name: 'セルフホスト', note: '自社サーバー' },
  },
  plansTitle: 'プランを選ぶ',
  cloudNote:
    'OpenLIT Cloudはまだ公開していません。ウェイトリストに登録すると、公開日にお知らせします。プランはいつでも変更、解約できます。',
  selfNote:
    '無料のセルフホスト版は今日から使えます。Enterpriseでは、企業に必要な機能が加わります。',
  recommended: 'おすすめ',
  links: {},
  cloudPlans: [
    {
      id: 'free',
      name: 'Free',
      tag: 'LV 1',
      line: 'ホストはおまかせ。エンジニア1人で測り始めるために。',
      price: 0,
      cta: { label: 'ウェイトリストに登録', to: 'waitlist' },
      intro: 'OpenLITがホスト。含まれる機能：',
      points: [
        'ゲートウェイ、エクスプローラー、ダッシュボード、評価、実験、データセット、ツールキット',
        'ROI（KPI 5件まで）',
        'AIアシスタント（月100万トークン）と改善提案の検出',
        '月5,000万トークンまで追跡',
        'データ保存7日間',
        'コミュニティサポート',
      ],
    },
    {
      id: 'pro',
      name: 'Pro',
      tag: 'LV 2',
      line: 'エージェントを本番で動かすチームに。',
      price: 49,
      per: '/月',
      cta: { label: 'ウェイトリストに登録', to: 'waitlist' },
      intro: 'Freeの全機能に加えて：',
      points: [
        '5シート、10プロジェクト',
        '月2億トークンまで追跡、超過分は100万あたり$0.30',
        'データ保存14日間',
        'オートパイロット、トピック、ROIのKPI無制限',
        'シングルサインオン（OIDC、SAML）',
        'Slack、Microsoft Teams、アラート通知先、GitHubアプリ',
        'メールサポート',
      ],
      recommended: true,
    },
    {
      id: 'max',
      name: 'Max',
      tag: 'LV 3',
      line: '多くのエージェントを動かす企業に。',
      price: 199,
      per: '/月',
      cta: { label: 'ウェイトリストに登録', to: 'waitlist' },
      intro: 'Proの全機能に加えて：',
      points: [
        'シートとプロジェクトが無制限',
        '月10億トークンまで追跡、超過分は100万あたり$0.20',
        'データ保存30日間',
        'SCIM、カスタムロール、監査ログ',
        '組織のスコアライブラリ、ベースラインの保護、リリースレビュー',
        '優先サポート',
      ],
    },
    {
      id: 'enterprise',
      name: 'Enterprise',
      tag: 'BOSS',
      line: '全社向け。ホスト型でも自社サーバーでも。',
      price: 'お問い合わせ',
      cta: { label: '営業に相談', to: 'contact' },
      intro: 'Maxの全機能に加えて：',
      points: [
        '専用デプロイ、またはライセンスキーで自社サーバーに',
        'シート数、データ量、保存期間は個別に取り決め',
        '自社の暗号鍵（KMS）とHIPAA BAA',
        'SLA付きの専任サポート',
      ],
    },
  ] satisfies Plan[] as Plan[],
  selfPlans: [
    {
      id: 'self',
      name: 'セルフホスト',
      tag: 'HOME',
      line: '自社サーバーで動かす、無料のセルフホスト版。',
      price: 0,
      priceNote: '自社サーバーなら無料。利用量の制限はありません。',
      cta: { label: 'GitHubからデプロイ', to: 'github' },
      intro: '1つのチームに必要なものがそろっています：',
      points: [
        'ゲートウェイ、エクスプローラー、ダッシュボード',
        '評価、実験、データセット、ツールキット',
        'シングルサインオン（OIDC、SAML）、SCIM、ロール、監査ログ',
        'テレメトリは自社のストアに保管',
        'GitHubでのコミュニティサポート',
      ],
    },
    {
      id: 'self-enterprise',
      name: 'Enterprise',
      tag: 'BOSS',
      line: 'Cloudの機能を、自社サーバーで。',
      price: 'お問い合わせ',
      priceNote: '契約ごとのライセンスです。',
      cta: { label: '営業に相談', to: 'contact' },
      intro: 'セルフホストの全機能に加えて：',
      points: [
        'ROI。Salesforce、HubSpot、Zendesk、Snowflakeなどの記録で裏付け',
        '自社のAIプロバイダーで動くAIアシスタント。SlackとMicrosoft Teamsにも対応',
        'トピック、改善提案、オートパイロット、アラート',
        '組織共通のスコアライブラリ、マスキング、リリースレビュー',
        'SLA付きの専任サポート',
      ],
    },
  ] satisfies Plan[] as Plan[],
  compare: {
    title: 'プラン比較',
    feature: '機能',
    columns: {
      self: 'セルフホスト',
      free: 'Free',
      pro: 'Pro',
      max: 'Max',
      enterprise: 'Enterprise',
    } satisfies Record<PlanColumn, string>,
    yes: '対応',
    no: '非対応',
    scroll: 'スクロールしてほかのプランを見る',
  },
  faqTitle: 'よくある質問',
  questions: 'ご質問はメールで：',
}

export const PRICING_COMPARE: CompareGroup[] = [
  {
    group: 'コストと価値',
    rows: [
      {
        name: 'ゲートウェイ：1つのエンドポイント、フォールバック、予算、キャッシュ、ガードレール',
        feature: 'gateway',
        cells: [T, T, T, T, T],
      },
      { name: 'セマンティックキャッシュと自動ルーティング', cells: [F, F, T, T, T] },
      {
        name: 'エージェントごとのROI：コスト、定着した成果、価値',
        feature: 'roi',
        cells: [F, 'KPI 5件', '無制限', '無制限', '無制限'],
      },
      { name: '全プロジェクトを横断したROI', cells: [F, F, T, T, T] },
      {
        name: '業務システムによる裏付け（Salesforce、HubSpot、Zendesk、データウェアハウス）',
        cells: [F, F, T, T, T],
      },
      {
        name: '改善提案：削減額順に並べ、テストと検証を実施',
        feature: 'improvements',
        cells: [F, T, T, T, T],
      },
      {
        name: '改善提案の調査回数（月）',
        cells: [F, '5', '100', '無制限', '無制限'],
      },
      {
        name: 'トピック：何が聞かれ、それぞれいくらかかるか',
        feature: 'topics',
        cells: [F, F, T, T, T],
      },
    ],
  },
  {
    group: '可視化と調査',
    rows: [
      {
        name: 'エクスプローラー：セッション、トレース、ログ、メトリクス',
        feature: 'explore',
        cells: [T, T, T, T, T],
      },
      {
        name: 'ダッシュボード',
        feature: 'dashboards',
        cells: ['無制限', '5', '無制限', '無制限', '無制限'],
      },
      {
        name: 'コスト、エラー、品質のアラート',
        feature: 'alerts',
        cells: [F, 'メールのみ', T, T, T],
      },
      {
        name: 'Slack、Microsoft Teams、PagerDuty、Webhookなどへのアラート',
        cells: [F, F, T, T, T],
      },
      {
        name: '内蔵ストア、ClickHouse、Prometheus、Loki、Tempo',
        feature: 'data-sources',
        cells: [T, T, T, T, T],
      },
      { name: 'SigNoz、GreptimeDB、PostHogをストアとして利用', cells: [F, F, T, T, T] },
    ],
  },
  {
    group: '品質',
    rows: [
      {
        name: '評価：チェック、LLMジャッジ、人による採点',
        feature: 'evaluations',
        cells: [T, T, T, T, T],
      },
      {
        name: '本番トラフィックのライブスコア',
        cells: ['無制限', '5', '20', '無制限', '無制限'],
      },
      {
        name: '判定できる結果数（月）',
        cells: ['無制限', '1万', '50万', '500万', '無制限'],
      },
      {
        name: '組織のスコアライブラリ、ポリシー、スコアの保護',
        cells: [F, F, F, T, T],
      },
      {
        name: 'CIゲート付きの実験',
        feature: 'experiments',
        cells: [T, T, T, T, T],
      },
      {
        name: '実験の実行回数（月）',
        cells: ['無制限', '15', '500', '無制限', '無制限'],
      },
      {
        name: 'コーディングエージェントの実験用サンドボックス（E2B、Vercel）',
        cells: [F, F, T, T, T],
      },
      { name: 'ベースラインの保護', cells: [F, F, F, T, T] },
      {
        name: 'データセット',
        feature: 'datasets',
        cells: ['無制限', '5', '100', '無制限', '無制限'],
      },
      { name: '個人データのマスキング、データセットの保護', cells: [F, F, T, T, T] },
      {
        name: 'ツールキット：スキル、プロンプト、ルール、MCPサーバー',
        feature: 'toolkit',
        cells: ['無制限', '25', '無制限', '無制限', '無制限'],
      },
      { name: 'プロンプトのリリースレビュー', cells: [F, F, F, T, T] },
      {
        name: 'データセット、評価、実験のオートパイロット',
        cells: [F, F, T, T, T],
      },
    ],
  },
  {
    group: 'AIアシスタント',
    rows: [
      {
        name: 'AIアシスタント：自社データから回答し、変更は承認後のみ',
        feature: 'ai-assistant',
        cells: [F, '月100万トークン', '月2,000万トークン', '無制限', '無制限'],
      },
      {
        name: '自社のAIプロバイダーで動作（OpenAI、Anthropicなど）',
        cells: [F, T, T, T, T],
      },
      { name: 'SlackとMicrosoft Teamsで利用', cells: [F, F, T, T, T] },
      {
        name: 'GitHub：スキルとデータセットの取り込み、修正プルリクエストの作成',
        cells: [F, F, T, T, T],
      },
    ],
  },
  {
    group: 'セキュリティと管理',
    rows: [
      { name: 'ロールとチーム', cells: [T, T, T, T, T] },
      { name: 'カスタムロール', cells: [T, F, F, T, T] },
      { name: 'シングルサインオン（OIDC、SAML）', cells: [T, F, T, T, T] },
      { name: 'SCIM', cells: [T, F, F, T, T] },
      { name: '2要素認証とパスキー', cells: [T, T, T, T, T] },
      { name: '監査ログ', cells: [T, F, F, '30日', T] },
      { name: '組織データのエクスポート', cells: [T, T, T, T, T] },
      { name: '自社の暗号鍵（KMS）', cells: [F, F, F, F, T] },
    ],
  },
  {
    group: 'プラン',
    rows: [
      {
        name: '動作環境',
        cells: [
          '自社サーバー',
          'OpenLIT Cloud（米国）',
          'OpenLIT Cloud（米国）',
          'OpenLIT Cloud（米国）',
          'Cloudまたは自社',
        ],
      },
      { name: 'シート', cells: ['無制限', '1', '5', '無制限', '個別に取り決め'] },
      { name: 'プロジェクト', cells: ['無制限', '2', '10', '無制限', '無制限'] },
      { name: 'データソース', cells: ['無制限', '2', '10', '無制限', '無制限'] },
      {
        name: '追跡するトークン（月）',
        cells: [
          '無制限',
          '5,000万まで',
          '2億まで、超過は100万あたり$0.30',
          '10億まで、超過は100万あたり$0.20',
          '個別に取り決め',
        ],
      },
      {
        name: 'データの保存期間',
        cells: ['自由に設定', '7日', '14日', '30日', '個別に取り決め'],
      },
      {
        name: 'サポート',
        cells: ['コミュニティ', 'コミュニティ', 'メール', '優先', '専任、SLA付き'],
      },
    ],
  },
]

export const PRICING_FAQ: PricingFaqItem[] = [
  {
    q: 'OpenLITの料金は？',
    a: 'セルフホスト版は、自社サーバーで無料で使えます。OpenLIT Cloudは、Freeが$0、Proが月額$49、Maxが月額$199です。Enterpriseは個別見積もりで、OpenLITによるホストと自社サーバーのどちらも選べます。',
  },
  {
    q: 'Cloudとセルフホストの違いは？',
    a: 'セルフホストは自社サーバーで動き、運用も自社で行います。CloudはOpenLITが運用し、ROI、AIアシスタント、トピック、改善提案、アラートなどが加わります。Enterpriseなら、ライセンスキーでこれらの機能を自社サーバーでも使えます。',
  },
  {
    q: '無料のセルフホスト版に制限はありますか？',
    a: '試用版ではなく、利用量の制限もありません。ゲートウェイ、エクスプローラー、ダッシュボード、評価、実験、データセット、ツールキットに加え、シングルサインオン、SCIM、ロール、監査ログを含みます。',
  },
  {
    q: 'CloudまたはEnterpriseが必要な機能は？',
    a: 'ROI、AIアシスタント、トピック、改善提案、アラート、GitHubアプリ、SigNoz・GreptimeDB・PostHogのストア、そして組織のスコアライブラリ、マスキング、ベースラインの保護、リリースレビューといった組織向けの管理機能です。',
  },
  {
    q: 'Free、Pro、Maxの違いは？',
    a: 'Freeはエンジニア1人向けです。1シート、月5,000万トークンまでの追跡、データ保存7日間で、各上限は小さめです。Proは5シート、2億トークンまで、データ保存14日間で、オートパイロット、トピック、シングルサインオン、Slack、Microsoft Teams、GitHubアプリが加わります。Maxはシート無制限、10億トークンまで、データ保存30日間で、SCIM、カスタムロール、監査ログ、組織向けの管理機能が加わります。すべての上限は表にまとめています。',
  },
  {
    q: 'どのトークンが数えられますか？',
    a: 'トレースに含まれる全AI呼び出しの、入力、出力、キャッシュ書き込みのトークンです。データソースは問わず、OpenLITのストアにあっても自社のストアにあっても対象です。キャッシュの読み取りは数えません。月5,000万トークンは、エンジニア1人がコーディングエージェントを1日3時間使う量に相当します。',
  },
  {
    q: '上限に達するとどうなりますか？',
    a: 'Freeでは、1か月の予告期間の後、5,000万トークンを超えると翌月またはアップグレードまで処理を一時停止します。収集済みのデータは引き続き閲覧できます。ProとMaxでは、プランの上限を超えたトークンに100万あたり$0.30または$0.20がかかり、設定した月の上限額までとなります。Proの初期値は$150で、ここでMaxと同額になるためMaxをご案内します。Maxの初期値はプラン料金の2倍です。シートやプロジェクトなど、ほかの上限を増やすにはアップグレードが必要です。下位プランに変更すると、そのプランの保存期間より古いデータは削除されます。',
  },
  {
    q: 'AIアシスタントの利用量はどう数えますか？',
    a: 'トークンで数えるため、長い質問は実際にかかった分だけ加算されます。Freeは月100万トークン、Proは月2,000万トークン、Maxは無制限です。',
  },
  {
    q: 'OpenLIT Cloudの公開はいつですか？',
    a: '近日中です。ウェイトリストに登録すると、公開日にお知らせします。',
  },
  {
    q: 'アシスタントを使うには自社のAIプロバイダーが必要ですか？',
    a: 'はい。Cloudでも自社サーバーでも、アシスタントは接続したAIプロバイダーで動くため、モデル呼び出しは自社のアカウントに請求されます。OpenLITのMCPサーバーを通じて、普段お使いのAIツールからOpenLITを使うこともできます。',
  },
  {
    q: 'データはどこに保管されますか？',
    a: 'OpenLITはデータソースを通じてテレメトリを保存場所で読み取り、外にコピーしません。OpenLIT Cloudは現在、米国で動いています。セルフホストの場合、すべて自社サーバーに残ります。',
  },
  {
    q: 'シングルサインオンは追加料金ですか？',
    a: 'Cloudでは、シングルサインオン（OIDC、SAML）はProから、SCIM、カスタムロール、監査ログはMaxから利用できます。無料のセルフホスト版には、すべて含まれています。',
  },
]
