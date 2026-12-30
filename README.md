<div align="center">
<img src="https://github.com/openlit/.github/blob/main/profile/assets/wide-logo-no-bg.png?raw=true" alt="OpenLIT Logo" width="30%"><h1>
OpenLIT: AI cost and ROI for every AI agent</h1>

**[Documentation](https://docs.openlit.io/) | [OpenLIT](https://github.com/openlit/openlit/) | [Website](https://openlit.io)**

[![OpenLIT](https://img.shields.io/badge/OpenLIT-orange)](https://github.com/openlit/openlit)
[![License](https://img.shields.io/github/license/openlit/website?label=License&logo=github&color=f80&logoColor=white)](LICENSE)
[![Downloads](https://static.pepy.tech/badge/openlit/month)](https://pepy.tech/project/openlit)
[![GitHub Last Commit](https://img.shields.io/github/last-commit/openlit/openlit)](https://github.com/openlit/openlit/pulse)
[![GitHub Contributors](https://img.shields.io/github/contributors/openlit/openlit)](https://github.com/openlit/openlit/graphs/contributors)

[![Slack](https://img.shields.io/badge/Slack-4A154B?logo=slack&logoColor=white)](https://join.slack.com/t/openlit/shared_invite/zt-2etnfttwg-TjP_7BZXfYg84oAukY8QRQ)
[![Discord](https://img.shields.io/badge/Discord-7289DA?logo=discord&logoColor=white)](https://discord.gg/RbNPvG54)
[![X](https://img.shields.io/badge/follow-%40OpenLIT-1DA1F2?logo=x&style=social)](https://twitter.com/openlit_io)

</div>

![OpenLIT Banner](https://github.com/openlit/.github/blob/main/profile/assets/github-readme-repo-banner.png?raw=true)

This repository is the source for [openlit.io](https://openlit.io), the marketing site for OpenLIT. The product itself lives in [openlit/openlit](https://github.com/openlit/openlit).

OpenLIT prices every AI agent run, ties it to the outcome it produced, and shows ROI per agent. It is free to self-host under Apache 2.0.

**Changing the site?** The rules are in [AGENTS.md](AGENTS.md), the components in [components/ui](components/ui/README.md), and the languages in [locales](locales/README.md).

## Run it

You need Node.js 22 or newer.

```bash
yarn            # install
yarn dev        # http://localhost:3000
yarn verify     # lint, types, translations, tests and the build
yarn lighthouse # score the build: 95 or more everywhere (needs Chrome)
```

No keys are needed. `.env.example` lists the two optional ones, for the videos page.

## Deploy it

The site is a Next.js app that runs as a Cloudflare Worker, through [OpenNext](https://opennext.js.org/cloudflare).

```bash
yarn preview    # build the Worker and run it here
yarn deploy     # build it and deploy it
```

The videos pages are built from the YouTube channel on each deploy, so a new upload shows up after the next one.

Pushing to `main` deploys the Worker `website` through Workers Builds, with the build command `npx opennextjs-cloudflare build` and the deploy command `npx opennextjs-cloudflare deploy`. `YOUTUBE_API_KEY`, if used, is a build variable there: the videos are read only during the build.

Removing or renaming a page? Add its old address to `data/redirects.js`.

`wrangler.jsonc` puts the Worker on openlit.io, so `yarn deploy` publishes to the live site.

`worker.ts` is the Worker's entry. Cloudflare's free plan allows 10 ms of CPU time a request, and starting Next takes far more, so it answers nearly everything itself: the waitlist form, built pages and their Markdown copies, redirects, missing pages, images (kept for a week) and shared game scores (`/play/<game>/<score>`). Only the API, OAuth and workers.dev reach Next.

`scripts/prebuilt-pages.mjs` prepares those pages, and puts Next in a file of its own: a Worker reads its whole main file when it starts, so keep what `worker.ts` imports small. Wrangler runs it before every deploy and preview (`build` in `wrangler.jsonc`). The project's **Observability** tab shows how long each waitlist email took, and why one failed.

Waitlist sign-ups are emailed to `contact@openlit.io`, a verified destination address in Cloudflare's Email Service. Don't turn on Email Routing for openlit.io: it replaces the Zoho mail records, and the inbox would stop receiving.

## Get involved

Read the [contribution guide](https://github.com/openlit/openlit/blob/main/CONTRIBUTING.md), ask on [Slack](https://join.slack.com/t/openlit/shared_invite/zt-2etnfttwg-TjP_7BZXfYg84oAukY8QRQ), or [report a problem with the site](https://github.com/openlit/website/issues).

## License

This website is available under the [AGPL-3.0 license](LICENSE). OpenLIT itself has [its own license](https://github.com/openlit/openlit/blob/main/LICENSE).
