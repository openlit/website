import type en from '../../en/ui/bumper-game'

/** Same shape as locales/en/ui/bumper-game.ts. */
const words: typeof en = {
  name: 'Xe Điện Đụng của OpenLIT. Mũi tên trái phải để lái, phím cách để tăng tốc, Escape để thoát.',
  lives: 'mạng',
  hint: 'Di chuột hoặc dùng ← → để lái. Nhấp hoặc phím cách để tăng tốc',
  hintTouch: 'Kéo để lái, chạm để tăng tốc',
  goal: 'Hóa đơn rút cạn ngân sách của agent. Húc chúng rơi để đầy lại.',
  over: 'Hết lượt!',
  brag: (score: string) => `Mình lái xe điện húc văng ${score} hóa đơn AI. Chưa ai đòi bảo hiểm.`,
  budget: 'ngân sách còn lại',
  overBudget: 'Vượt ngân sách!',
  big: 'Hóa đơn lớn rất nặng. Tăng tốc mà húc!',
  late: 'Xe đỏ sẽ lao tới. Tăng tốc húc thẳng vào!',
}

export default words
