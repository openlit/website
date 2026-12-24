import type { Competitor, CompetitorCopy } from '@/data/comparisons'

/**
 * The /compare pages in Japanese (/ja/compare/<slug>), keyed by slug. Same
 * shape and same facts as data/comparisons.ts: every category and feature row
 * in the same order. Product and company names stay as they are.
 */

/** Rows several comparisons share, in Japanese. */
const ROWS = {
  license: 'ライセンス',
  selfHost: 'セルフホスト',
  cloud: 'マネージドクラウド',
  tokens: 'トークン使用量の追跡',
  cost: 'リクエストごとのコスト',
  runCost: 'エージェント実行ごとのコスト',
  roi: 'エージェントごとのROI（コストと成果の価値の対比）',
  savings: '削減額の順に並ぶ改善提案',
  pricing: 'モデル単価のカスタム設定',
  latency: 'レイテンシー / p95メトリクス',
  logging: 'プロンプトと応答のログ',
  sdk60: '60以上のLLM、フレームワーク、ベクトルDBをSDKで自動計装',
  broad: '幅広いLLM / フレームワークの自動計装',
  stores: '既存のストアで動作（ClickHouse、Tempo、Prometheus、Loki）',
  gateway: '予算、キャッシュ、フォールバック付きのゲートウェイ',
  prompts: 'プロンプト管理（バージョン管理）',
  agentView: 'エージェントのグラフ表示と会話表示',
  evals: '評価',
  judge: '評価（LLM-as-a-judge）',
  experiments: '実験とデータセット',
  orgs: '組織管理',
  grafana: 'Grafanaダッシュボードのインポート',
  freeTier: '無料のセルフホスト枠',
  free: '無料でセルフホスト',
}

const CAT = {
  cost: 'コストとROI',
  deploy: 'デプロイ',
  tracing: 'トレース',
  gateway: 'ゲートウェイ',
  quality: '品質',
  teams: 'チーム',
}

const PER_TRACE = 'トレース単位'
const CLOUD_ENT = 'CloudとEnterprise'
const WAITLIST = 'ウェイトリスト受付中'
const PRESETS = 'プリセット42種類'

export const COMPETITOR_WORDS: Record<string, CompetitorCopy> = {
  'openlit-vs-langfuse': {
    name: 'Langfuse',
    tagline: 'OpenLITとLangfuseの比較',
    description:
      'OpenLITとLangfuseの比較。どちらも無料でセルフホストできます。OpenLITはエージェントごとのコストとROI、ゲートウェイ、ガードレール、実験も備えます。機能の違いと選び方を紹介します。',
    heroHeadline: 'OpenLITとLangfuseの比較：エージェントごとのROIがわかるLangfuseの代替',
    heroSubheadline:
      'どちらもLLMアプリのトレースと評価ができ、無料でセルフホストできます。Langfuseの中心は、トレース、プロンプト、アノテーションです。OpenLITはエージェントの実行ごとに金額を算出し、生まれた成果に結び付けてエージェントごとのROIを示します。ゲートウェイ、評価、実験、データセットも内蔵しています。以下で詳しく比較します。',
    features: [
      {
        category: CAT.cost,
        features: [
          { name: ROWS.cost, openlit: true, competitor: true },
          { name: ROWS.runCost, openlit: true, competitor: PER_TRACE },
          { name: ROWS.roi, openlit: true, competitor: false },
          { name: ROWS.savings, openlit: CLOUD_ENT, competitor: false },
          { name: ROWS.pricing, openlit: true, competitor: false },
        ],
      },
      {
        category: CAT.deploy,
        features: [
          { name: ROWS.license, openlit: 'Apache 2.0', competitor: 'MIT（コア）+ EE（企業向け）' },
          { name: ROWS.selfHost, openlit: true, competitor: true },
          { name: ROWS.cloud, openlit: WAITLIST, competitor: true },
          { name: ROWS.stores, openlit: true, competitor: false },
        ],
      },
      {
        category: CAT.tracing,
        features: [
          { name: ROWS.tokens, openlit: true, competitor: true },
          { name: ROWS.latency, openlit: true, competitor: true },
          { name: ROWS.logging, openlit: true, competitor: true },
          { name: 'ストリーミング対応', openlit: true, competitor: true },
          {
            name: ROWS.sdk60,
            openlit: true,
            competitor: 'サードパーティのSDKまたは手動の計装が必要',
          },
        ],
      },
      {
        category: CAT.gateway,
        features: [
          { name: ROWS.gateway, openlit: true, competitor: false },
          { name: 'ガードレール', openlit: 'ゲートウェイに内蔵', competitor: false },
        ],
      },
      {
        category: CAT.quality,
        features: [
          { name: ROWS.prompts, openlit: true, competitor: true },
          { name: ROWS.evals, openlit: PRESETS, competitor: true },
          { name: ROWS.experiments, openlit: true, competitor: true },
        ],
      },
      {
        category: CAT.teams,
        features: [
          { name: ROWS.orgs, openlit: true, competitor: true },
          { name: ROWS.grafana, openlit: true, competitor: false },
        ],
      },
    ],
    summary: {
      chooseOpenlit: [
        'トレース単位のコストだけでなく、エージェント実行ごとのコストとエージェントごとのROIを知りたい',
        'ClickHouse、Tempo、Prometheus、Lokiにあるテレメトリを、その場所のまま読み取りたい',
        '予算、キャッシュ、フォールバック、ガードレールを備えたゲートウェイを、トレースと並べて使いたい',
        '評価、実験、データセットを無料のセルフホスト版で使いたい',
      ],
      chooseCompetitor: [
        '今日登録できるマネージドクラウドを使いたい（OpenLIT Cloudはウェイトリスト受付中）',
        '業務の中心が、人によるアノテーション、ラベル付け、フィードバックのループにある',
      ],
    },
  },
  'openlit-vs-helicone': {
    name: 'Helicone',
    tagline: 'OpenLITとHeliconeの比較',
    description:
      'OpenLITとHeliconeの比較。エージェントごとのコストとROI、評価、実験を備えたHeliconeの代替です。SDK方式でプロキシは不要、セルフホストは無料。選び方を紹介します。',
    heroHeadline: 'OpenLITとHeliconeの比較：エージェントの実行ごとに金額がわかるHeliconeの代替',
    heroSubheadline:
      'Heliconeは、通過するリクエストを記録するゲートウェイです。OpenLITは、SDK、自前のゲートウェイ、または運用中のストアから、呼び出しとエージェント実行ごとの金額を算出し、各実行を成果に結び付けてエージェントごとのROIを示します。以下で詳しく比較します。',
    features: [
      {
        category: CAT.deploy,
        features: [
          { name: ROWS.license, openlit: 'Apache 2.0', competitor: 'Apache 2.0' },
          { name: ROWS.selfHost, openlit: true, competitor: true },
          { name: 'プロキシなしで動作', openlit: true, competitor: false },
          { name: 'SDKによる計装', openlit: true, competitor: false },
          { name: ROWS.stores, openlit: true, competitor: false },
        ],
      },
      {
        category: CAT.cost,
        features: [
          { name: ROWS.cost, openlit: true, competitor: true },
          {
            name: ROWS.runCost,
            openlit: true,
            competitor: 'リクエストまたはセッション単位',
          },
          { name: ROWS.roi, openlit: true, competitor: false },
          { name: ROWS.savings, openlit: CLOUD_ENT, competitor: false },
          { name: ROWS.pricing, openlit: true, competitor: false },
        ],
      },
      {
        category: CAT.tracing,
        features: [
          { name: ROWS.tokens, openlit: true, competitor: true },
          { name: ROWS.latency, openlit: true, competitor: true },
          { name: ROWS.logging, openlit: true, competitor: true },
          { name: ROWS.sdk60, openlit: true, competitor: 'OpenAI互換エンドポイントのみ' },
        ],
      },
      {
        category: CAT.gateway,
        features: [
          { name: 'OpenAI・Anthropic互換のゲートウェイ', openlit: true, competitor: true },
          { name: 'リクエストのキャッシュ', openlit: true, competitor: true },
          { name: 'レート制限とキー管理', openlit: true, competitor: true },
        ],
      },
      {
        category: CAT.quality,
        features: [
          { name: ROWS.prompts, openlit: true, competitor: true },
          { name: ROWS.evals, openlit: PRESETS, competitor: '基本機能のみ' },
        ],
      },
      {
        category: CAT.teams,
        features: [
          { name: ROWS.orgs, openlit: true, competitor: true },
          { name: ROWS.grafana, openlit: true, competitor: false },
        ],
      },
    ],
    summary: {
      chooseOpenlit: [
        'リクエストごとのコストだけでなく、エージェント実行ごとのコストとエージェントごとのROIが必要',
        'すべての呼び出しをプロキシに通さずに測りたい',
        'OpenAI互換ではないAPI（AnthropicのネイティブSDK、Bedrock、Vertex AIなど）を使っている',
        '評価、実験、データセットをコストのデータと並べて使いたい',
        'ClickHouse、Tempo、Prometheus、Lokiに保存済みのテレメトリを読み取りたい',
      ],
      chooseCompetitor: [
        '必要なのは、プロバイダーのベースURLを変えるだけで導入でき、リクエストを記録するゲートウェイだけ',
        'チームのトラフィックをすでにHelicone経由にしている',
        '自社で運用せず、ホスト型のゲートウェイを使いたい',
      ],
    },
  },
  'openlit-vs-langsmith': {
    name: 'LangSmith',
    tagline: 'OpenLITとLangSmithの比較',
    description:
      'OpenLITとLangSmithの比較。セルフホストでき、Apache 2.0ライセンスのLangSmithの代替です。トレース、エージェントごとのコストとROI、評価、プロンプト管理、料金、ロックインを比べます。',
    heroHeadline:
      'OpenLITとLangSmithの比較：エージェントごとのROIがわかる、セルフホストできるLangSmithの代替',
    heroSubheadline:
      'LangSmithは、LangChainが提供するプロプライエタリなトレース・評価プラットフォームです。OpenLITはどのフレームワークやプロバイダーでも動き、Apache 2.0ライセンスのもと無料でセルフホストでき、エージェント実行ごとのコストと見返りを示します。以下で詳しく比較します。',
    features: [
      {
        category: CAT.deploy,
        features: [
          { name: ROWS.license, openlit: 'Apache 2.0', competitor: 'プロプライエタリ' },
          { name: ROWS.selfHost, openlit: true, competitor: 'Enterpriseプランのみ' },
          {
            name: 'フレームワークに依存しない',
            openlit: true,
            competitor: 'LangChainはネイティブ対応、ほかはSDK経由',
          },
          { name: ROWS.stores, openlit: true, competitor: false },
        ],
      },
      {
        category: CAT.cost,
        features: [
          { name: ROWS.cost, openlit: true, competitor: true },
          { name: ROWS.runCost, openlit: true, competitor: PER_TRACE },
          { name: ROWS.roi, openlit: true, competitor: false },
          { name: ROWS.savings, openlit: CLOUD_ENT, competitor: false },
          { name: ROWS.pricing, openlit: true, competitor: false },
        ],
      },
      {
        category: CAT.tracing,
        features: [
          { name: ROWS.tokens, openlit: true, competitor: true },
          { name: ROWS.latency, openlit: true, competitor: true },
          { name: ROWS.logging, openlit: true, competitor: true },
          { name: ROWS.sdk60, openlit: true, competitor: '主にLangChainのラッパー経由' },
        ],
      },
      {
        category: CAT.quality,
        features: [
          { name: ROWS.prompts, openlit: true, competitor: true },
          { name: ROWS.evals, openlit: PRESETS, competitor: true },
          {
            name: 'プロンプトのプレイグラウンド',
            openlit: '最大4モデルを並べて比較',
            competitor: true,
          },
          { name: '評価用データセットの管理', openlit: true, competitor: true },
          { name: ROWS.gateway, openlit: true, competitor: false },
        ],
      },
      {
        category: '料金',
        features: [
          {
            name: '無料枠',
            openlit: 'トレース無制限（セルフホスト）',
            competitor: '月5,000トレース',
          },
          { name: 'クレジットカードなしで開始', openlit: true, competitor: false },
          { name: ROWS.freeTier, openlit: true, competitor: false },
          {
            name: 'データの所有権',
            openlit: '完全に自社（セルフホスト）',
            competitor: 'LangChainのクラウド',
          },
        ],
      },
    ],
    summary: {
      chooseOpenlit: [
        'LangChainを使っておらず、どのフレームワークやプロバイダーでも動くトレースがほしい',
        'データのプライバシー、コンプライアンス、コスト管理のために、Enterpriseプランなしでセルフホストしたい',
        'AIの見返りを財務に示すために、エージェント実行ごとのコストとエージェントごとのROIが必要',
        'セルフホストのインフラで、ライセンス費用なしにトレースを無制限に使いたい',
        'ClickHouse、Tempo、Prometheus、Lokiに保存済みのテレメトリを読み取りたい',
      ],
      chooseCompetitor: [
        'エージェントをLangChainやLangGraphで作っていて、フレームワーク側で設定されるトレースを使いたい',
        '作っているLangChainアプリに、LangSmithのプロンプトのプレイグラウンドとデータセットを使いたい',
        '自社でプラットフォームを運用せず、マネージドクラウドを使いたい',
      ],
    },
  },
  'openlit-vs-datadog': {
    name: 'Datadog LLM Observability',
    tagline: 'OpenLITとDatadog LLM Observabilityの比較',
    description:
      'OpenLITとDatadog LLM Observabilityの比較。エージェントの実行ごとの金額とエージェントごとのROIがわかり、評価とガードレールも使えます。Apache 2.0で無料でセルフホスト。選び方を紹介します。',
    heroHeadline:
      'OpenLITとDatadogの比較：エージェントごとのROIがわかるDatadog LLM Observabilityの代替',
    heroSubheadline:
      'Datadogは汎用のオブザーバビリティプラットフォームで、LLMの監視はDatadogの導入を前提とした有料アドオンです。OpenLITはAIのコストとROIのために作られました。エージェントの実行ごとに金額を算出し、エージェントごとのROIを示し、無料でセルフホストできます。以下で詳しく比較します。',
    features: [
      {
        category: CAT.deploy,
        features: [
          { name: ROWS.license, openlit: 'Apache 2.0', competitor: 'プロプライエタリ' },
          { name: ROWS.selfHost, openlit: true, competitor: false },
          { name: 'AIのコストとROIに特化', openlit: true, competitor: false },
          { name: ROWS.freeTier, openlit: true, competitor: false },
          { name: ROWS.stores, openlit: true, competitor: false },
        ],
      },
      {
        category: CAT.cost,
        features: [
          { name: ROWS.cost, openlit: true, competitor: true },
          { name: ROWS.runCost, openlit: true, competitor: PER_TRACE },
          { name: ROWS.roi, openlit: true, competitor: false },
          { name: ROWS.savings, openlit: CLOUD_ENT, competitor: false },
          { name: ROWS.pricing, openlit: true, competitor: false },
        ],
      },
      {
        category: CAT.tracing,
        features: [
          { name: ROWS.tokens, openlit: true, competitor: true },
          { name: ROWS.latency, openlit: true, competitor: true },
          { name: ROWS.logging, openlit: true, competitor: true },
          {
            name: ROWS.sdk60,
            openlit: true,
            competitor: 'ネイティブ対応のLLMプロバイダーは限定的',
          },
        ],
      },
      {
        category: '品質と制御',
        features: [
          { name: ROWS.prompts, openlit: true, competitor: false },
          { name: ROWS.evals, openlit: PRESETS, competitor: '基本機能（LLM-as-judge）' },
          { name: ROWS.gateway, openlit: true, competitor: false },
          {
            name: 'すぐ使えるAIコストのダッシュボード',
            openlit: true,
            competitor: '設定 / アドオンが必要',
          },
          {
            name: 'インフラ + APM + LLMオブザーバビリティの統合',
            openlit: false,
            competitor: true,
          },
        ],
      },
      {
        category: '料金',
        features: [
          { name: ROWS.free, openlit: true, competitor: false },
          { name: 'ホスト単位のエージェント料金なし', openlit: true, competitor: false },
          { name: '従量課金なし（セルフホスト）', openlit: true, competitor: false },
          {
            name: 'LLMオブザーバビリティの費用',
            openlit: '$0（セルフホスト）',
            competitor: 'Datadogの契約に加えて従量課金の有料アドオン',
          },
        ],
      },
    ],
    summary: {
      chooseOpenlit: [
        '汎用のAPMプラットフォームに費用をかけずに、エージェントごとのAIコストとROIを知りたい',
        'データのプライバシーやコンプライアンスのため、またはホスト単位の料金や従量料金を避けるためにセルフホストしたい',
        'プロンプト、評価、実験、ゲートウェイを、コストのデータと同じ製品で使いたい',
        'ベンダー契約なしで運用し続けられる、Apache 2.0のプラットフォームがほしい',
        'ClickHouse、Tempo、Prometheus、Lokiに保存済みのテレメトリを読み取りたい',
      ],
      chooseCompetitor: [
        'すでにDatadogを契約していて、LLMのトレースをAPM、ログ、インフラと同じアカウントで見たい',
        'SOC 2とHIPAAに対応し、サポート契約のあるホスト型ベンダーが必要',
        'LLM、APM、インフラ、ログのアラートを、既存の1つのプラットフォームにまとめたい',
      ],
    },
  },
  'openlit-vs-arize-phoenix': {
    name: 'Arize Phoenix',
    tagline: 'OpenLITとArize Phoenixの比較',
    description:
      'OpenLITとArize Phoenixの比較。Apache 2.0ライセンスのPhoenixの代替です。セルフホストのトレース、エージェントごとのコストとROI、評価、プロンプト、ガードレール、ゲートウェイを備えます。',
    heroHeadline:
      'OpenLITとArize Phoenixの比較：エージェントごとのコストとROIがわかるPhoenixの代替',
    heroSubheadline:
      'どちらもLLMアプリのトレースと評価ができ、セルフホストできます。OpenLITはApache 2.0ライセンスで、エージェントの実行ごとに金額を算出してエージェントごとのROIを示し、ゲートウェイ、実験、データセットも備えます。PhoenixはElastic License 2.0で、OpenInferenceのトレースと評価ワークフローが中心です。以下で詳しく比較します。',
    features: [
      {
        category: CAT.deploy,
        features: [
          { name: ROWS.license, openlit: 'Apache 2.0', competitor: 'Elastic License 2.0' },
          { name: ROWS.selfHost, openlit: true, competitor: true },
          { name: ROWS.cloud, openlit: WAITLIST, competitor: true },
          { name: ROWS.stores, openlit: true, competitor: false },
        ],
      },
      {
        category: CAT.cost,
        features: [
          { name: ROWS.cost, openlit: true, competitor: true },
          { name: ROWS.runCost, openlit: true, competitor: PER_TRACE },
          { name: ROWS.roi, openlit: true, competitor: false },
          { name: ROWS.savings, openlit: CLOUD_ENT, competitor: false },
        ],
      },
      {
        category: CAT.tracing,
        features: [
          { name: ROWS.tokens, openlit: true, competitor: true },
          { name: ROWS.latency, openlit: true, competitor: true },
          { name: ROWS.logging, openlit: true, competitor: true },
          { name: ROWS.broad, openlit: true, competitor: true },
          { name: ROWS.agentView, openlit: true, competitor: 'トレース経由' },
        ],
      },
      {
        category: CAT.quality,
        features: [
          { name: ROWS.prompts, openlit: true, competitor: '評価 / プレイグラウンド中心' },
          { name: ROWS.judge, openlit: true, competitor: true },
          { name: ROWS.experiments, openlit: true, competitor: true },
          { name: ROWS.gateway, openlit: true, competitor: false },
        ],
      },
    ],
    summary: {
      chooseOpenlit: [
        'コンプライアンスや再配布のために、Elastic License 2.0ではなくApache 2.0が必要',
        'トレースと評価スコアだけでなく、エージェント実行ごとのコストとエージェントごとのROIが必要',
        '予算、キャッシュ、ガードレールを備えたゲートウェイを同じ製品で使いたい',
        'ClickHouse、Tempo、Prometheus、Lokiに保存済みのテレメトリを読み取りたい',
      ],
      chooseCompetitor: [
        '法務がElastic License 2.0を承認でき、Phoenixのトレースと評価ツールを使いたい',
        '業務の中心がOpenInferenceと、Phoenixのノートブックや評価実験にある',
        '機械学習モデルの監視にすでにArizeを使っている',
      ],
    },
  },
  'openlit-vs-comet-opik': {
    name: 'Comet Opik',
    tagline: 'OpenLITとComet Opikの比較',
    description:
      'OpenLITとComet Opikの比較。どちらもApache 2.0のエージェント向けプラットフォームです。OpenLITはエージェントごとのコストとROIに加え、ゲートウェイに予算、キャッシュ、ガードレールを備えます。',
    heroHeadline: 'OpenLITとComet Opikの比較：エージェントごとのコストとROIがわかるOpikの代替',
    heroSubheadline:
      'Opikは、機械学習の実験管理を手がけるCometによる、LLMのトレースと評価のためのApache 2.0プロジェクトです。OpenLITも同じくApache 2.0でセルフホストできます。中心にあるのはエージェント実行ごとのコストとエージェントごとのROIで、予算、キャッシュ、ガードレールを適用するゲートウェイも備えます。以下で詳しく比較します。',
    features: [
      {
        category: CAT.deploy,
        features: [
          { name: ROWS.license, openlit: 'Apache 2.0', competitor: 'Apache 2.0' },
          { name: ROWS.selfHost, openlit: true, competitor: true },
          { name: ROWS.cloud, openlit: WAITLIST, competitor: true },
          { name: ROWS.stores, openlit: true, competitor: false },
        ],
      },
      {
        category: CAT.cost,
        features: [
          { name: ROWS.cost, openlit: true, competitor: true },
          { name: ROWS.runCost, openlit: true, competitor: PER_TRACE },
          { name: ROWS.roi, openlit: true, competitor: false },
          { name: ROWS.savings, openlit: CLOUD_ENT, competitor: false },
        ],
      },
      {
        category: CAT.tracing,
        features: [
          { name: ROWS.tokens, openlit: true, competitor: true },
          { name: ROWS.latency, openlit: true, competitor: true },
          { name: ROWS.logging, openlit: true, competitor: true },
          { name: ROWS.broad, openlit: true, competitor: true },
          { name: ROWS.agentView, openlit: true, competitor: 'トレース / 実験経由' },
        ],
      },
      {
        category: CAT.quality,
        features: [
          { name: ROWS.prompts, openlit: true, competitor: true },
          { name: ROWS.judge, openlit: true, competitor: true },
          { name: ROWS.experiments, openlit: true, competitor: true },
        ],
      },
      {
        category: CAT.teams,
        features: [{ name: ROWS.grafana, openlit: true, competitor: false }],
      },
    ],
    summary: {
      chooseOpenlit: [
        'トレースと評価に並べて、エージェント実行ごとのコストとエージェントごとのROIが必要',
        '予算、キャッシュ、フォールバック、ガードレールを備えたゲートウェイを同じ製品で使いたい',
        'ClickHouse、Tempo、Prometheus、Lokiに保存済みのテレメトリを読み取りたい',
        '使っているGrafanaダッシュボードを、AIコストのデータと並べて見たい',
      ],
      chooseCompetitor: [
        '実験管理にすでにComet MLを使っていて、同じアカウントでOpikの評価を使いたい',
        '主に必要なのはトレースと評価で、コストとROIのレポートは不要',
      ],
    },
  },
  'openlit-vs-braintrust': {
    name: 'Braintrust',
    tagline: 'OpenLITとBraintrustの比較',
    description:
      'OpenLITとBraintrustの比較。エージェントの評価、実験、コスト追跡に、エージェントごとのROIが加わったBraintrustの代替です。Apache 2.0ライセンスで、無料でセルフホストできます。',
    heroHeadline:
      'OpenLITとBraintrustの比較：エージェントごとのROIがわかる、セルフホストできるBraintrustの代替',
    heroSubheadline:
      'Braintrustは、プロンプト、データセット、評価実験のためのマネージド製品です。OpenLITは無料でセルフホストできるApache 2.0のプラットフォームで、評価、実験、データセット、プロンプトを、エージェント実行ごとのコストやエージェントごとのROIと並べて扱えます。以下で詳しく比較します。',
    features: [
      {
        category: CAT.deploy,
        features: [
          { name: ROWS.license, openlit: 'Apache 2.0', competitor: '商用 / クラウド優先' },
          { name: ROWS.selfHost, openlit: true, competitor: '限定的 / 商用' },
          { name: ROWS.freeTier, openlit: true, competitor: false },
          { name: ROWS.stores, openlit: true, competitor: false },
        ],
      },
      {
        category: CAT.cost,
        features: [
          { name: ROWS.cost, openlit: true, competitor: true },
          { name: ROWS.runCost, openlit: true, competitor: PER_TRACE },
          { name: ROWS.roi, openlit: true, competitor: false },
          { name: ROWS.savings, openlit: CLOUD_ENT, competitor: false },
        ],
      },
      {
        category: CAT.tracing,
        features: [
          { name: ROWS.tokens, openlit: true, competitor: true },
          { name: ROWS.latency, openlit: true, competitor: true },
          { name: ROWS.logging, openlit: true, competitor: true },
          { name: ROWS.broad, openlit: true, competitor: 'SDK / 連携経由' },
        ],
      },
      {
        category: CAT.quality,
        features: [
          { name: ROWS.prompts, openlit: true, competitor: true },
          { name: ROWS.judge, openlit: true, competitor: true },
          { name: 'データセットと実験', openlit: true, competitor: true },
        ],
      },
      {
        category: '料金とデータ',
        features: [
          { name: ROWS.free, openlit: true, competitor: false },
          {
            name: '自社インフラでのデータ保管',
            openlit: '完全対応（セルフホスト）',
            competitor: '既定はクラウド',
          },
        ],
      },
    ],
    summary: {
      chooseOpenlit: [
        'コンプライアンスやコスト管理のために、セルフホストできるApache 2.0の環境が必要',
        '評価と実験を、エージェント実行ごとのコストやエージェントごとのROIと並べて見たい',
        '予算、キャッシュ、ガードレールを備えたゲートウェイを同じ製品で使いたい',
        'トレース単位のSaaS料金なしで、セルフホストで無制限に使いたい',
      ],
      chooseCompetitor: [
        '評価実験とデータセットのためのマネージドクラウド製品がほしい',
        'セルフホストと寛容なライセンスは必須ではない',
      ],
    },
  },
  'openlit-vs-openllmetry': {
    name: 'OpenLLMetry',
    tagline: 'OpenLITとOpenLLMetryの比較',
    description:
      'OpenLITとOpenLLMetryの比較。OpenLLMetryは計装ライブラリ、OpenLITはエージェントごとのコストとROI、トレース、評価、ガードレールを備えたセルフホストのプラットフォームです。',
    heroHeadline:
      'OpenLITとOpenLLMetryの比較：計装ライブラリにとどまらない、一式そろったプラットフォーム',
    heroSubheadline:
      'OpenLLMetry（Traceloop製）は、自社で運用するバックエンドにLLMのトレースを送る計装ライブラリです。OpenLITは一式そろったセルフホストのプラットフォームです。エージェントの実行ごとに金額を算出し、エージェントごとのROIを示し、UI、評価、実験、プロンプト、ゲートウェイを備えます。OpenLLMetryが送るトレースも受け取れます。以下で詳しく比較します。',
    features: [
      {
        category: '製品の種類',
        features: [
          {
            name: 'カテゴリ',
            openlit: 'AIコスト・ROIプラットフォーム + SDK',
            competitor: '計装ライブラリ',
          },
          { name: ROWS.license, openlit: 'Apache 2.0', competitor: 'Apache 2.0（SDK）' },
          { name: 'セルフホストできる製品UI', openlit: true, competitor: false },
          {
            name: '別途バックエンドが必要',
            openlit: '任意（ストアを内蔵）',
            competitor: true,
          },
        ],
      },
      {
        category: CAT.tracing,
        features: [
          { name: 'LLM呼び出しの自動計装', openlit: true, competitor: true },
          { name: 'スパンのトークン / コスト属性', openlit: true, competitor: true },
          { name: 'トレースUIを内蔵', openlit: true, competitor: false },
          { name: 'ダッシュボードを内蔵', openlit: true, competitor: false },
        ],
      },
      {
        category: 'プラットフォーム機能',
        features: [
          { name: ROWS.runCost, openlit: true, competitor: false },
          { name: ROWS.roi, openlit: true, competitor: false },
          { name: ROWS.judge, openlit: true, competitor: false },
          { name: ROWS.prompts, openlit: true, competitor: false },
          { name: ROWS.gateway, openlit: true, competitor: false },
        ],
      },
      {
        category: '相互運用性',
        features: [
          {
            name: 'OpenLITへのトレース送信',
            openlit: '該当なし（受け取る側）',
            competitor: true,
          },
          { name: ROWS.stores, openlit: true, competitor: '自社のバックエンドに送信' },
        ],
      },
    ],
    summary: {
      chooseOpenlit: [
        'SDKだけでなく、トレース、コスト、評価、プロンプトのためのセルフホストできるUIがほしい',
        'エージェント実行ごとのコストとエージェントごとのROIを、導入してすぐ見たい',
        '計装とバックエンドの両方を含む、1つのApache 2.0プラットフォームがよい',
        'すでにあるOpenLLMetryやほかの計装のトレースを、OpenLITに取り込みたい',
      ],
      chooseCompetitor: [
        '必要なのは計装ライブラリだけで、トレースのバックエンドはすでにある',
        '各サービスの計装をTraceloop/OpenLLMetryに統一している',
        'プロンプト、評価、コストのための製品UIは不要',
      ],
    },
  },
}

/** The questions under a comparison. `license` is the comparison's license row. */
export function COMPARE_FAQ(
  c: Competitor,
  license?: Competitor['features'][number]['features'][number]
) {
  const name = c.name
  const text = (v: boolean | string) =>
    v === true ? '寛容なライセンス' : v === false ? 'プロプライエタリ' : v
  const faq = [
    {
      question: `OpenLITと${name}の違いは何ですか？`,
      answer: c.heroSubheadline.replace(/\s*以下で詳しく比較します。?$/, '').trim(),
    },
    {
      question: `${name}ではなくOpenLITを選ぶべきなのはどんな場合ですか？`,
      answer: `次のような場合はOpenLITが向いています：${c.summary.chooseOpenlit.join('／')}。`,
    },
    {
      question: `OpenLITではなく${name}を選ぶべきなのはどんな場合ですか？`,
      answer: `次のような場合は${name}が向いています：${c.summary.chooseCompetitor.join('／')}。`,
    },
  ]
  if (license) {
    faq.push({
      question: `${name}のライセンスは何ですか？`,
      answer: `${name}：${text(license.competitor)}。${c.openSourceUrl ? `ソース：${c.openSourceUrl} 。` : ''}OpenLIT：${text(license.openlit)}、無料でセルフホスト可能。ソース：https://github.com/openlit/openlit 。`,
    })
  }
  return faq
}
