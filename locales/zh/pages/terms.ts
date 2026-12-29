import type { TERMS as En_TERMS } from '@/data/terms'

/** /zh/terms, a faithful translation. Same shape as data/terms.ts. */
export const TERMS: typeof En_TERMS = {
  title: '服务条款',
  description:
    'OpenLIT 服务条款：规范你使用 OpenLIT 网站以及 OpenLIT 软件的条款。OpenLIT 软件以 Apache 2.0 许可证发布，可免费自托管。',
  schemaDescription: '规范 OpenLIT 网站及以 Apache 2.0 许可证发布的软件使用的条款。',
  home: '首页',
  notice: '本中文译本仅供参考。如中文版本与英文版本存在任何不一致，以英文版本为准。',
  updated: '最后更新：2025 年 3 月 9 日',
  sections: [
    {
      title: '1. 条款的接受',
      blocks: [
        {
          p: [
            '访问或使用位于 ',
            { text: 'https://openlit.io', href: 'https://openlit.io' },
            ' 的 OpenLIT 网站（以下称“本网站”），即表示你同意受本服务条款约束。如果你不同意，请不要使用本网站。',
          ],
        },
      ],
    },
    {
      title: '2. 以 Apache 2.0 许可证公开发布的软件',
      blocks: [
        {
          p: [
            'OpenLIT 软件的源代码公开发布，并依据 Apache 2.0 许可证授权。软件的使用受该许可证约束，许可证全文见 ',
            {
              text: 'github.com/openlit/openlit/blob/main/LICENSE',
              href: 'https://github.com/openlit/openlit/blob/main/LICENSE',
              newTab: true,
            },
            '。本服务条款仅适用于你对本网站的使用，不适用于你对该软件本身的使用。',
          ],
        },
      ],
    },
    {
      title: '3. 网站使用',
      blocks: [
        { p: ['你同意不会：'] },
        {
          list: [
            ['将本网站用于任何非法目的'],
            ['试图未经授权访问本网站的任何部分'],
            ['以给我们的服务器造成过度负载的方式抓取、爬取或索引本网站'],
            ['冒充 OpenLIT，或歪曲你与 OpenLIT 的关系'],
          ],
        },
      ],
    },
    {
      title: '4. 知识产权',
      blocks: [
        {
          p: [
            '本网站上的所有内容，包括文字、图形、标志和文档，均归 OpenLIT 所有或已授权给 OpenLIT 使用。OpenLIT 名称和标志是 OpenLIT 的商标。本网站上的任何内容均不授予你使用我们商标的许可。',
          ],
        },
      ],
    },
    {
      title: '5. 免责声明',
      blocks: [
        {
          p: [
            '本网站按“现状”提供，不附带任何明示或默示的保证。我们不保证本网站不会中断、没有错误或不含有害成分。',
          ],
        },
      ],
    },
    {
      title: '6. 责任限制',
      blocks: [
        {
          p: [
            '在法律允许的最大范围内，对于因你使用本网站而产生的任何间接、附带、特殊或后果性损害，OpenLIT 概不负责。',
          ],
        },
      ],
    },
    {
      title: '7. 第三方链接',
      blocks: [
        {
          p: ['本网站可能包含指向第三方网站的链接。我们不对这些网站的内容或隐私做法负责。'],
        },
      ],
    },
    {
      title: '8. 本条款的变更',
      blocks: [
        {
          p: ['我们可能会不时更新本条款。条款变更后继续使用本网站，即表示你接受更新后的条款。'],
        },
      ],
    },
    {
      title: '9. 联系我们',
      blocks: [
        {
          p: [
            '对本条款有疑问？请通过 ',
            { text: 'contact@openlit.io', href: 'mailto:contact@openlit.io' },
            ' 联系我们。',
          ],
        },
      ],
    },
  ],
}
