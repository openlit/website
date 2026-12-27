import type en from '../../en/ui/improvements'
import type { Numbers } from 'lib/i18n/numbers'

/** Same shape as locales/en/ui/improvements.ts. */
const words: typeof en = {
  fix: (w: string) => `修复：${w}`,
  waste: (n: Numbers) => [
    `${n.compact(8000)} token 提示词`,
    '没开缓存',
    'FAQ 用 gpt-5',
    `重试 ${n.int(3)} 次`,
    '对话历史过长',
    '重复做嵌入',
  ],
  fixed: (w: string, v: string) => `已修复：${w}，每月省 ${v}。`,
  said: (w: string, v: string) => `${w}：已修复，省 ${v}`,
  saved: '已节省',
  play: '▶ 开始',
  playLabel: '玩“堵漏巡逻”，改进页面的小游戏',
}

export default words
