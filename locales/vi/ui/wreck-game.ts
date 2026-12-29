import type en from '../../en/ui/wreck-game'

/** Same shape as locales/en/ui/wreck-game.ts. */
const words: typeof en = {
  name: 'OpenLIT Robot Phá Dỡ. Mũi tên trái phải để trượt cần cẩu, Escape để thoát.',
  armour: 'Bọ đội mũ! Đập nhanh hơn hoặc hai lần',
  flyers: 'Bọ bay! Vung cao hơn',
  hint: 'Di chuột hoặc dùng ← → để vung',
  hintTouch: 'Kéo để vung',
  goal: 'Vung quả cầu. Đập bay bọ chi phí trước khi chúng ăn hết stack của bạn.',
  over: 'Stack bị ăn hết rồi!',
  brag: (score: string) =>
    `Mình vung quả cầu sắt vào lũ bọ chi phí và tiết kiệm được ${score}. Tại chúng cả.`,
}

export default words
