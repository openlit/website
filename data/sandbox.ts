import type { DocSection, Rich } from '@/components/common/rich-text'

/** The words of /sandbox. Chinese: data/sandbox.zh.ts. */
export const SANDBOX = {
  title: 'OpenLIT Local Sandbox',
  description:
    'Run the free OpenLIT sandbox with Docker Compose. Create your own API key in the local UI. No credit card and no sales form.',
  schemaName: 'OpenLIT local sandbox',
  schemaDescription: 'Free Docker Compose sandbox for OpenLIT with self-serve API keys.',
  crumbs: { home: 'Home', page: 'Sandbox' },
  h1: 'Local sandbox',
  intro: [
    'The OpenLIT sandbox is the self-hosted stack running on your machine. It is free under Apache 2.0. There is no credit card, no license key, and no sales form. OpenLIT Cloud is not generally available, so this is the test environment you can start today.',
  ] as Rich,
  sections: [
    {
      title: 'Start Docker Compose',
      blocks: [
        {
          p: [
            'You need Docker and Docker Compose. Clone the public repository and start the stack from the repository root. The OpenLIT container serves the UI on port 3000 and receives AI calls from the SDK on 4317 (gRPC) and 4318 (HTTP). ClickHouse stores traces, metrics, and logs. Prompts and secrets stay on your computer.',
          ],
        },
        {
          pre: `git clone https://github.com/openlit/openlit.git
cd openlit
docker compose up -d`,
        },
        {
          p: [
            'On Kubernetes, add the Helm repository at https://openlit.github.io/helm/ and run ',
            { code: 'helm install openlit openlit/openlit' },
            '. The full guide is in the ',
            {
              text: 'installation documentation',
              href: 'https://docs.openlit.io/latest/openlit/installation',
            },
            '.',
          ],
        },
      ],
    },
    {
      title: 'Create an API key yourself',
      blocks: [
        {
          p: [
            'Open http://localhost:3000 after Compose is healthy. Go to Settings, then API Keys, then Create API Key. Name the key and store the value. Send it as ',
            { code: 'Authorization: Bearer' },
            ' on requests to that deployment. Community edition keys can call the endpoints that accept an API key. The scope names to request are ingest, telemetry, prompts, vault, rule_engine, evaluation, chat, controller, and db_config. Machines can read that list from ',
            { text: '/openapi.json', href: '/openapi.json', raw: true },
            '.',
          ],
        },
      ],
    },
    {
      title: 'Install the CLI and send a trace',
      blocks: [
        {
          p: [
            'The official CLI is the Homebrew formula on the openlit/openlit tap. The formula file is published at ',
            {
              text: 'github.com/openlit/homebrew-openlit',
              href: 'https://github.com/openlit/homebrew-openlit/blob/main/Formula/openlit.rb',
            },
            '. Install notes for Linux, Windows, and Go are in the ',
            { text: 'CLI documentation', href: 'https://docs.openlit.io/latest/cli/installation' },
            '.',
          ],
        },
        {
          pre: `brew install openlit/openlit/openlit
openlit configure --endpoint http://127.0.0.1:4318`,
        },
        {
          className: 'leading-relaxed',
          p: [
            'Python, TypeScript, and Go agents can call ',
            { code: 'openlit.init()' },
            ' against the same receiver. When you are done evaluating, the same Apache 2.0 build is what you run in production. OpenLIT Cloud has not launched yet; its plans and prices are on the ',
            { text: 'pricing page', href: '/pricing' },
            '. The OSS sandbox remains free.',
          ],
        },
      ],
    },
  ] as DocSection[],
}
