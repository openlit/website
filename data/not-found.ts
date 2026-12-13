import { HOME_DEFINITION } from './home'

/** The words of the 404 page. Chinese: data/not-found.zh.ts. Icons live in the component. */
export const NOT_FOUND = {
  metaTitle: 'Page not found | OpenLIT',
  eyebrow: '404 · Page not found',
  title: { before: 'This page ', marked: "doesn't exist" },
  body: {
    before: "We couldn't find ",
    fallback: 'that page',
    after:
      '. It may have moved or been renamed. Search the site, or pick up from one of the pages below.',
  },
  search: 'Search the site',
  home: 'Back to homepage',
  popular: 'Popular pages',
  site: {
    home: { label: 'Home', description: 'What OpenLIT is and how it works' },
    pricing: { label: 'Pricing', description: 'Free self-hosted, Enterprise, and Cloud' },
    compare: { label: 'Compare', description: 'OpenLIT vs Langfuse, LangSmith, and others' },
    blogs: { label: 'Blog', description: 'Guides and deep dives' },
    videos: { label: 'Videos', description: 'Demos, talks, and Shorts' },
  },
  productTitle: 'What you can do with OpenLIT',
  definition: HOME_DEFINITION,
  product: {
    observability: {
      label: 'Agent observability',
      description: 'Traces with the cost of every LLM call, tool, MCP call and agent step',
    },
    evals: {
      label: 'Evaluations',
      description: 'LLM-as-a-judge, programmatic, and human feedback evals',
    },
    guardrails: {
      label: 'Guardrails',
      description: 'Prompt injection, sensitive topic, and topic restriction checks',
    },
    prompts: {
      label: 'Prompt Hub',
      description: 'Versioned prompts with variables, fetched at runtime',
    },
    vault: { label: 'Vault', description: 'Encrypted storage for LLM API keys and secrets' },
    gpu: {
      label: 'GPU monitoring',
      description: 'NVIDIA, AMD, and Intel GPU metrics next to your AI calls',
    },
  },
  start: {
    title: 'Start tracing in two lines',
    body: 'Self-host OpenLIT with Docker, then instrument your app with the SDK.',
    quickstart: 'Quickstart',
  },
}
