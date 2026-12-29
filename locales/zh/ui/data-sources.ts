import type en from '../../en/ui/data-sources'

/** Same shape as locales/en/ui/data-sources.ts. */
const words: typeof en = {
  connect: (s: string) => `连接 ${s}`,
  signals: ['链路', '指标', '日志'],
  copies: '复制份数',
  reading: (s: string) => `就地读取 ${s}，一份都没复制。`,
  readingStatus: (s: string) => `${s} 已连接，就地读取。复制份数：0。`,
  play: '▶ 开始',
  playLabel: '玩“接管道”，数据源页的小游戏',
}

export default words
