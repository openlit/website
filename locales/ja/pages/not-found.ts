import type { NOT_FOUND as En_NOT_FOUND } from '@/data/not-found'
import { HOME_DEFINITION } from './home'

/** The 404 page under /ja. Same shape as data/not-found.ts. */
export const NOT_FOUND: typeof En_NOT_FOUND = {
  metaTitle: 'ページが見つかりません | OpenLIT',
  eyebrow: '404 · ページが見つかりません',
  title: { before: 'このページは', marked: '存在しません' },
  body: {
    before: '',
    fallback: 'お探しのページ',
    after:
      'が見つかりませんでした。移動したか、名前が変わった可能性があります。サイト内を検索するか、下のページからお進みください。',
  },
  search: 'サイト内を検索',
  home: 'ホームに戻る',
  popular: '人気のページ',
  site: {
    home: { label: 'ホーム', description: 'OpenLITの概要と仕組み' },
    pricing: { label: '料金', description: '無料のセルフホスト、Enterprise、Cloud' },
    compare: { label: '比較', description: 'OpenLITとLangfuse、LangSmithなどの比較' },
    blogs: { label: 'ブログ', description: 'ガイドと詳しい解説（英語）' },
    videos: { label: '動画', description: 'デモ、講演、ショート動画（英語）' },
  },
  productTitle: 'OpenLITでできること',
  definition: HOME_DEFINITION,
  product: {
    observability: {
      label: 'エージェントのオブザーバビリティ',
      description:
        'LLM呼び出し、ツール、MCP呼び出し、エージェントの各ステップのコストがわかるトレース',
    },
    evals: {
      label: '評価',
      description: 'LLMジャッジ、プログラムによる評価、人のフィードバック',
    },
    guardrails: {
      label: 'ガードレール',
      description: 'プロンプトインジェクション、センシティブな話題、話題制限のチェック',
    },
    prompts: {
      label: 'Prompt Hub',
      description: '変数付きのプロンプトをバージョン管理し、実行時に取得',
    },
    vault: { label: 'Vault', description: 'LLMのAPIキーとシークレットを暗号化して保管' },
    gpu: {
      label: 'GPU監視',
      description: 'NVIDIA、AMD、IntelのGPUメトリクスをAI呼び出しと並べて表示',
    },
  },
  start: {
    title: '2行でトレースを開始',
    body: 'DockerでOpenLITをセルフホストし、SDKでアプリを計装します。',
    quickstart: 'クイックスタート',
  },
}
