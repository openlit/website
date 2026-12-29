import type { CONTACT as En_CONTACT } from '@/data/contact'

/** /zh/contact. Same shape as data/contact.ts. */
export const CONTACT: typeof En_CONTACT = {
  title: '联系 OpenLIT',
  description:
    '发邮件到 contact@openlit.io 联系 OpenLIT。总部位于印度新德里。安全报告、产品问题和媒体合作都可以找我们。自托管和创建 API 密钥无需联系销售。',
  schemaDescription: '发邮件到 contact@openlit.io。OpenLIT 总部位于印度新德里。',
  crumbs: { home: '首页', page: '联系我们' },
  h1: '联系我们',
  intro: [
    '请发邮件到 ',
    { text: 'contact@openlit.io', href: 'mailto:contact@openlit.io' },
    '。OpenLIT 总部位于印度德里新德里，暂不提供公开电话。这个邮箱由维护 OpenLIT 的同一批人亲自查看。',
  ],
  sections: [
    {
      title: '邮件里请写明',
      blocks: [
        {
          p: [
            '告诉我们你想用智能体做什么、用的是哪个 SDK 或编程智能体，以及是否自托管。如果遇到故障，请附上 OpenLIT 版本、部署方式（Docker Compose 或 Helm），以及一小段去掉密钥的追踪或日志。',
          ],
        },
      ],
    },
    {
      title: '安全问题',
      blocks: [
        {
          p: [
            '请通过 ',
            {
              text: 'GitHub 安全策略',
              href: 'https://github.com/openlit/openlit/blob/main/SECURITY.md',
            },
            ' 报告漏洞，不要提交公开 issue。请勿在邮件中发送正在使用的 API 密钥、Vault 密钥或客户提示词。',
          ],
        },
      ],
    },
    {
      title: '不发邮件，也能自己上手',
      blocks: [
        {
          p: [
            '无需联系我们就能开始使用。自托管版本依据 Apache 2.0 许可免费提供。本地沙盒的说明见 ',
            { text: '/zh/sandbox', href: '/sandbox' },
            '。API 密钥在你自己的 OpenLIT 界面中创建：设置 → API Keys。价格见',
            { text: '价格页面', href: '/pricing' },
            '。CLI 安装说明见 ',
            { text: 'CLI 文档', href: 'https://docs.openlit.io/latest/cli/installation' },
            '。',
          ],
        },
      ],
    },
    {
      title: '其他渠道',
      blocks: [
        {
          className: 'leading-relaxed',
          p: [
            '代码在 ',
            { text: 'GitHub', href: 'https://github.com/openlit/openlit' },
            ' 上。社区交流在 ',
            { text: 'Discord', href: 'https://discord.com/invite/RbNPvG54' },
            '。公司动态发布在 ',
            { text: 'LinkedIn', href: 'https://www.linkedin.com/company/openlit/' },
            '。文档从 ',
            { text: 'docs.openlit.io', href: 'https://docs.openlit.io/latest/overview' },
            ' 开始。',
          ],
        },
      ],
    },
  ],
}
