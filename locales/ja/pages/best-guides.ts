import { titleThatFits, type BestGuideCopy, type GuideToolCopy } from '@/data/best-guides'

/**
 * The buyer's guides in Japanese (/ja/guides/<slug>), and the alternatives
 * table on /ja/compare/<slug>. Same facts as data/best-guides.ts; product,
 * company and model names stay as they are.
 */

const PHOENIX: GuideToolCopy = {
  bestFor: 'ノートブックで使いやすいトレースと評価。Arize AXへの移行も可能',
  license: 'Elastic License 2.0（ソースアベイラブル）',
  selfHost: '可',
  pricing: 'セルフホスト無料。Arize AXは商用',
  summary:
    'Arize Phoenixは、OpenInferenceの計装をもとにしたArizeのAIオブザーバビリティ・評価ツールです。Arize AXは商用のエンタープライズ向けプラットフォームです。',
  strengths: [
    '評価と実験',
    'ノートブックで動き、データサイエンスの作業になじむ',
    '商用のArize AXプラットフォームへ移行できる',
  ],
  limitations: [
    'Elastic License 2.0はOSI承認ライセンスではなく、法務によっては問題になる',
    'GPU監視やシークレット管理は内蔵していない',
  ],
}

/** Keyed by GuideTool.name. */
export const GUIDE_TOOL_WORDS: Record<string, GuideToolCopy> = {
  OpenLIT: {
    bestFor: 'エージェント実行ごとのコストとエージェントごとのROI。無料でセルフホスト',
    license: 'Apache 2.0',
    selfHost: '可（Docker Compose）。無料。',
    pricing: 'セルフホスト無料、Enterpriseはライセンス制、Cloudはウェイトリスト受付中',
    summary:
      'OpenLITは、AIのコストとROIを測るプラットフォームです。LLM呼び出しとエージェント実行ごとに金額を算出し、各実行を生まれた成果に結び付けてエージェントごとのROIを示し、節約できるところを指し示します。トレース、ダッシュボード、ゲートウェイ、評価、実験、データセット、バージョン管理されたプロンプトは、無料のセルフホスト版に含まれます。アラート、コスト削減の提案、AIアシスタントは、OpenLIT CloudとEnterpriseで使えます。',
    strengths: [
      'リクエスト単位のコストだけでなく、エージェント実行ごとのコストとエージェントごとのROIがわかる',
      'ClickHouse、Grafana Tempo、Prometheus、Lokiにあるデータをその場で読み取り、移動は不要',
      'OpenAI・Anthropic互換のエンドポイント、フォールバック、予算、キャッシュ、ガードレールを備えたゲートウェイ',
      '42種類のプリセットを備えた評価、最大4モデルの実験、バージョン管理されたデータセットが無料版で使える',
      'Apache 2.0で、トレース単位の課金なし。全機能をAPIとMCPツールで利用できる',
    ],
    limitations: [
      'OpenLIT Cloudはウェイトリスト受付中で、現在はセルフホストのみ',
      'アラート、コスト削減の提案、AIアシスタントにはCloudまたはEnterpriseが必要',
    ],
  },
  Langfuse: {
    bestFor: 'MITライセンスのトレース、プロンプト管理、評価。マネージドクラウドあり',
    license: 'MIT（コア）+ 商用の企業向け機能',
    selfHost: '可',
    pricing: 'セルフホスト無料。クラウドと企業向け機能は有料',
    summary:
      'Langfuseは、コアがMITライセンスのLLMエンジニアリングプラットフォームです。トレース、プロンプト管理、データセット、評価を備え、セルフホストとクラウドの両方で使えます。',
    strengths: [
      '多くのフレームワークと連携',
      'プロンプト管理、データセット、アノテーションキュー',
      'マネージドクラウドを利用できる',
    ],
    limitations: ['企業向け機能の一部は商用ライセンス', 'GPUやインフラの監視はない'],
  },
  'Arize Phoenix': PHOENIX,
  // The agent guide lists Phoenix under this name.
  'Arize (Phoenix and AX)': PHOENIX,
  LangSmith: {
    bestFor: 'LangChainとLangGraphで開発するチーム',
    license: 'プロプライエタリ',
    selfHost: 'Enterpriseプランのみ',
    pricing: '無料枠のあるSaaS。セルフホストはEnterpriseのみ',
    summary:
      'LangSmithは、LangChainが提供する商用のオブザーバビリティ・評価プラットフォームです。LangChainとLangGraphのエージェントのトレースを内蔵しています。',
    strengths: [
      'LangChainとLangGraphに組み込まれたトレース',
      'トレース、データセット、評価',
      'インフラの運用が不要なマネージドSaaS',
    ],
    limitations: [
      'クローズドソースで、セルフホストにはエンタープライズ契約が必要',
      'ほかのフレームワークではSDKを手動で設定する必要がある',
    ],
  },
  'Comet Opik': {
    bestFor: 'Comet MLのチームによる、Apache 2.0のトレースと評価',
    license: 'Apache 2.0',
    selfHost: '可',
    pricing: 'セルフホスト無料。Cometのマネージドクラウドあり',
    summary:
      'Opikは、CometによるApache 2.0のLLM評価・トレースプラットフォームです。セルフホストとクラウドで使えます。',
    strengths: [
      'Apache 2.0ライセンス',
      '評価、実験、データセット',
      '機械学習の実験管理にCometを使っているチームに合う',
    ],
    limitations: ['インフラとGPUの監視は限定的', 'トレースは独自のバックエンドに保存される'],
  },
  Braintrust: {
    bestFor: 'マネージド製品での評価実験とスコアリング',
    license: 'プロプライエタリ',
    selfHost: 'ハイブリッド / エンタープライズ向けの選択肢あり',
    pricing: '従量課金のマネージドSaaS',
    summary:
      'Braintrustは、実験、スコアリング、プロンプトのプレイグラウンドを軸にした、商用のAI評価・オブザーバビリティプラットフォームです。',
    strengths: ['評価、スコアリング、実験の比較', 'プロンプトのプレイグラウンド', 'マネージドSaaS'],
    limitations: [
      'クローズドソースで、クラウド優先',
      '従量課金のため、トレース量に応じて費用が増えることがある',
    ],
  },
  Helicone: {
    bestFor: 'ベースURLの変更で導入できる、プロキシ型のリクエスト記録とコスト追跡',
    license: 'Apache 2.0',
    selfHost: '可',
    pricing: 'セルフホスト無料。マネージドクラウドあり',
    summary:
      'Heliconeは、Apache 2.0のLLMオブザーバビリティツール兼AIゲートウェイです。アプリとモデルプロバイダーの間にプロキシとして入り、リクエストを記録します。',
    strengths: [
      'プロバイダーのベースURLを1行変えるだけで導入できる',
      'リクエストの記録、キャッシュ、コスト追跡をゲートウェイで行える',
    ],
    limitations: [
      'リクエストの経路にプロキシが入る',
      '複数ステップのエージェントの内部、ツール呼び出し、ベクトルDBは限られた範囲しか見えない',
    ],
  },
  'Datadog LLM Observability': {
    bestFor: 'すでにDatadog APMを契約しているチーム',
    license: 'プロプライエタリのSaaS',
    selfHost: '不可',
    pricing: 'Datadog契約への従量課金アドオン',
    summary:
      'Datadog LLM Observabilityは、Datadog APMをLLMとエージェントのトレースに広げたものです。LLMのテレメトリを、既存のインフラやアプリケーションの監視と並べて見られます。',
    strengths: [
      'LLMのトレースを、既存のAPM、ログ、インフラのデータと関連付けられる',
      'SSO、SOC 2とHIPAAへの準拠、サポート契約',
    ],
    limitations: ['セルフホストできない', '送信するデータ量に応じて費用が増える'],
  },
  MLflow: {
    bestFor: 'すでにMLflowやDatabricksを使っているチーム',
    license: 'Apache 2.0',
    selfHost: '可（Databricksではマネージド）',
    pricing: '無料。Databricksではマネージド',
    summary:
      'MLflowは、Apache 2.0の機械学習ライフサイクルプラットフォームです。MLflow Tracingと生成AIの評価機能により、実験やモデルレジストリに使うツールに、LLMとエージェントのオブザーバビリティが加わります。',
    strengths: [
      'Apache 2.0',
      '従来の機械学習と生成AIの実験を1つのツールで扱える',
      'Databricksのマネージド版を選べる',
    ],
    limitations: [
      'LLMオブザーバビリティは、幅広い機械学習プラットフォームの一部',
      'LLMアプリ向けのGPU監視、ガードレール、シークレット管理はない',
    ],
  },
  'OpenLLMetry (Traceloop)': {
    bestFor: '運用中のトレースバックエンドに送る計装',
    license: 'Apache 2.0（SDK）',
    selfHost: 'SDKのみ。Traceloopプラットフォームは商用',
    pricing: 'SDKは無料。Traceloopプラットフォームは商用',
    summary:
      'OpenLLMetryは、LLMプロバイダーとフレームワーク向けのApache 2.0の計装群で、Traceloopが保守しています。計装ライブラリであり、一式そろったプラットフォームではありません。',
    strengths: ['標準仕様に基づく計装', '多くのトレースバックエンドで使える'],
    limitations: [
      'UI、評価、プロンプト管理、ストレージは内蔵しておらず、バックエンドが必要',
      'Traceloopプラットフォームの機能は商用',
    ],
  },
  'Maxim AI': {
    bestFor: 'リリース前のエージェントのシミュレーションと評価',
    license: 'プロプライエタリ',
    selfHost: 'エンタープライズ向けの選択肢あり',
    pricing: '商用SaaS。エンタープライズ向けの選択肢あり',
    summary:
      'Maxim AIは、エージェントのシミュレーション、評価、本番のオブザーバビリティを組み合わせた商用プラットフォームです。',
    strengths: [
      'リリース前のテストに使えるエージェントのシミュレーション',
      '評価とオブザーバビリティを1つの製品で提供',
    ],
    limitations: ['クローズドソース', '無料のセルフホスト版はない'],
  },
  Galileo: {
    bestFor: '評価指標と実行時のガードレール',
    license: 'プロプライエタリ',
    selfHost: 'エンタープライズ向けの選択肢あり',
    pricing: '商用。営業経由での契約',
    summary:
      'Galileoは、評価指標、エージェントのオブザーバビリティ、実行時のガードレールに重点を置く、商用のAI信頼性プラットフォームです。',
    strengths: ['エージェント向けの評価指標', '実行時のガードレール'],
    limitations: ['クローズドソース', '料金は営業への問い合わせが必要'],
  },
  AgentOps: {
    bestFor: 'エージェントフレームワークのセッションリプレイ',
    license: 'MIT（SDK）',
    selfHost: '限定的',
    pricing: 'ホスト型中心のSaaS。SDKはMIT',
    summary:
      'AgentOpsは、セッションリプレイ、コスト追跡、CrewAIやAutoGenなどのエージェントフレームワークとの連携を備えた、エージェント監視ツールです。',
    strengths: [
      'エージェント向けのセッションリプレイ',
      '主要なエージェントフレームワークですぐに設定できる',
    ],
    limitations: ['中心は評価やゲートウェイではなくセッションリプレイ', 'ホスト型が中心'],
  },
}

const COMMON_CRITERIA: BestGuideCopy['criteria'] = [
  {
    name: 'エージェントのトレースの深さ',
    detail:
      '一連の動き（LLM呼び出し、ツール呼び出し、MCPリクエスト、検索、サブエージェント）をすべて記録できるか。それとも個々のモデルへのリクエストだけか。',
  },
  {
    name: 'エージェント実行ごとのコストとROI',
    detail:
      'リクエスト、ユーザー、モデル、エージェント実行ごとのコストと、モデル単価のカスタム設定。各実行を成果の価値に結び付け、エージェントごとのROIを示すツールもあります。',
  },
  {
    name: '評価',
    detail:
      '本番トレースに対するLLM-as-a-judge、プログラムによるチェック、人によるレビュー。加えて、CIで実行できるオフライン評価。',
  },
  {
    name: '既存のストアで動くか',
    detail:
      'テレメトリを今ある場所で読み取れるか、それとも全トレースを独自のストレージに移す必要があるか。その場で読み取れれば、移行も二重の保存も不要です。',
  },
  {
    name: 'ライセンスとセルフホスト',
    detail:
      '寛容なライセンス（Apache 2.0、MIT）か、ソースアベイラブルやクローズドか。データの保管場所や、規制のある業界のチームに関わります。',
  },
  {
    name: 'プロンプト管理とガードレール',
    detail:
      '再デプロイせずに元に戻せる、バージョン管理されたプロンプト。プロンプトインジェクション、個人情報、安全でない出力に対する実行時のチェック。',
  },
]

export const GUIDE_WORDS: Record<string, BestGuideCopy> = {
  'best-llm-observability-tools': {
    name: 'LLMオブザーバビリティプラットフォーム10選',
    title: 'LLMオブザーバビリティプラットフォーム10選【2026年】',
    description:
      '2026年のLLMオブザーバビリティプラットフォーム10選。OpenLIT、Langfuse、Arize Phoenix、LangSmith、Opikなどを、コスト追跡、評価、セルフホストで比較します。',
    keywords: [
      'LLM オブザーバビリティ 比較',
      'LLM オブザーバビリティ ツール',
      'LLM 可観測性',
      'LLM 監視 ツール',
      'LLM モニタリング ツール 2026',
      'LLM トレース ツール',
      'LLM オブザーバビリティ セルフホスト',
      'Langfuse 代替',
      'LangSmith 代替',
    ],
    shortAnswer:
      '2026年の主要なLLMオブザーバビリティプラットフォームは、OpenLIT、Langfuse、Arize Phoenix、LangSmith、Comet Opik、Braintrust、Helicone、Datadog LLM Observability、MLflow、OpenLLMetryです。無料でセルフホストするならOpenLITかLangfuse、エージェント実行ごとのコストとエージェントごとのROIが必要ならOpenLITを選びます。LangChainを使うチームにはLangSmith、評価を中心にしたマネージドのワークフローにはBraintrust、すでにDatadog APMを使うチームにはDatadog LLM Observabilityが向いています。',
    intro: [
      'LLMオブザーバビリティとは、本番のLLMアプリケーションをトレースし、測定し、評価する取り組みです。対象は、プロンプトと応答、トークン使用量とコスト、レイテンシー、エラー、出力の品質です。アプリが単発のプロンプトから複数ステップのエージェントへ移るにつれ、ツール呼び出し、検索、エージェントの実行全体、そして各実行のコストと成果の対比も対象に含める必要があります。',
      'このリストでは、本番のLLM環境でよく名前が挙がる10のプラットフォームを取り上げます。OpenLITは当社の製品なので、最初に載せています。どのツールにも強みと制約を率直に書き、比較表では全ツールを同じ基準で比べています。',
    ],
    criteria: COMMON_CRITERIA,
    howToChoose: [
      {
        need: '無料、セルフホスト、寛容なライセンス',
        pick: 'OpenLIT（Apache 2.0）またはLangfuse（コアがMIT）',
      },
      { need: 'LangChainやLangGraphで開発している', pick: 'LangSmith' },
      { need: '評価が中心のマネージドSaaS', pick: 'Braintrust' },
      { need: 'すでにDatadogに統一している', pick: 'Datadog LLM Observability' },
      { need: 'エージェント実行ごとのコストとエージェントごとのROI', pick: 'OpenLIT' },
      { need: '1行で導入できるプロキシ型の記録', pick: 'Helicone' },
      { need: 'すでにMLflowやDatabricksを使っている', pick: 'MLflow' },
      {
        need: '運用中のトレースバックエンドに送る計装だけ',
        pick: 'OpenLLMetryまたはOpenLIT SDK',
      },
    ],
    faq: [
      {
        question: '主要なLLMオブザーバビリティプラットフォーム10選は？',
        answer:
          'OpenLIT、Langfuse、Arize Phoenix、LangSmith、Comet Opik、Braintrust、Helicone、Datadog LLM Observability、MLflow、OpenLLMetry（Traceloop）です。どれが合うかは、ライセンス、ホスティング、そしてエージェントのトレース、評価、エージェントごとのコストとROIのどれが必要かで決まります。',
      },
      {
        question: '無料でセルフホストできるLLMオブザーバビリティプラットフォームのおすすめは？',
        answer:
          'OpenLITとLangfuseは、どちらも無料でセルフホストでき、トレース、評価、プロンプト管理を備えています。OpenLITはApache 2.0で、エージェントの実行ごとに金額を算出してエージェントごとのROIを示し、ゲートウェイ、実験、データセットも備えます。Langfuse（コアがMIT）にはマネージドクラウドもあります。Arize PhoenixはElastic License 2.0のソースアベイラブルです。',
      },
      {
        question: 'LLMオブザーバビリティとAPMの違いは？',
        answer:
          'APMは、サービスのレイテンシー、エラー、インフラを追跡します。LLMオブザーバビリティでは、プロンプトと応答、トークン使用量、リクエストごとのコスト、出力品質のスコア、エージェントのツール呼び出しの流れといった、モデル特有の情報が加わります。OpenLITのようなAIコスト・ROIプラットフォームはさらに一歩進み、各実行を成果の価値に結び付けます。',
      },
      {
        question: 'エージェント実行ごとのコストとROIがわかるLLMオブザーバビリティツールは？',
        answer:
          'ここで紹介したツールの多くは、リクエストまたはトレースごとのコストを表示します。OpenLITは、モデルとツールの呼び出しを通してエージェント実行ごとの金額を算出し、生まれた成果に結び付け、エージェント、チーム、顧客ごとのROIを示します。',
      },
      {
        question: '無料のLLMオブザーバビリティプラットフォームはありますか？',
        answer:
          'はい。セルフホストのOpenLITはApache 2.0で無料、トレース単位の料金もありません。Langfuse、Comet Opik、Helicone、MLflowにも無料のセルフホスト版があります。',
      },
    ],
  },
  'best-ai-agent-observability-platforms': {
    name: 'AIエージェントのオブザーバビリティプラットフォーム',
    title: 'AIエージェントのオブザーバビリティプラットフォーム10選【2026年】',
    description:
      '2026年のAIエージェント向けオブザーバビリティプラットフォーム。ツール呼び出し、MCP、複数ステップの実行のトレースと実行ごとのコストで、OpenLIT、LangSmith、Langfuse、Arizeなどを比較します。',
    keywords: [
      'AIエージェント オブザーバビリティ',
      'AIエージェント 監視',
      'AIエージェント モニタリング ツール',
      'AIエージェント 可観測性',
      'エージェント オブザーバビリティ 2026',
      'コーディングエージェント 監視',
      'MCP オブザーバビリティ',
      'エージェント トレース',
      'マルチエージェント 監視',
    ],
    shortAnswer:
      '2026年のおすすめのAIエージェント向けオブザーバビリティプラットフォームは、OpenLIT、LangSmith、Langfuse、Arize（PhoenixとAX）、Braintrust、Maxim AI、Datadog、Comet Opik、Galileo、AgentOpsです。エージェント実行ごとのコストと各エージェントの見返りを、無料のセルフホストで知りたい場合はOpenLITを選びます。Claude CodeやCodexなどのコーディングエージェントのコストも算出できます。LangGraphを使うチームにはLangSmith、評価を中心にするチームにはBraintrustとMaxim、すでにDatadog APMを使う企業にはDatadogが合います。',
    intro: [
      'エージェントのオブザーバビリティは、個々のLLM呼び出しを記録するだけではありません。モデル呼び出し、ツール呼び出し、MCPリクエスト、検索、サブエージェントまで、実行全体をトレースし、コスト、レイテンシー、評価できる成果とともに記録します。だからこそ、エージェントがどこでループしたか、どこで誤ったツールを選んだか、どこでコンテキストを使い切ったか、そしてコストに見合ったかがわかります。',
      '以下では、本番のAIエージェントの監視に使われている10のプラットフォームを、同じ基準で比較します。OpenLITは当社の製品なので、最初に載せています。OpenLITを含む全ツールについて、強みと制約を挙げています。',
    ],
    criteria: [
      {
        name: '一連の動きのトレース',
        detail:
          '最上位のリクエストだけでなく、実行に含まれるLLM呼び出し、ツール呼び出し、MCPリクエスト、検索、サブエージェントを、入れ子のスパンとして記録できること。',
      },
      {
        name: '対応フレームワーク',
        detail:
          'LangGraph、CrewAI、OpenAI Agents SDK、Google ADK、Agno、deepagents、MCPサーバーの自動計装。',
      },
      {
        name: 'コーディングエージェントの監視',
        detail:
          'Claude Code、Codex、Cursorなどのコーディングエージェントのセッション、ツール呼び出し、トークン、コスト。',
      },
      {
        name: 'エージェントの評価',
        detail:
          '実際の実行に対する、LLM-as-a-judgeによる過程と成果の評価。加えて、CIでのリグレッション評価。',
      },
      {
        name: '実行ごとのコストとROI',
        detail:
          'モデルとツールの呼び出しを合計した実行ごとのコストと、生まれた成果の価値。これでエージェントごとのROIがわかります。',
      },
      {
        name: 'ガードレールと制御',
        detail:
          'プロンプトインジェクション、個人情報、安全でないツール使用に対する実行時のチェック。再デプロイなしでプロンプトとルールを変更できること。',
      },
    ],
    howToChoose: [
      { need: 'セルフホスト、フレームワークは問わない', pick: 'OpenLITまたはLangfuse' },
      { need: 'エージェント実行ごとのコストとエージェントごとのROI', pick: 'OpenLIT' },
      { need: 'LangGraphで作ったエージェント', pick: 'LangSmith' },
      { need: 'リリース前にエージェントをシミュレーション', pick: 'Maxim AI' },
      { need: '評価が中心のマネージドなワークフロー', pick: 'Braintrust' },
      {
        need: 'エージェントを既存のAPMと関連付ける',
        pick: 'Datadog、または運用中のTempo、Prometheus、Lokiを読み取るOpenLIT',
      },
    ],
    faq: [
      {
        question: 'エージェントのオブザーバビリティプラットフォームのおすすめは？',
        answer:
          'セルフホストで、各エージェントのコストと見返りも知りたいなら、OpenLITが合います。LLM呼び出し、ツール呼び出し、MCP、複数ステップの実行をトレースし、実行ごとに金額を算出し、エージェントごとのROIを示し、エージェントの評価を実行し、ゲートウェイでガードレールを適用します。LangGraphを使うチームにはLangSmith、評価を中心にするチームにはBraintrust、すでにDatadog APMを使うチームにはDatadogが合います。',
      },
      {
        question: 'エージェントのオブザーバビリティとは？',
        answer:
          'エージェントの実行全体（LLM呼び出し、ツール呼び出し、MCPリクエスト、検索、サブエージェント、コスト、レイテンシー、成果）をトレースして監視し、エージェントが失敗した理由を見つけて直せるようにすることです。',
      },
      {
        question: 'エージェントのオブザーバビリティとLLMオブザーバビリティの違いは？',
        answer:
          'LLMオブザーバビリティは、プロンプト、トークン、レイテンシー、コストといった個々のモデル呼び出しに注目します。エージェントのオブザーバビリティは、多くの呼び出しとツールにまたがる一連の動きと、エージェントが正しい成果に到達したかどうかの評価まで扱います。',
      },
      {
        question: 'Claude CodeやCodexの利用状況を監視するには？',
        answer:
          'OpenLITは、Claude CodeとCodexがすでに出力しているテレメトリを読み取り、セッション、ツール呼び出し、トークンごとに金額を算出します。ユーザーごとの支出もわかります。手順はこちら（英語）：https://openlit.io/blogs/monitor-claude-code-usage-and-cost',
      },
      {
        question:
          '無料でセルフホストできるエージェントのオブザーバビリティプラットフォームはありますか？',
        answer:
          'はい。OpenLIT（Apache 2.0）とLangfuse（コアがMIT）は無料でセルフホストできます。Arize PhoenixはElastic License 2.0のソースアベイラブル、Comet OpikはApache 2.0です。',
      },
    ],
    tools: {
      OpenLIT: {
        bestFor: 'エージェントのコストとROI。フレームワークを問わないトレース、無料のセルフホスト',
      },
    },
  },
  'best-self-hosted-llm-observability-tools': {
    name: 'セルフホストできるLLMオブザーバビリティツール',
    title: 'セルフホストできるLLMオブザーバビリティツール7選【2026年】',
    description:
      '2026年のセルフホストできるLLMオブザーバビリティツール。OpenLIT、Langfuse、Arize Phoenix、Opik、MLflowなどを、ライセンス、デプロイ、コスト追跡で比較します。',
    keywords: [
      'LLM オブザーバビリティ セルフホスト',
      'LLM 監視 セルフホスト',
      'LLM 監視 オンプレミス',
      'AIエージェント 監視 セルフホスト',
      'Apache 2.0 LLM オブザーバビリティ',
      'LLM オブザーバビリティ 無料',
      'Langfuse 代替',
    ],
    shortAnswer:
      '2026年のセルフホストできるおすすめのLLMオブザーバビリティツールは、OpenLIT（Apache 2.0）、Langfuse（コアがMIT）、Arize Phoenix（Elastic License 2.0）、Comet Opik（Apache 2.0）、MLflow（Apache 2.0）、Helicone（Apache 2.0）、OpenLLMetry（Apache 2.0の計装）です。OpenLITはApache 2.0の選択肢で、エージェント実行ごとのコスト、エージェントごとのROI、ゲートウェイ、評価、実験、プロンプトを、1つのセルフホストのプラットフォームにまとめています。',
    intro: [
      'セルフホストのLLMオブザーバビリティなら、プロンプト、応答、トレースを自社のインフラに置いたままにでき、トレース単位の料金を避けられ、後からベンダーを変える自由も残ります。ライセンスも重要です。Apache 2.0とMITはOSI承認ライセンスですが、Elastic License 2.0は制限付きのソースアベイラブルです。',
      'このガイドでは、現在セルフホストで使われている、寛容なライセンスまたはソースアベイラブルのツールを取り上げます。OpenLITは当社の製品なので、最初に載せています。どのツールも同じ基準で比べ、制約も率直に書いています。',
    ],
    criteria: COMMON_CRITERIA,
    howToChoose: [
      {
        need: 'OSI承認ライセンス（Apache 2.0）が必須',
        pick: 'OpenLIT、Opik、またはMLflow',
      },
      { need: 'コアがMITライセンスのマネージドクラウド', pick: 'Langfuse' },
      { need: 'エージェント実行ごとのコストとエージェントごとのROI', pick: 'OpenLIT' },
      {
        need: '運用中のClickHouse、Tempo、Prometheus、Lokiを読み取る',
        pick: 'OpenLIT',
      },
      {
        need: '計装だけ。トレースのバックエンドは既存のもの',
        pick: 'OpenLLMetryまたはOpenLIT SDK',
      },
    ],
    faq: [
      {
        question: 'セルフホストできるLLMオブザーバビリティツールのおすすめは？',
        answer:
          'OpenLITはApache 2.0で、エージェントの実行ごとに金額を算出し、エージェントごとのROIを示します。トレース、ガードレール付きのゲートウェイ、評価、実験、データセット、プロンプト管理も含みます。LangfuseはコアがMITライセンスで、マネージドクラウドもあります。',
      },
      {
        question: 'Arize Phoenixのライセンスは？',
        answer:
          'PhoenixはElastic License 2.0のソースアベイラブルで、これはOSI承認ライセンスではありません。OpenLIT、Opik、MLflowはApache 2.0です。',
      },
      {
        question: 'LLMオブザーバビリティは無料でセルフホストできますか？',
        answer:
          'はい。OpenLITはDocker Composeで無料でセルフホストできます（OpenLITとPostgres、OpenLITにテレメトリを保存する場合はClickHouse）。ライセンスキーもトレース単位の料金もありません。',
      },
      {
        question: '運用中のストアで使える、セルフホストのLLMオブザーバビリティツールは？',
        answer:
          'OpenLITは、ClickHouse、Grafana Tempo、Prometheus、Lokiをその場で読み取るため、何も移動しません。Langfuse、Phoenix、Opikは、トレースを独自のストレージに保存します。',
      },
    ],
  },
}

/** Labels of the "alternatives" roundups (blog posts, English only), by compare slug. */
export const ALTERNATIVES_ROUNDUP_LABEL: Record<string, string> = {
  'openlit-vs-langfuse': 'Langfuseの代替ツール（英語）',
}

/** <title> of a compare page; fits within 60 characters with " | OpenLIT". */
export function COMPARE_TITLE(name: string, hasRoundup: boolean) {
  return titleThatFits(
    hasRoundup
      ? [`OpenLITと${name}を比較（2026年）`, `OpenLITと${name}の比較`]
      : [
          `OpenLITと${name}を比較：${name}の代替（2026年）`,
          `OpenLITと${name}を比較（2026年）`,
          `OpenLITと${name}の比較`,
        ],
    36
  )
}

/** The paragraph above a compare page's alternatives table. */
export function ALTERNATIVES_ANSWER(name: string, others: string[]) {
  return `${name}の主な代替ツールは、OpenLIT、${others.join('、')}です。OpenLITはAIのコストとROIを測るための選択肢で、Apache 2.0のもと無料でセルフホストできます。エージェント実行ごとのコスト、エージェントごとのROI、ゲートウェイ、評価、プロンプト管理を1つのプラットフォームにまとめています。ライセンス、セルフホストできるか、運用中のストアを読み取れるか、コストとROIが必要かトレースだけでよいかで選んでください。`
}
