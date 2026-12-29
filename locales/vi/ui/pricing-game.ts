import type en from '../../en/ui/pricing-game'

/** Same shape as locales/en/ui/pricing-game.ts. */
const words: typeof en = {
  name: 'OpenLIT Pinball gói dịch vụ. Mũi tên trái và phải điều khiển cần gạt, phím Cách gạt cả hai, Esc để thoát.',
  balls: 'bóng còn lại',
  hint: 'Nhấn ← và → để gạt, hoặc nhấp vào mỗi bên',
  hintTouch: 'Chạm bên trái hoặc phải để gạt',
  goal: 'Mỗi cú chạm ghi lại token. Làm đầy gói, rồi bắn bóng qua cổng lên gói tiếp theo.',
  over: 'Hết bóng rồi!',
  brag: (score: string) => `Mình chơi pinball, tiết kiệm được ${score} và gọi đó là lập ngân sách.`,
  open: 'CỔNG MỞ!',
  shoot: 'Bắn bóng qua cổng để lên gói tiếp theo',
  top: 'Tầng cao nhất! Làm đầy để trúng lớn',
  jackpot: 'TRÚNG LỚN!',
  again: 'CỨU ĐƯỢC BÓNG!',
}

export default words
