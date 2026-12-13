/** The words of /about-us (the page, its metadata, JSON-LD and /about-us.md). Chinese: data/about.zh.ts. */
export const ABOUT = {
  meta: {
    title: 'About OpenLIT: the AI cost and ROI platform',
    description:
      'OpenLIT helps teams see what their AI costs and what it is worth. Read our story and mission, and meet the contributors building OpenLIT on GitHub.',
    keywords: [
      'About OpenLIT',
      'OpenLIT team',
      'OpenLIT contributors',
      'AI cost and ROI platform',
      'AI agent cost',
      'AI ROI',
    ],
    schemaDescription:
      'OpenLIT is the AI cost and ROI platform: what each AI agent costs, what its results are worth, and where to save.',
  },
  crumbs: { home: 'Home', page: 'About' },
  title: 'About',
  hero: {
    line: 'We help teams see what AI is worth.',
    pixel: 'Meet OpenLIT',
    sub: 'OpenLIT is the AI cost and ROI platform: what each agent costs, what its results are worth, and where to save. Built in public by a team and a community of contributors.',
    play: 'Build the town',
  },
  mission: {
    title: 'Our mission',
    body: 'AI is changing how software gets built and how companies spend. Every team running agents should know what each one costs and what it brings back, in numbers they can check. Helping them get there is our mission.',
  },
  story: {
    title: 'Our story',
    chapters: [
      {
        title: 'Where it started',
        body: 'OpenLIT started from the pain of shipping AI apps without clear traces, cost or quality. Teams were spending on AI without seeing where the money went.',
      },
      {
        title: 'What we built',
        body: 'One platform around the model: a gateway for every call, traces you can explore, evaluations and experiments for quality, and the cost of every run.',
      },
      {
        title: 'Where we’re going',
        body: 'From cost to value: ROI per agent, savings found and checked for you, and OpenLIT Cloud for teams that would rather not run it themselves.',
      },
    ],
  },
  numbers: {
    title: 'By the numbers',
    stars: { label: 'GitHub stars on openlit/openlit', tag: 'Stars' },
    contributors: { label: 'People who have contributed code', tag: 'Team' },
    downloads: { label: 'SDK downloads', tag: 'SDK' },
  },
  values: {
    title: 'What we believe',
    items: [
      {
        title: 'Numbers you can check',
        body: 'Every cost, value and saving traces back to the runs behind it.',
      },
      {
        title: 'Your data stays yours',
        body: 'OpenLIT reads your telemetry where you keep it, and doesn’t copy it out.',
      },
      {
        title: 'Free to run yourself',
        body: 'The self-hosted edition is free on your own servers, with single sign-on and roles included.',
      },
      {
        title: 'Built in public',
        body: 'Our work happens on GitHub, shaped by the people who use it.',
      },
    ],
  },
  contributors: {
    title: 'The people behind it',
    before: 'Everyone who has contributed code to ',
    after: ', loaded live from GitHub.',
    count: (n: string) => `${n} contributors`,
    tooltip: (login: string, n: string) => `${login} · ${n} contributions`,
    become: 'Become a contributor',
    you: 'You?',
    loading: 'Loading contributors',
  },
  join: {
    title: 'Join us',
    body: 'OpenLIT grows with its contributors, its users and their feedback. Fix a bug, add an integration, or tell us what to build next.',
    contribute: {
      label: 'Contribute on GitHub',
      body: 'Fix bugs, add integrations, improve docs.',
    },
    star: { label: 'Star the project', body: 'Follow every release on GitHub.' },
    docs: { label: 'Read the docs', body: 'Get started and explore the platform.' },
  },
}
