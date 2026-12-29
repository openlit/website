import type en from '../../en/ui/toolkit-game'

/** Same shape as locales/en/ui/toolkit-game.ts. */
const words: typeof en = {
  name: 'OpenLIT Ném Đồ Nghề. Lên xuống để chọn kệ, Space để ném, trái để đổi, phải để phát hành, Escape để thoát.',
  lives: 'mạng',
  hint: 'Bấm vào kệ để ném công cụ, hoặc dùng ↑ ↓ và Space',
  hintTouch: 'Chạm vào kệ để ném công cụ',
  goal: 'Đưa cho mỗi agent đúng công cụ nó cần trước khi nó tới bàn. Chạm vào công cụ để đổi.',
  over: 'Agent đã tới bàn!',
  brag: (score: string) =>
    `Mình ném đồ nghề vào AI agent và tiết kiệm được ${score}. Chúng còn cảm ơn.`,
  hand: 'ĐANG CẦM',
  swap: '⇅ ĐỔI',
  publish: 'PHÁT HÀNH',
  published: (v: string) => `${v} đã tới mọi agent!`,
  ready: 'Có thể phát hành: mọi agent nhận công cụ cùng lúc',
  four: 'Công cụ thứ tư: MCP server',
  two: 'Agent lớn cần hai công cụ',
  fast: 'Vài agent đang vội',
  reached: 'Trễ rồi!',
}

export default words
