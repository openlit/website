<div align="center">
<img src="https://github.com/openlit/.github/blob/main/profile/assets/wide-logo-no-bg.png?raw=true" alt="OpenLIT Logo" width="30%"><h1>
OpenLIT: the open-source agent harness engineering platform</h1>

**[Documentation](https://docs.openlit.io/) | [OpenLIT](https://github.com/openlit/openlit/) | [Website](https://openlit.io)**

[![OpenLIT](https://img.shields.io/badge/OpenLIT-orange)](https://github.com/openlit/openlit)
[![License](https://img.shields.io/github/license/openlit/openlit?label=License&logo=github&color=f80&logoColor=white)](https://github.com/openlit/openlit/blob/main/LICENSE)
[![Downloads](https://static.pepy.tech/badge/openlit/month)](https://pepy.tech/project/openlit)
[![GitHub Last Commit](https://img.shields.io/github/last-commit/openlit/openlit)](https://github.com/openlit/openlit/pulse)
[![GitHub Contributors](https://img.shields.io/github/contributors/openlit/openlit)](https://github.com/openlit/openlit/graphs/contributors)

[![Slack](https://img.shields.io/badge/Slack-4A154B?logo=slack&logoColor=white)](https://join.slack.com/t/openlit/shared_invite/zt-2etnfttwg-TjP_7BZXfYg84oAukY8QRQ)
[![Discord](https://img.shields.io/badge/Discord-7289DA?logo=discord&logoColor=white)](https://discord.gg/RbNPvG54)
[![X](https://img.shields.io/badge/follow-%40OpenLIT-1DA1F2?logo=x&style=social)](https://twitter.com/openlit_io)

</div>

![OpenLIT Banner](https://github.com/openlit/.github/blob/main/profile/assets/github-readme-repo-banner.png?raw=true)

**OpenLIT is the open-source agent harness engineering platform: trace, evaluate, guard, and improve everything around the model in your AI agents, on OpenTelemetry.**

This repository is the source for [openlit.io](https://openlit.io), the marketing site for OpenLIT. The product itself lives in [openlit/openlit](https://github.com/openlit/openlit).

OpenLIT gives teams OpenTelemetry-native agent observability, evaluations, guardrails, prompt management, and cost and GPU monitoring for AI agents and coding agents. It is free to self-host under Apache 2.0.

## What does "LIT" mean in OpenLIT?

**OpenLIT** is the product name for this open-source agent harness engineering platform. It is **not** Google's Learning Interpretability Tool (LIT). If you are looking for Google's model-interpretability UI, see the [Learning Interpretability Tool glossary entry](https://developers.google.com/machine-learning/glossary#learning-interpretability-tool-lit).

## ⚡ Features of this website

- Marketing pages for OpenLIT: home, pricing, compare, blogs, about
- Concept pages: [agent harness engineering](https://openlit.io/agent-harness-engineering) and [glossary](https://openlit.io/glossary)
- Machine-readable surfaces: `llms.txt`, `llms-full.txt`, and Markdown mirrors of key pages
- SEO/AEO metadata and JSON-LD for Organization, SoftwareApplication, FAQPage, and DefinedTerm

## 🛠️ Develop and deploy

```bash
yarn dev        # Next.js dev server (webpack, for Contentlayer)
yarn build      # production build
yarn preview    # build the Cloudflare Worker and run it locally (wrangler)
yarn deploy     # build and deploy the Worker to Cloudflare
```

The site runs on Next.js 16, React 19 and Tailwind CSS 4, and deploys to Cloudflare as a Worker through [OpenNext](https://opennext.js.org/cloudflare). Before the first deploy:

1. Create the R2 bucket that holds the page cache (the video pages revalidate hourly):

   ```bash
   npx wrangler r2 bucket create website-opennext-cache
   ```

2. In Cloudflare, serve openlit.io from the Worker named `website` (`wrangler.jsonc`) in place of the old Pages project. Deploy with `yarn deploy`, or connect the repository under **Workers & Pages → Create → Import a repository**. If you use that import, set the build command to `npx opennextjs-cloudflare build` and the deploy command to `npx opennextjs-cloudflare deploy`.

3. Move the custom domain and any environment variables (such as `YOUTUBE_API_KEY`) from the Pages project to the Worker, then retire the Pages project.

## 🌱 Contributing

Whether it's big or small, we love contributions 💚. Check out our [Contribution guide](https://github.com/openlit/openlit/blob/main/CONTRIBUTING.md) to get started.

Unsure where to start? Here are a few ways to get involved:

- Join our [Slack channel](https://join.slack.com/t/openlit/shared_invite/zt-2etnfttwg-TjP_7BZXfYg84oAukY8QRQ) to discuss ideas, share feedback, and connect with both our team and the wider OpenLIT community.

## 💚 Community & Support

- 🌟 If you like it, leave a star on our [GitHub](https://github.com/openlit/openlit/)
- 🌍 Join our [Slack](https://join.slack.com/t/openlit/shared_invite/zt-2etnfttwg-TjP_7BZXfYg84oAukY8QRQ) community
- 🐞 Report bugs on our [GitHub Issues](https://github.com/openlit/openlit/issues)
- 𝕏 Follow us on [X](https://twitter.com/openlit)

## License

OpenLIT is available under the [Apache-2.0 license](LICENSE).
