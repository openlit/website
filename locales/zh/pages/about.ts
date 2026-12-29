import type { ABOUT as En_ABOUT } from '@/data/about'

/** /zh/about-us. Same shape as data/about.ts. */
export const ABOUT: typeof En_ABOUT = {
  meta: {
    title: '关于 OpenLIT：看清 AI 成本与回报的平台',
    description:
      'OpenLIT 帮助团队看清 AI 花了多少、值多少。了解我们的故事与使命，认识在 GitHub 上共建 OpenLIT 的贡献者。',
    keywords: ['关于 OpenLIT', 'OpenLIT 团队', 'OpenLIT 贡献者', 'AI 成本与 ROI', 'AI 智能体成本'],
    schemaDescription:
      'OpenLIT 是 AI 成本与 ROI 平台：每个 AI 智能体花了多少、结果值多少，以及哪里可以省。',
  },
  crumbs: { home: '首页', page: '关于' },
  title: '关于',
  hero: {
    line: '我们帮团队看清 AI 值多少。',
    pixel: '认识 OpenLIT',
    sub: 'OpenLIT 是 AI 成本与 ROI 平台：每个智能体花了多少、结果值多少、哪里可以省。由团队和社区贡献者公开共建。',
    play: '和水獭一起钓鱼',
  },
  mission: {
    title: '我们的使命',
    body: 'AI 正在改变软件的构建方式，也在改变公司的花钱方式。每个运行智能体的团队都应该知道每个智能体花了多少、带回了多少，而且是能核对的数字。帮他们做到这一点，就是我们的使命。',
  },
  story: {
    title: '我们的故事',
    chapters: [
      {
        title: '起点',
        body: 'OpenLIT 起源于上线 AI 应用时的痛点：看不清调用链、成本和质量。团队在 AI 上花钱，却不知道钱花到了哪里。',
      },
      {
        title: '我们做了什么',
        body: '围绕模型的一整个平台：每次调用都经过的网关、可以探索的追踪、保障质量的评估与实验，以及每次运行的成本。',
      },
      {
        title: '我们要去哪里',
        body: '从成本走向价值：每个智能体的 ROI、替你找到并核实的节省，以及给不想自己运维的团队准备的 OpenLIT Cloud。',
      },
    ],
  },
  numbers: {
    title: '数字一览',
    stars: { label: 'openlit/openlit 的 GitHub 星标', tag: '星标' },
    contributors: { label: '贡献过代码的人', tag: '团队' },
    downloads: { label: 'SDK 下载量', tag: 'SDK' },
  },
  values: {
    title: '我们相信',
    items: [
      { title: '能核对的数字', body: '每一笔成本、价值和节省，都能追溯到背后的运行。' },
      { title: '数据归你所有', body: 'OpenLIT 在你存放遥测数据的地方读取，不会把它复制出去。' },
      {
        title: '自己运行，免费',
        body: '自托管版在你自己的服务器上免费使用，单点登录和角色都包含在内。',
      },
      { title: '公开共建', body: '我们的工作在 GitHub 上进行，由使用它的人一起塑造。' },
    ],
  },
  contributors: {
    title: '背后的人',
    before: '所有为 ',
    after: ' 贡献过代码的人，实时从 GitHub 加载。',
    count: (n: string) => `${n} 位贡献者`,
    tooltip: (login: string, n: string) => `${login} · ${n} 次贡献`,
    become: '成为贡献者',
    you: '你？',
    loading: '正在加载贡献者',
  },
  join: {
    title: '加入我们',
    body: 'OpenLIT 随着贡献者、用户和他们的反馈一起成长。修一个 bug，加一个集成，或者告诉我们下一步该做什么。',
    contribute: { label: '在 GitHub 上贡献', body: '修复 bug、添加集成、完善文档。' },
    star: { label: '给项目点星', body: '在 GitHub 上关注每次发布。' },
    docs: { label: '阅读文档', body: '快速上手，探索平台。' },
  },
}
