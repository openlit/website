import type en from '../../en/ui/topics-game'

/** Same shape as locales/en/ui/topics-game.ts. */
const words: typeof en = {
  name: 'Chém Chủ Đề của OpenLIT. Phím mũi tên để đưa lưỡi kiếm, Escape để thoát.',
  left: 'lượt trượt còn lại',
  hint: 'Quét chuột qua các câu hỏi, hoặc dùng phím mũi tên',
  hintTouch: 'Vuốt qua các câu hỏi',
  goal: 'Chém câu hỏi trước khi rơi. Từ ba câu cùng màu liên tiếp là tìm ra một chủ đề.',
  over: 'Trượt nhiều quá rồi!',
  brag: (score: string) =>
    `Mình chém câu hỏi AI như chém hoa quả và tiết kiệm được ${score}. Chỉ có spam là phàn nàn.`,
  spam: 'RÁC',
  spamCut: 'Tin rác! −2',
  tipSpam: 'Màu đỏ là tin rác. Đừng chém',
  tipHot: 'Chủ đề nóng! Chém liên tục vào nó',
}

export default words
