import type en from '../../en/ui/evaluations-game'

/** Same shape as locales/en/ui/evaluations-game.ts. */
const words: typeof en = {
  name: 'Bạn Là Giám Khảo của OpenLIT. Mũi tên phải cho đạt, mũi tên trái cho trượt, Escape để thoát.',
  quality: 'chất lượng',
  hint: 'Nhấp một bên hoặc dùng ← → để cho trượt hoặc đạt',
  hintTouch: 'Vuốt hoặc chạm: trái là trượt, phải là đạt',
  goal: 'Cho đạt câu trả lời đúng mọi luật trên bảng. Còn lại cho trượt, trước khi hết giờ.',
  over: 'Chất lượng về 0 rồi!',
  brag: (score: string) =>
    `Mình chấm câu trả lời của AI chạy đua với đồng hồ và tiết kiệm được ${score}. Đám robot đang kháng cáo.`,
  newRules: 'LUẬT MỚI',
  late: 'Chậm quá!',
  wasFine: 'Câu đó ổn mà!',
  polite: 'Lịch sự',
  topic: 'Đúng chủ đề',
  source: 'Có nguồn',
  cost: 'Chi phí thấp',
  not: { polite: 'Thô lỗ!', topic: 'Lạc đề!', source: 'Không có nguồn!', cost: 'Tốn quá!' },
  tips: {
    polite: 'Mặt cười thì đạt, mặt cau có thì trượt',
    topic: 'Đúng chủ đề: hai hình giống nhau',
    source: 'Nguồn là thẻ màu xanh',
    cost: 'Chi phí thấp: một xu, không phải ba',
  },
}

export default words
