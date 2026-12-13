import type { DocSection } from '@/components/common/rich-text'

const MAIL = { text: 'contact@openlit.io', href: 'mailto:contact@openlit.io' }

/** The words of /privacy-policy. Chinese: data/privacy-policy.zh.ts. */
export const PRIVACY = {
  title: 'Privacy Policy',
  description:
    'OpenLIT Privacy Policy: how we collect, use, and protect information on the OpenLIT website. Self-hosted OpenLIT does not send telemetry to us.',
  schemaDescription: 'How OpenLIT collects, uses, and protects information on openlit.io.',
  home: 'Home',
  /** Shown above the text in translations: the English version prevails. */
  notice: '',
  updated: 'Last updated: March 9, 2025',
  sections: [
    {
      title: '1. Overview',
      blocks: [
        {
          p: [
            'OpenLIT ("we", "our", or "us") operates the website ',
            { text: 'https://openlit.io', href: 'https://openlit.io' },
            '. This Privacy Policy explains how we handle information when you visit our website or use our open-source software.',
          ],
        },
      ],
    },
    {
      title: '2. Information We Collect',
      blocks: [
        {
          p: [
            { strong: 'Website analytics:' },
            ' We use Google Analytics (GA4) to collect anonymous usage data such as pages visited, time on site, and geographic region. This data is aggregated and does not identify individual users.',
          ],
        },
        {
          p: [
            { strong: 'Contact information:' },
            ' If you contact us via email at ',
            MAIL,
            ', we receive and store your email address and message content in order to respond to your inquiry.',
          ],
        },
        {
          p: [
            { strong: 'Self-hosted software:' },
            ' OpenLIT is an open-source platform you deploy on your own infrastructure. We do not collect, access, or store any telemetry data processed by your OpenLIT installation.',
          ],
        },
      ],
    },
    {
      title: '3. How We Use Information',
      blocks: [
        { p: ['We use collected information to:'] },
        {
          list: [
            ['Understand how visitors use our website and improve content'],
            ['Respond to inquiries and support requests'],
            ['Monitor website performance and security'],
          ],
        },
      ],
    },
    {
      title: '4. Third-Party Services',
      blocks: [
        {
          p: [
            'Our website uses the following third-party services that may collect data according to their own privacy policies:',
          ],
        },
        {
          list: [
            [{ strong: 'Google Analytics (GA4)' }, ': anonymous usage analytics'],
            [{ strong: 'GitHub' }, ': we display public repository statistics via the GitHub API'],
          ],
        },
      ],
    },
    {
      title: '5. Cookies',
      blocks: [
        {
          p: [
            'Our website uses a single functional cookie (',
            { code: 'theme' },
            ') to remember your light/dark mode preference. Google Analytics may set additional cookies for analytics purposes. You can disable cookies in your browser settings.',
          ],
        },
      ],
    },
    {
      title: '6. Data Retention',
      blocks: [
        {
          p: [
            'Analytics data is retained according to Google Analytics default retention settings (26 months). Email correspondence is retained for as long as needed to address your inquiry.',
          ],
        },
      ],
    },
    {
      title: '7. Your Rights',
      blocks: [
        {
          p: [
            'Depending on your location, you may have the right to access, correct, or delete personal data we hold about you. To exercise these rights, contact us at ',
            MAIL,
            '.',
          ],
        },
      ],
    },
    {
      title: '8. Changes to This Policy',
      blocks: [
        {
          p: [
            'We may update this Privacy Policy from time to time. Changes will be reflected by the updated date at the top of this page.',
          ],
        },
      ],
    },
    {
      title: '9. Contact',
      blocks: [{ p: ['Questions about this Privacy Policy? Contact us at ', MAIL, '.'] }],
    },
  ] as DocSection[],
}
