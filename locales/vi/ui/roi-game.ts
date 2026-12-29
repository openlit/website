import type en from '../../en/ui/roi-game'

/** Same shape as locales/en/ui/roi-game.ts. */
const words: typeof en = {
  name: 'OpenLIT Điểm cân bằng. Mũi tên trái phải để chạy, Space để đá, Escape để thoát.',
  budget: '% ngân sách còn lại',
  hint: 'Di chuột hoặc dùng ← → để chạy. Nhấp hoặc Space để đá',
  hintTouch: 'Kéo để chạy, chạm để đá',
  goal: 'Agent ăn dần ngân sách, đá quý chúng kiếm được sẽ bù lại. Chạy về phía đối diện để giữ xà thăng bằng, kẻo chúng trượt xuống.',
  over: 'Hết ngân sách rồi!',
  brag: (score: string) =>
    `Mình đá mấy AI agent ăn lương quá cao khỏi bập bênh và tiết kiệm được ${score}. Phòng nhân sự muốn hỏi chuyện.`,
  lost: 'Mất một agent!',
  paid: 'Hoàn vốn!',
  poor: 'Agent đỏ tốn nhiều hơn kiếm được. Đá nó xuống',
  big: 'Agent lớn tốn hơn nhưng kiếm nhiều hơn. Coi chừng nghiêng',
}

export default words
