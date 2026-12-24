import type en from '../../en/ui/roi-monitor'
import { numbers } from 'lib/i18n/numbers'

const n = numbers('vi')

/** Same shape as locales/en/ui/roi-monitor.ts. */
const words: typeof en = {
  channels: { Trace: 'Trace', Spend: 'Chi tiêu', ROI: 'ROI' },
  ch: 'KÊNH',
  channelList: 'Kênh màn hình',
  readsFrom: 'Đọc từ',
  request: 'yêu cầu',
  ask: '“tiền hoàn đâu rồi?”',
  kinds: ['model', 'kho', 'công cụ', 'agent'],
  metas: [
    '',
    `812 tok · ${n.usd(0.0031, 4)}`,
    `6 mục · ${n.ms(42)}`,
    n.ms(120),
    n.usd(0.0002, 4),
    `${n.compact(1100)} tok · ${n.usd(0.004, 4)}`,
  ],
  byProvider: 'CHI THEO NHÀ CUNG CẤP · THÁNG NÀY',
  whereToSave: 'TIẾT KIỆM Ở ĐÂU',
  perMonth: '/THÁNG',
  fixes: [
    ['gpt-4o → gpt-4o-mini cho câu có/không', n.per(n.usdSigned(-2140), 'mo')],
    ['cache truy vấn kb.refunds', n.per(n.usdSigned(-1320), 'mo')],
    [`rút gọn system prompt ${n.compact(8000)} token`, n.per(n.usdSigned(-850), 'mo')],
  ],
  stats: [
    { label: 'TRƯỚC KHI CÓ AI', note: 'mỗi tháng, làm tay' },
    { label: 'KHI CÓ AI', note: `${n.usd(12_840)} AI + duyệt` },
    { label: 'ROI', note: 'tiết kiệm ÷ chi AI' },
  ],
  weeks: 'TRƯỚC VÀ SAU KHI CÓ AI · 12 TUẦN',
  before: 'TRƯỚC',
  withAi: 'CÓ AI',
  byAgent: 'ROI TỪNG AGENT',
  saved: 'THÁNG NÀY ĐÃ TIẾT KIỆM:',
  agents: '3 agent',
}

export default words
