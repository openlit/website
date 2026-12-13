import { HOME_DEFINITION } from './home'

/**
 * The words of /compare and /compare/<slug> around the comparison data
 * (data/comparisons.ts). Chinese: data/compare.zh.ts.
 */
export const COMPARE = {
  meta: {
    title: 'OpenLIT vs Alternatives: LLM Tools Compared (2026)',
    description:
      'Compare OpenLIT with Langfuse, LangSmith, Arize Phoenix, Braintrust, Opik, Helicone, Datadog and OpenLLMetry on AI cost and ROI, evals and self-hosting.',
    keywords: [
      'OpenLIT vs Langfuse',
      'Langfuse alternatives',
      'LangSmith alternative',
      'self-hosted agent observability',
      'AI cost and ROI tools',
      'agent evals',
      'OpenLIT vs Phoenix',
      'OpenLIT vs Opik',
      'OpenLIT vs Braintrust',
      'OpenLIT vs OpenLLMetry',
      'Apache 2.0 LLM observability',
    ],
    listName: 'OpenLIT vs agent observability and evals alternatives',
    slugKeywords: (name: string) => [
      `OpenLIT vs ${name}`,
      `${name} alternative`,
      `${name} alternative self-hosted`,
      `${name} alternatives`,
      'agent observability',
      'agent evals',
      'LLM observability comparison',
      'AI cost and ROI',
    ],
  },
  crumbs: { home: 'Home', compare: 'Compare' },
  header: { eyebrow: 'Product', title: 'Compare', slugEyebrow: 'Compare' },
  index: {
    definition: HOME_DEFINITION,
    title: {
      before: 'OpenLIT vs Alternatives: Agent Observability & ',
      marked: 'Evals',
      after: ' Tools Compared',
    },
    sub: 'See how OpenLIT compares with other agent observability, agent evals, and LLM observability tools.',
    whyTitle: 'Why teams choose OpenLIT',
    strengths: [
      'Cost, value and ROI for every AI agent, priced at your own rates',
      'GPU monitoring for NVIDIA GPUs out of the box',
      'Self-hostable with Apache 2.0 license, free forever',
      'Vector DB monitoring alongside LLM tracing',
      '60+ integrations across LLMs, frameworks, Vector DBs, and GPUs',
      'Prompt Hub, Vault, and Fleet Hub included',
    ],
    pixel: 'Head to head',
    detailed: 'Detailed comparisons',
    detailedSub:
      'Each one goes feature by feature, says when to pick the other tool, and answers the common questions.',
    seeFull: 'See full comparison',
  },
  page: {
    vs: (name: string) => `OpenLIT vs ${name}`,
    updated: 'Last updated',
    license: 'Free to self-host (Apache 2.0)',
    start: 'Get Started with OpenLIT',
    github: 'View on GitHub',
    feature: 'Feature',
    tableCaption: (name: string) => `OpenLIT and ${name}, feature by feature`,
    altTitle: (name: string) => `What are the best ${name} alternatives?`,
    altCols: {
      alternative: 'Alternative',
      license: 'License',
      selfHost: 'Self-host',
      bestFor: 'Best for',
    },
    roundup: 'Full roundup:',
    rankedBefore: 'For a ranked list with strengths and limits, see ',
    rankedLink: 'the top 10 LLM observability platforms',
    chooseOpenlit: 'Choose OpenLIT when…',
    chooseCompetitor: (name: string) => `Choose ${name} when…`,
    faqTitle: (name: string) => `OpenLIT vs ${name}: FAQ`,
    more: 'More comparisons',
    back: 'Back to the comparisons',
    pixel: 'Head to head',
    glance: 'At a glance',
    glanceSub: 'The short answer: when each tool fits what you need.',
    tableTitle: 'Feature by feature',
    legend: { yes: 'Has it', no: 'Does not', note: 'Partly, or with a note' },
  },
}
