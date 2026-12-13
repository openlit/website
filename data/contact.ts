import type { DocSection, Rich } from '@/components/common/rich-text'

/** The words of /contact. Chinese: data/contact.zh.ts. */
export const CONTACT = {
  title: 'Contact OpenLIT',
  description:
    'Contact OpenLIT at contact@openlit.io for product questions, security reports and press. Headquartered in New Delhi, India. Self-host without a sales call.',
  schemaDescription: 'Email contact@openlit.io. OpenLIT is headquartered in New Delhi, India.',
  crumbs: { home: 'Home', page: 'Contact' },
  h1: 'Contact',
  intro: [
    'Email ',
    { text: 'contact@openlit.io', href: 'mailto:contact@openlit.io' },
    '. OpenLIT is headquartered in New Delhi, Delhi, India. No public phone number is listed. The same people who build OpenLIT read this inbox.',
  ] as Rich,
  sections: [
    {
      title: 'What to include',
      blocks: [
        {
          p: [
            'Tell us what you are trying to do with agents, which SDK or coding agent you use, and whether you are self-hosting. If something is broken, include the OpenLIT version, the deployment method (Docker Compose or Helm), and a short trace or log excerpt with secrets removed.',
          ],
        },
      ],
    },
    {
      title: 'Security',
      blocks: [
        {
          p: [
            'Report vulnerabilities through the ',
            {
              text: 'GitHub security policy',
              href: 'https://github.com/openlit/openlit/blob/main/SECURITY.md',
            },
            ' rather than a public issue. Please avoid posting live API keys, Vault secrets, or customer prompts in email.',
          ],
        },
      ],
    },
    {
      title: 'Self-serve instead of email',
      blocks: [
        {
          p: [
            'You can start without contacting us. The self-hosted edition is free under Apache 2.0. The local sandbox is documented at ',
            { text: '/sandbox', href: '/sandbox' },
            '. API keys are created in your own OpenLIT UI under Settings → API Keys. Pricing is on the ',
            { text: 'pricing page', href: '/pricing' },
            '. CLI install notes are in the ',
            { text: 'CLI documentation', href: 'https://docs.openlit.io/latest/cli/installation' },
            '.',
          ],
        },
      ],
    },
    {
      title: 'Other channels',
      blocks: [
        {
          className: 'leading-relaxed',
          p: [
            'The code is on ',
            { text: 'GitHub', href: 'https://github.com/openlit/openlit' },
            '. Community chat is on ',
            { text: 'Discord', href: 'https://discord.com/invite/RbNPvG54' },
            '. Company updates are on ',
            { text: 'LinkedIn', href: 'https://www.linkedin.com/company/openlit/' },
            '. Documentation starts at ',
            { text: 'docs.openlit.io', href: 'https://docs.openlit.io/latest/overview' },
            '.',
          ],
        },
      ],
    },
  ] as DocSection[],
}
