import type { GUIDES as En_GUIDES } from '@/data/guides'

/** /ja/guides and /ja/guides/<slug>. Same shape as data/guides.ts. */
export const GUIDES: typeof En_GUIDES = {
  meta: {
    title: 'LLM・エージェントのオブザーバビリティ選定ガイド（2026年）',
    description:
      '2026年のLLMとAIエージェントのオブザーバビリティプラットフォームの選定ガイド。コスト追跡、評価、セルフホスト、ライセンス、料金で比較します。',
    keywords: [
      'LLM オブザーバビリティ ツール おすすめ',
      'AIエージェント オブザーバビリティ',
      'LLM オブザーバビリティ 比較',
      'LLM 監視 セルフホスト',
    ],
  },
  crumbs: { home: 'ホーム', guides: 'ガイド' },
  header: { eyebrow: 'リソース', title: 'ガイド', slugEyebrow: 'ガイド' },
  index: {
    h1: 'LLMとエージェントのオブザーバビリティ選定ガイド',
    sub: 'LLMとAIエージェントのオブザーバビリティプラットフォームを横並びで紹介。ライセンス、セルフホスト、コスト追跡、評価で比較します。',
    pixel: '選定ガイド',
    allGuides: 'すべてのガイド',
    tools: (n: number) => `${n}ツールを比較`,
    updated: '更新',
    categories: {
      label: '種類で絞り込む',
      all: 'すべてのガイド',
      buyer: '選定ガイド',
      howto: '使い方ガイド',
    },
    search: {
      label: 'ガイドを検索',
      placeholder: 'ガイドを検索',
      empty: '該当するガイドがありません。語数を減らすか、別の言葉でお試しください。',
      clear: '検索をクリア',
    },
    howTo: '使い方ガイド（英語）',
    howToLinks: [
      {
        href: '/blogs/monitor-claude-code-usage-and-cost',
        text: 'Claude Codeの利用量とコストを監視する方法',
        note: '（Codex、Cursor、OpenCodeにも対応）',
      },
      {
        href: '/blogs/monitor-ollama-with-opentelemetry',
        text: 'Ollamaを監視する方法',
        note: '（トークン、レイテンシー、GPUメトリクス）',
      },
      {
        href: '/blogs/openlit-openwebui',
        text: 'Open WebUIの監視：トークン使用量、コスト、テレメトリ',
        note: '',
      },
      {
        href: '/blogs/protect-prompt-injection',
        text: 'LLMアプリをプロンプトインジェクションから守る',
        note: '',
      },
    ],
  },
  guide: {
    back: 'ガイド一覧に戻る',
    eyebrow: '選定ガイド',
    updated: '最終更新',
    by: 'OpenLITチーム',
    shortAnswer: '結論',
    glance: '一覧で見る',
    table: '比較表',
    cols: {
      tool: 'ツール',
      license: 'ライセンス',
      selfHost: 'セルフホスト',
      pricing: '料金体系',
    },
    bestFor: '向いている用途：',
    strengths: '強み',
    limitations: '制約',
    license: 'ライセンス：',
    selfHost: 'セルフホスト：',
    website: 'ウェブサイト',
    vs: (name: string) => `OpenLITと${name}の比較`,
    howToChoose: '選び方',
    need: '必要なこと',
    pick: 'おすすめ',
    criteria: '評価基準',
    methodology: (date: string) =>
      `調査方法：${date}時点の各ツールの公開ドキュメント、ライセンス、リポジトリを比較しました。OpenLITは当社の製品です。料金は頻繁に変わるため掲載していません。各社のサイトでご確認ください。誤りを見つけた場合は、contact@openlit.ioまでご連絡ください。`,
    faq: 'よくある質問',
    related: '関連ガイド',
    allComparisons: 'すべての比較',
  },
}
