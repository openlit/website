import type en from '../../en/ui/game'

/** Same shape as locales/en/ui/game.ts. */
const words: typeof en = {
  wave: '波次',
  saved: '已节省',
  record: '新纪录！',
  best: '你的最高分',
  paused: '已暂停',
  again: '再玩一次',
  resume: '继续',
  exit: '退出游戏',
  games: {
    about: '钓鱼去',
    alerts: '敲尖峰',
    bumper: '碰碰车',
    'data-sources': '接管道',
    datasets: '装箱',
    evaluations: '你来当评委',
    experiments: '模型赛车',
    gateway: '预算保卫战',
    ghost: '捉鬼',
    improvements: '堵漏巡逻',
    pricing: '套餐弹珠台',
    river: '河流小游戏',
    roi: '平衡点',
    toolkit: '抛工具',
    topics: '话题快斩',
    wreck: '拆迁机器人',
  },
  brag: {
    about: (score: string) => `我去钓浪费掉的 AI 开支，钓上来 ${score}。那张意外账单跑掉了。`,
    alerts: (score: string) => `我赶在财务发现之前，敲掉了 ${score} 的 AI 开支尖峰。`,
    bumper: (score: string) => `我开碰碰车撞飞了 ${score} 的 AI 账单。暂时没人找我理赔。`,
    'data-sources': (score: string) => `我无证上岗当数据水管工，省下了 ${score}。小心地滑。`,
    datasets: (score: string) => `我把好样本装进箱子，省下了 ${score}。搬家公司，请联系我。`,
    evaluations: (score: string) => `我掐着表给 AI 的回答当评委，省下了 ${score}。机器人正在上诉。`,
    experiments: (score: string) => `我在比赛途中换 AI 模型，省下了 ${score}。维修组要求加薪。`,
    gateway: (score: string) => `我用激光枪从 AI 账单上打掉了 ${score}。是账单先动的手。`,
    ghost: (score: string) =>
      `我抓住了 AI 预算里闹事的鬼，省下了 ${score}。现在什么账单都吓不倒我。`,
    improvements: (score: string) => `我抡锤子堵预算漏洞，省下了 ${score}。别告诉水管工。`,
    pricing: (score: string) => `我打弹珠省下了 ${score}，并管这叫预算规划。`,
    river: (score: string) =>
      `我和一只背着火箭的水獭一起计量了 ${score} 个 AI token。活儿主要是水獭干的。`,
    roi: (score: string) =>
      `我把拿钱不干活的 AI 智能体踢下跷跷板，省下了 ${score}。人事想找我谈谈。`,
    toolkit: (score: string) => `我朝 AI 智能体扔工具，省下了 ${score}。它们还说了谢谢。`,
    topics: (score: string) => `我像切水果一样切 AI 问题，省下了 ${score}。只有垃圾信息有意见。`,
    wreck: (score: string) => `我用大铁球砸成本虫，省下了 ${score}。它们自找的。`,
  },
  title: (score: string, game: string) => `${game}得分 ${score}`,
  challenge: '你能超过吗？',
  star: '点个 Star',
  starNow: '顺手点个 Star！',
  share: {
    button: '分享',
    menu: '分享你的得分',
    copy: '复制文案',
    more: '更多应用',
    copied: '已复制',
    notCopied: '复制失败',
    message: {
      x: (brag: string) => `${brag}来超过我的得分：`,
      linkedin: (brag: string) =>
        `宣布一个职场好消息：${brag}\n\n虽然只是个浏览器小游戏，但我准备写进简历。你能超过我的得分吗？`,
      reddit: (brag: string) => `${brag}有人能在这个浏览器小游戏里超过我的得分吗？`,
      whatsapp: (brag: string) => `${brag}赌你超不过我的得分 😏`,
      telegram: (brag: string) => `🕹️ ${brag}轮到你了。`,
    },
  },
}

export default words
