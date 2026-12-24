import type { PRIVACY as En_PRIVACY } from '@/data/privacy-policy'

const MAIL = { text: 'contact@openlit.io', href: 'mailto:contact@openlit.io' }

/** /zh/privacy-policy, a faithful translation. Same shape as data/privacy-policy.ts. */
export const PRIVACY: typeof En_PRIVACY = {
  title: '隐私政策',
  description:
    'OpenLIT 隐私政策：我们如何收集、使用和保护 OpenLIT 网站上的信息。自托管的 OpenLIT 不会向我们发送任何遥测数据。',
  schemaDescription: 'OpenLIT 如何收集、使用和保护 openlit.io 上的信息。',
  home: '首页',
  notice: '本中文译本仅供参考。如中文版本与英文版本存在任何不一致，以英文版本为准。',
  updated: '最后更新：2025 年 3 月 9 日',
  sections: [
    {
      title: '1. 概述',
      blocks: [
        {
          p: [
            'OpenLIT（以下称“我们”）运营网站 ',
            { text: 'https://openlit.io', href: 'https://openlit.io' },
            '。本隐私政策说明当你访问我们的网站或使用我们以 Apache 2.0 许可证公开发布的软件时，我们如何处理相关信息。',
          ],
        },
      ],
    },
    {
      title: '2. 我们收集的信息',
      blocks: [
        {
          p: [
            { strong: '网站分析：' },
            '我们使用 Google Analytics（GA4）收集匿名使用数据，例如访问的页面、停留时长和所在地区。这些数据经过汇总处理，无法识别任何个人用户。',
          ],
        },
        {
          p: [
            { strong: '联系信息：' },
            '如果你通过 ',
            MAIL,
            ' 发送邮件联系我们，我们会接收并保存你的邮箱地址和邮件内容，以便回复你的询问。',
          ],
        },
        {
          p: [
            { strong: '自托管软件：' },
            'OpenLIT 是一个以 Apache 2.0 许可证公开发布、由你部署在自有基础设施上的平台。我们不会收集、访问或存储你的 OpenLIT 实例所处理的任何遥测数据。',
          ],
        },
      ],
    },
    {
      title: '3. 我们如何使用信息',
      blocks: [
        { p: ['我们将收集到的信息用于：'] },
        {
          list: [
            ['了解访客如何使用我们的网站，并改进内容'],
            ['回复询问和支持请求'],
            ['监控网站的性能与安全'],
          ],
        },
      ],
    },
    {
      title: '4. 第三方服务',
      blocks: [
        { p: ['我们的网站使用以下第三方服务，这些服务可能会依据其各自的隐私政策收集数据：'] },
        {
          list: [
            [{ strong: 'Google Analytics（GA4）' }, '：匿名使用分析'],
            [{ strong: 'GitHub' }, '：我们通过 GitHub API 展示公开仓库的统计数据'],
          ],
        },
      ],
    },
    {
      title: '5. Cookie',
      blocks: [
        {
          p: [
            '我们的网站仅使用一个功能性 Cookie（',
            { code: 'theme' },
            '），用于记住你选择的浅色或深色模式。Google Analytics 可能会出于分析目的设置其他 Cookie。你可以在浏览器设置中禁用 Cookie。',
          ],
        },
      ],
    },
    {
      title: '6. 数据保留',
      blocks: [
        {
          p: [
            '分析数据按照 Google Analytics 的默认保留设置（26 个月）保存。邮件往来在处理你的询问所需的期限内保留。',
          ],
        },
      ],
    },
    {
      title: '7. 你的权利',
      blocks: [
        {
          p: [
            '根据你所在的地区，你可能有权访问、更正或删除我们持有的你的个人数据。如需行使这些权利，请通过 ',
            MAIL,
            ' 联系我们。',
          ],
        },
      ],
    },
    {
      title: '8. 本政策的变更',
      blocks: [{ p: ['我们可能会不时更新本隐私政策。如有变更，本页顶部的更新日期会随之更新。'] }],
    },
    {
      title: '9. 联系我们',
      blocks: [{ p: ['对本隐私政策有疑问？请通过 ', MAIL, ' 联系我们。'] }],
    },
  ],
}
