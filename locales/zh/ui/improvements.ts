import type en from '../../en/ui/improvements'
import type { Numbers } from 'lib/i18n/numbers'

/** Same shape as locales/en/ui/improvements.ts. */
const words: typeof en = {
  pullNext: '拔下一棵草',
  pullAll: '全部拔掉',
  findMore: '再找浪费',
  weeds: (n: Numbers) => [
    `${n.compact(8000)} token 提示词`,
    '没开缓存',
    'FAQ 用 gpt-5',
    `重试 ${n.int(3)} 次`,
    '对话历史过长',
    '重复做嵌入',
    '回答太啰嗦',
    '打标签用大模型',
  ],
  walking: (w: string) => `先去省得最多的：${w}。`,
  pulled: (v: string) => `拔掉了，${v}，核实中……`,
  verified: (w: string, v: string) => `已核实：${w} 每月省 ${v}。`,
  found: (v: string) => `又找到 ${v} 处浪费。`,
  full: '菜地满了，先拔几棵草。',
  clean: '没有浪费了。再找找？',
  saved: '已节省',
  next: '下一个',
  none: '无',
  checking: '核实中',
  verifiedTag: '已核实',
}

export default words
