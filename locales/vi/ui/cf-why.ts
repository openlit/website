import type en from '../../en/ui/cf-why'
import { numbers } from 'lib/i18n/numbers'

const n = numbers('vi')

/** Same shape as locales/en/ui/cf-why.ts. */
const words: typeof en = {
  lead: 'Mọi thứ bạn cần để',
  phrases: [
    'thấy AI tốn bao nhiêu',
    'chứng minh AI đáng giá',
    'cắt phần không đáng',
    'tính giá từng lượt chạy',
  ],
  without: 'Không có OpenLIT',
  withoutBody:
    'Bạn đã thấy mỗi model tốn bao nhiêu. Điều không ai nói được là số tiền đó mang về những gì, nên buổi duyệt ngân sách nào cũng dựa vào cảm tính.',
  withSide: 'Có OpenLIT',
  withBody:
    'Chi phí của từng agent đặt cạnh những gì nó làm được: ticket đã đóng, giờ công tiết kiệm, bug bắt được. ROI từng agent, bằng con số mà bộ phận tài chính chấp nhận.',
  channel: '#ai-budget · tuần này',
  unread: (n: number) => `${n} chưa đọc`,
  withoutList: 'Những câu hỏi khi không có OpenLIT',
  withList: 'Giá trị khi có OpenLIT',
  alerts: [
    {
      tag: 'FIN',
      title: `“Tháng trước chi ${n.usdCompact(48_000)}, ta được gì?”`,
      sub: 'Tài chính, trong #ai-budget',
    },
    {
      tag: 'P1',
      title: `support-bot: chi ${n.usdCompact(14_000)}, chưa rõ giá trị`,
      sub: 'Dashboard chỉ có token, không có kết quả.',
    },
    {
      tag: 'CFO',
      title: '“Có gia hạn ngân sách AI không?”',
      sub: 'Ban lãnh đạo, trong #planning',
    },
    {
      tag: 'P2',
      title: '3 agent, chi phí như nhau, không biết agent nào sinh lời',
      sub: 'Có theo dõi mức dùng. Hiệu quả thì không.',
    },
    {
      tag: 'FIN',
      title: '“Cắt 30% chi tiêu AI. Cắt 30% nào?”',
      sub: 'Tài chính, trong #ai-budget',
    },
    {
      tag: 'OPS',
      title: '“Agent này có giúp ai đỡ tốn thời gian không?”',
      sub: 'Trưởng nhóm hỗ trợ, trong #ai-budget',
    },
  ],
  saves: [
    {
      what: `Xử lý xong ${n.int(3120)} ticket`,
      where: `support-bot · chi ${n.usdCompact(4100)}`,
      amount: 'ROI 4,8×',
    },
    {
      what: 'Tiết kiệm 410 giờ phân tích',
      where: `rag-search · chi ${n.usdCompact(3600)}`,
      amount: 'ROI 3,1×',
    },
    {
      what: 'Bắt 96 bug trước khi phát hành',
      where: `code-review · chi ${n.usdCompact(5100)}`,
      amount: 'ROI 2,0×',
    },
    {
      what: 'Model rẻ hơn, câu trả lời như cũ',
      where: 'triage · OpenLIT tìm ra',
      amount: n.per(n.usdSigned(-680), 'mo'),
    },
  ],
  wins: [
    { lead: 'Mang về', money: true, base: 9840, step: 31, tail: 'giá trị hôm nay' },
    { lead: 'Đã tính giá', money: false, base: 48210, step: 23, tail: 'lượt chạy hôm nay' },
    { lead: 'Tìm ra', money: true, base: 4310, step: 3, tail: 'cắt được mỗi tháng' },
  ],
}

export default words
