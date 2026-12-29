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
