import type { CONTACT as En_CONTACT } from '@/data/contact'

/** /ja/contact. Same shape as data/contact.ts. */
export const CONTACT: typeof En_CONTACT = {
  title: 'OpenLITへのお問い合わせ',
  description:
    '製品に関する質問、セキュリティの報告、取材のご依頼はcontact@openlit.ioへ。本社はインドのニューデリーです。セルフホストの開始に営業との商談は不要です。',
  schemaDescription:
    'contact@openlit.ioまでメールでご連絡ください。OpenLITの本社はインドのニューデリーです。',
  crumbs: { home: 'ホーム', page: 'お問い合わせ' },
  h1: 'お問い合わせ',
  intro: [
    'メールは',
    { text: 'contact@openlit.io', href: 'mailto:contact@openlit.io' },
    'までお送りください。OpenLITの本社はインドのデリー準州ニューデリーです。電話番号は公開していません。受信メールは、OpenLITを開発しているメンバーが読んでいます。',
  ],
  sections: [
    {
      title: 'メールに書いていただきたいこと',
      blocks: [
        {
          p: [
            'エージェントで実現したいこと、お使いのSDKやコーディングエージェント、セルフホストかどうかをお知らせください。不具合の場合は、OpenLITのバージョン、デプロイ方法（Docker ComposeまたはHelm）、シークレットを取り除いたトレースやログの抜粋を添えてください。',
          ],
        },
      ],
    },
    {
      title: 'セキュリティ',
      blocks: [
        {
          p: [
            '脆弱性は、公開のissueではなく',
            {
              text: 'GitHubのセキュリティポリシー',
              href: 'https://github.com/openlit/openlit/blob/main/SECURITY.md',
            },
            'に沿ってご報告ください。使用中のAPIキー、Vaultのシークレット、顧客のプロンプトはメールに書かないでください。',
          ],
        },
      ],
    },
    {
      title: 'メールなしで始める',
      blocks: [
        {
          p: [
            'お問い合わせなしで始められます。セルフホスト版はApache 2.0ライセンスで無料です。ローカルサンドボックスの説明は',
            { text: '/ja/sandbox', href: '/sandbox' },
            'にあります。APIキーは、ご自身のOpenLITの画面で「Settings → API Keys」から作成できます。料金は',
            { text: '料金ページ', href: '/pricing' },
            'を、CLIのインストール方法は',
            { text: 'CLIのドキュメント', href: 'https://docs.openlit.io/latest/cli/installation' },
            'をご覧ください。',
          ],
        },
      ],
    },
    {
      title: 'そのほかの窓口',
      blocks: [
        {
          className: 'leading-relaxed',
          p: [
            'コードは',
            { text: 'GitHub', href: 'https://github.com/openlit/openlit' },
            '、コミュニティのチャットは',
            { text: 'Discord', href: 'https://discord.com/invite/RbNPvG54' },
            '、会社の最新情報は',
            { text: 'LinkedIn', href: 'https://www.linkedin.com/company/openlit/' },
            'にあります。ドキュメントは',
            { text: 'docs.openlit.io', href: 'https://docs.openlit.io/latest/overview' },
            'からご覧ください。',
          ],
        },
      ],
    },
  ],
}
