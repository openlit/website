import type { DocSection } from '@/components/common/rich-text'

/** The words of /terms. Chinese: data/terms.zh.ts. */
export const TERMS = {
  title: 'Terms of Service',
  description:
    'OpenLIT Terms of Service: the terms for using the OpenLIT website and the OpenLIT software, which you can self-host free under the Apache 2.0 license.',
  schemaDescription: 'Terms governing use of the OpenLIT website and software.',
  home: 'Home',
  /** Shown above the text in translations: the English version prevails. */
  notice: '',
  updated: 'Last updated: March 9, 2025',
  sections: [
    {
      title: '1. Acceptance of Terms',
      blocks: [
        {
          p: [
            'By accessing or using the OpenLIT website at ',
            { text: 'https://openlit.io', href: 'https://openlit.io' },
            ' ("Site"), you agree to be bound by these Terms of Service. If you do not agree, please do not use the Site.',
          ],
        },
      ],
    },
    {
      title: '2. Open-Source Software',
      blocks: [
        {
          p: [
            'The OpenLIT software is open-source and licensed under the Apache 2.0 License. Use of the software is governed by that license, available at ',
            {
              text: 'github.com/openlit/openlit/blob/main/LICENSE',
              href: 'https://github.com/openlit/openlit/blob/main/LICENSE',
              newTab: true,
            },
            '. These Terms of Service apply to your use of this website only, not to your use of the software itself.',
          ],
        },
      ],
    },
    {
      title: '3. Website Use',
      blocks: [
        { p: ['You agree not to:'] },
        {
          list: [
            ['Use the Site for any unlawful purpose'],
            ['Attempt to gain unauthorized access to any part of the Site'],
            [
              'Scrape, crawl, or index the Site in a manner that places excessive load on our servers',
            ],
            ['Impersonate OpenLIT or misrepresent your affiliation with OpenLIT'],
          ],
        },
      ],
    },
    {
      title: '4. Intellectual Property',
      blocks: [
        {
          p: [
            'All content on this Site, including text, graphics, logos, and documentation, is owned by or licensed to OpenLIT. The OpenLIT name and logo are trademarks of OpenLIT. Nothing on this Site grants you a license to use our trademarks.',
          ],
        },
      ],
    },
    {
      title: '5. Disclaimer of Warranties',
      blocks: [
        {
          p: [
            'The Site is provided "as is" without warranties of any kind, express or implied. We do not warrant that the Site will be uninterrupted, error-free, or free of harmful components.',
          ],
        },
      ],
    },
    {
      title: '6. Limitation of Liability',
      blocks: [
        {
          p: [
            'To the maximum extent permitted by law, OpenLIT shall not be liable for any indirect, incidental, special, or consequential damages arising from your use of the Site.',
          ],
        },
      ],
    },
    {
      title: '7. Third-Party Links',
      blocks: [
        {
          p: [
            'The Site may contain links to third-party websites. We are not responsible for the content or privacy practices of those sites.',
          ],
        },
      ],
    },
    {
      title: '8. Changes to These Terms',
      blocks: [
        {
          p: [
            'We may update these Terms from time to time. Continued use of the Site after changes constitutes acceptance of the updated Terms.',
          ],
        },
      ],
    },
    {
      title: '9. Contact',
      blocks: [
        {
          p: [
            'Questions about these Terms? Contact us at ',
            { text: 'contact@openlit.io', href: 'mailto:contact@openlit.io' },
            '.',
          ],
        },
      ],
    },
  ] as DocSection[],
}
