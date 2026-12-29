import type { ABOUT as En_ABOUT } from '@/data/about'

/** /ja/about-us. Same shape as data/about.ts. */
export const ABOUT: typeof En_ABOUT = {
  meta: {
    title: 'OpenLITについて：AIのコストとROIを測るプラットフォーム',
    description:
      'OpenLITは、AIのコストとその価値をチームに見えるようにします。私たちの歩みとミッション、GitHubでOpenLITを作るコントリビューターを紹介します。',
    keywords: [
      'OpenLIT とは',
      'OpenLIT 会社概要',
      'OpenLIT チーム',
      'OpenLIT コントリビューター',
      'AIエージェント コスト',
      'AI ROI',
    ],
    schemaDescription:
      'OpenLITは、AIのコストとROIを測るプラットフォームです。各AIエージェントのコスト、成果の価値、削減できるところがわかります。',
  },
  crumbs: { home: 'ホーム', page: '会社概要' },
  title: '会社概要',
  hero: {
    line: 'AIの価値を見えるように。',
    pixel: 'OpenLITです',
    sub: 'OpenLITは、AIのコストとROIを測るプラットフォームです。各エージェントのコスト、成果の価値、削減できるところがわかります。チームとコントリビューターのコミュニティが、公開の場で開発しています。',
    play: 'カワウソと釣りをする',
  },
  mission: {
    title: 'ミッション',
    body: 'AIは、ソフトウェアの作り方も、企業のお金の使い方も変えています。エージェントを運用するすべてのチームが、それぞれのコストともたらす価値を、検証できる数字で把握できるようにする。それが私たちのミッションです。',
  },
  story: {
    title: '私たちの歩み',
    chapters: [
      {
        title: '始まり',
        body: 'OpenLITは、トレースもコストも品質もはっきり見えないままAIアプリを出荷する苦労から生まれました。チームは、お金の行き先が見えないままAIに支出していました。',
      },
      {
        title: '作ったもの',
        body: 'モデルを取り巻く1つのプラットフォームです。全呼び出しが通るゲートウェイ、たどれるトレース、品質のための評価と実験、そして実行ごとのコスト。',
      },
      {
        title: 'これから',
        body: 'コストから価値へ。エージェントごとのROI、自動で見つけて検証する削減案、そして自社で運用しないチームのためのOpenLIT Cloudへ進みます。',
      },
    ],
  },
  numbers: {
    title: '数字で見るOpenLIT',
    stars: { label: 'openlit/openlitのGitHubスター', tag: 'スター' },
    contributors: { label: 'コードに貢献した人', tag: 'チーム' },
    downloads: { label: 'SDKのダウンロード数', tag: 'SDK' },
  },
  values: {
    title: '大切にしていること',
    items: [
      {
        title: '検証できる数字',
        body: 'どのコスト、価値、削減額も、元になった実行までたどれます。',
      },
      {
        title: 'データは手元のまま',
        body: 'OpenLITはテレメトリを保存場所で読み取り、外にコピーしません。',
      },
      {
        title: '自社運用は無料',
        body: 'セルフホスト版は自社サーバーで無料。シングルサインオンとロールも含みます。',
      },
      {
        title: '公開の場で開発',
        body: '開発はGitHubで進み、使う人の声で形になります。',
      },
    ],
  },
  contributors: {
    title: '作っている人たち',
    before: '',
    after: 'のコードに貢献した全員を、GitHubからリアルタイムで表示しています。',
    count: (n: string) => `コントリビューター${n}人`,
    tooltip: (login: string, n: string) => `${login} · コントリビューション${n}件`,
    become: 'コントリビューターになる',
    you: '次は？',
    loading: 'コントリビューターを読み込み中',
  },
  join: {
    title: '一緒に作る',
    body: 'OpenLITは、コントリビューターとユーザー、そのフィードバックとともに成長します。バグの修正、連携の追加、次に作るべきものの提案をお待ちしています。',
    contribute: {
      label: 'GitHubで貢献する',
      body: 'バグ修正、連携の追加、ドキュメントの改善。',
    },
    star: { label: 'スターを付ける', body: 'GitHubで新しいリリースを追えます。' },
    docs: { label: 'ドキュメントを読む', body: '導入方法と各機能を確認できます。' },
  },
}
