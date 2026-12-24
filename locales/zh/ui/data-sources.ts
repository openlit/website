import type en from '../../en/ui/data-sources'

/** Same shape as locales/en/ui/data-sources.ts. */
const words: typeof en = {
  connect: (s: string) => `连接 ${s}`,
  signals: ['链路', '指标', '日志'],
  copies: '复制份数',
  connected: '已连接',
  zero: '+0 份副本',
  reading: (s: string) => `就地读取 ${s}，一份都没复制。`,
  readingStatus: (s: string, n: number) => `${s} 已连接，就地读取。已连接 ${n}/4，复制份数：0。`,
  closed: (s: string, n: number) => `${s} 已断开。已连接 ${n}/4，复制份数：0。`,
  closedSay: (s: string) => `${s} 阀门已关。`,
}

export default words
