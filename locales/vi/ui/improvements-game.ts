import type en from '../../en/ui/improvements-game'

/** Same shape as locales/en/ui/improvements-game.ts. */
const words: typeof en = {
  name: 'OpenLIT Đội vá rò rỉ. Phím mũi tên để di chuyển, Space để gõ búa, Escape để thoát.',
  fixed: 'chỗ đã vá',
  hint: 'Di chuột rồi giữ để gõ búa. Hoặc phím mũi tên và Space',
  hintTouch: 'Kéo tới chỗ rò rồi giữ để gõ búa',
  goal: 'Mỗi chỗ rò là một khoản lãng phí. Vá chỗ tốn nhất trước để tăng hệ số nhân. Đừng để bể cạn.',
  over: 'Bể cạn rồi!',
  brag: (score: string) =>
    `Mình lấy búa vá chỗ rò rỉ ngân sách và tiết kiệm được ${score}. Đừng mách thợ ống nước.`,
  tank: 'NGÂN SÁCH CÒN',
  next: 'RÒ TỐN NHẤT',
  undone: 'Rò lại rồi!',
  costliest: 'Nhãn cam là chỗ rò tốn nhất. Cứ vá chỗ đó trước để đạt ×5',
  shaky: 'Có chỗ vá không chắc. Thấy tấm thép rung thì gõ thêm một búa',
}

export default words
