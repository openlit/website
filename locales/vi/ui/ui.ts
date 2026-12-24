import type en from '../../en/ui/ui'

/** Same shape as locales/en/ui/ui.ts. */
const words: typeof en = {
  docs: 'Tài liệu',
  howItWorks: 'Cách hoạt động',
  atAGlance: 'Tổng quan',
  whatsInside: 'Có gì bên trong',
  questions: 'Câu hỏi thường gặp',
  worksWellWith: 'Kết hợp tốt với',
  allFeatures: 'Tất cả tính năng',
  waitlistBlock: 'Tham gia danh sách chờ OpenLIT Cloud',
  showAnswer: 'Xem câu trả lời',
  hideAnswer: 'Ẩn câu trả lời',
  answer: 'Trả lời',
  measures: 'OpenLIT đo những gì',
  playScene: 'Tương tác với cảnh',
  agentConfirm: (what: string) => `Một AI agent muốn: ${what}. Cho phép chứ?`,
}

export default words
