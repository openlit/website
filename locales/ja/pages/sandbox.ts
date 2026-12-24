import type { SANDBOX as En_SANDBOX } from '@/data/sandbox'

/** /ja/sandbox. Same shape as data/sandbox.ts. */
export const SANDBOX: typeof En_SANDBOX = {
  title: 'OpenLITローカルサンドボックス',
  description:
    '無料のOpenLITサンドボックスをDocker Composeで起動できます。APIキーはローカルの画面で自分で作成。クレジットカードも営業への問い合わせフォームも不要です。',
  schemaName: 'OpenLITローカルサンドボックス',
  schemaDescription:
    'Docker Composeで動く無料のOpenLITサンドボックス。APIキーは自分で作成できます。',
  crumbs: { home: 'ホーム', page: 'サンドボックス' },
  h1: 'ローカルサンドボックス',
  intro: [
    'OpenLITサンドボックスは、手元のマシンで動くセルフホスト版の一式です。Apache 2.0ライセンスで無料で使えます。クレジットカード、ライセンスキー、営業への問い合わせフォームは必要ありません。OpenLIT Cloudはまだ一般公開していないため、今日から始められるテスト環境がこのサンドボックスです。',
  ],
  sections: [
    {
      title: 'Docker Composeを起動する',
      blocks: [
        {
          p: [
            'DockerとDocker Composeが必要です。公開リポジトリをクローンし、リポジトリのルートで一式を起動します。OpenLITのコンテナは、ポート3000で画面を提供し、4317（gRPC）と4318（HTTP）でSDKからのAI呼び出しを受け取ります。トレース、メトリクス、ログはClickHouseに保存されます。プロンプトとシークレットは、手元のコンピューターから出ません。',
          ],
        },
        {
          pre: `git clone https://github.com/openlit/openlit.git
cd openlit
docker compose up -d`,
        },
        {
          p: [
            'Kubernetesの場合は、Helmリポジトリ https://openlit.github.io/helm/ を追加し、',
            { code: 'helm install openlit openlit/openlit' },
            'を実行します。詳しい手順は',
            {
              text: 'インストールのドキュメント',
              href: 'https://docs.openlit.io/latest/openlit/installation',
            },
            'をご覧ください。',
          ],
        },
      ],
    },
    {
      title: 'APIキーを自分で作成する',
      blocks: [
        {
          p: [
            'Composeが正常に起動したら、http://localhost:3000 を開きます。Settings、API Keys、Create API Keyの順に進み、キーに名前を付けて値を保存します。そのデプロイ環境へのリクエストには、キーを',
            { code: 'Authorization: Bearer' },
            'として付けて送信します。Community Editionのキーで、APIキーに対応したエンドポイントを呼び出せます。指定できるスコープ名は、ingest、telemetry、prompts、vault、rule_engine、evaluation、chat、controller、db_configです。プログラムからは',
            { text: '/openapi.json', href: '/openapi.json', raw: true },
            'でこの一覧を取得できます。',
          ],
        },
      ],
    },
    {
      title: 'CLIを入れてトレースを送る',
      blocks: [
        {
          p: [
            '公式CLIは、openlit/openlit tapのHomebrew formulaです。formulaのファイルは',
            {
              text: 'github.com/openlit/homebrew-openlit',
              href: 'https://github.com/openlit/homebrew-openlit/blob/main/Formula/openlit.rb',
            },
            'で公開しています。Linux、Windows、Goでのインストール方法は',
            { text: 'CLIのドキュメント', href: 'https://docs.openlit.io/latest/cli/installation' },
            'をご覧ください。',
          ],
        },
        {
          pre: `brew install openlit/openlit/openlit
openlit configure --endpoint http://127.0.0.1:4318`,
        },
        {
          className: 'leading-relaxed',
          p: [
            'Python、TypeScript、Goのエージェントは、同じ受信先に対して',
            { code: 'openlit.init()' },
            'を呼び出せます。試用が終わったら、同じApache 2.0のビルドをそのまま本番で動かせます。OpenLIT Cloudはまだ公開前ですが、プランと料金は',
            { text: '料金ページ', href: '/pricing' },
            'でご覧いただけます。OSSのサンドボックスは今後も無料です。',
          ],
        },
      ],
    },
  ],
}
