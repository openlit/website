import type en from '../../en/ui/alerts-game'

/** Same shape as locales/en/ui/alerts-game.ts. */
const words: typeof en = {
  name: 'Đập Cú Tăng Vọt của OpenLIT. Mũi tên trái phải để di chuyển, phím cách để đập, Escape để thoát.',
  lives: 'mạng',
  hint: 'Nhấp vào cột khi nó chuyển đỏ, hoặc dùng ← → và phím cách',
  hintTouch: 'Chạm vào cột khi nó chuyển đỏ',
  goal: 'Màu đỏ nghĩa là chi tiêu đã vượt ngưỡng cảnh báo. Đập trước khi nó chạm đỉnh.',
  over: 'Hết sạch ngân sách!',
  brag: (score: string) =>
    `Mình đã đập ${score} chi phí AI tăng vọt trước khi phòng tài chính kịp nhận ra.`,
  missed: 'Muộn rồi!',
  false: 'Báo động nhầm!',
  close: 'Có cột chỉ tới gần. Hãy đợi màu đỏ',
  hats: 'Cột đội mũ cứng phải đập hai lần',
  rush: 'Thưởng! Đập tất cả',
  alert: 'BÁO',
}

export default words
