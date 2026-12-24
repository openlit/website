import type { SANDBOX as En_SANDBOX } from '@/data/sandbox'

/** /zh/sandbox. Same shape as data/sandbox.ts. */
export const SANDBOX: typeof En_SANDBOX = {
  title: 'OpenLIT 本地沙盒',
  description:
    '用 Docker Compose 运行免费的 OpenLIT 沙盒，在本地界面里自己创建 API 密钥。无需信用卡，也无需填写销售表单。',
  schemaName: 'OpenLIT 本地沙盒',
  schemaDescription: '免费的 OpenLIT Docker Compose 沙盒，API 密钥自助创建。',
  crumbs: { home: '首页', page: '沙盒' },
  h1: '本地沙盒',
  intro: [
    'OpenLIT 沙盒就是运行在你自己电脑上的自托管版本，依据 Apache 2.0 许可免费使用。不需要信用卡，不需要许可证密钥，也不需要填写销售表单。OpenLIT Cloud 尚未全面开放，所以这是你今天就能启动的测试环境。',
  ],
  sections: [
    {
      title: '启动 Docker Compose',
      blocks: [
        {
          p: [
            '你需要先装好 Docker 和 Docker Compose。克隆公开仓库，然后在仓库根目录启动整套服务。OpenLIT 容器在 3000 端口提供界面，内置的遥测接收端监听 4317（gRPC）和 4318（HTTP）。追踪、指标和日志存储在 ClickHouse 中。提示词和密钥都留在你自己的电脑上。',
          ],
        },
        {
          pre: `git clone https://github.com/openlit/openlit.git
cd openlit
docker compose up -d`,
        },
        {
          p: [
            '如果使用 Kubernetes，请添加 Helm 仓库 https://openlit.github.io/helm/，然后运行 ',
            { code: 'helm install openlit openlit/openlit' },
            '。完整步骤见',
            {
              text: '安装文档',
              href: 'https://docs.openlit.io/latest/openlit/installation',
            },
            '。',
          ],
        },
      ],
    },
    {
      title: '自己创建 API 密钥',
      blocks: [
        {
          p: [
            'Compose 运行正常后，打开 http://localhost:3000。依次进入 Settings、API Keys、Create API Key。给密钥起个名字，并保存好它的值。向该部署发送请求时，把它放在 ',
            { code: 'Authorization: Bearer' },
            ' 请求头中。社区版密钥可以调用所有接受 API 密钥的接口。可申请的权限范围包括 ingest、telemetry、prompts、vault、rule_engine、evaluation、chat、controller 和 db_config。程序可以从 ',
            { text: '/openapi.json', href: '/openapi.json', raw: true },
            ' 读取这份列表。',
          ],
        },
      ],
    },
    {
      title: '安装 CLI 并发送一条追踪',
      blocks: [
        {
          p: [
            '官方 CLI 是 openlit/openlit tap 上的 Homebrew formula，formula 文件发布在 ',
            {
              text: 'github.com/openlit/homebrew-openlit',
              href: 'https://github.com/openlit/homebrew-openlit/blob/main/Formula/openlit.rb',
            },
            '。Linux、Windows 和 Go 的安装说明见',
            { text: 'CLI 文档', href: 'https://docs.openlit.io/latest/cli/installation' },
            '。',
          ],
        },
        {
          pre: `brew install openlit/openlit/openlit
openlit configure --endpoint http://127.0.0.1:4318`,
        },
        {
          className: 'leading-relaxed',
          p: [
            'Python、TypeScript 和 Go 编写的智能体都可以调用 ',
            { code: 'openlit.init()' },
            '，把数据发到同一个接收端。评估结束后，你在生产环境运行的也是这同一个 Apache 2.0 版本。OpenLIT Cloud 尚未上线，方案和价格见',
            { text: '价格页面', href: '/pricing' },
            '。OSS 沙盒会一直免费。',
          ],
        },
      ],
    },
  ],
}
