import type en from '../../en/ui/experiments-game'

/** Same shape as locales/en/ui/experiments-game.ts. */
const words: typeof en = {
  name: 'Đua Model của OpenLIT. Mũi tên trái phải để đổi sang model nhỏ hơn hoặc lớn hơn, Escape để thoát.',
  hint: 'Di chuột qua ba model hoặc dùng ← → để đổi',
  hintTouch: 'Chạm vào một model để đổi',
  goal: 'Chọn model hợp với đường: nhỏ cho dễ, lớn cho dốc. Đổi đúng vạch để tăng tốc, và luôn dẫn trước mốc chuẩn.',
  over: 'Mốc chuẩn bỏ xa rồi!',
  brag: (score: string) =>
    `Mình đổi model AI ngay giữa cuộc đua và tiết kiệm được ${score}. Đội kỹ thuật đòi tăng lương.`,
  lead: 'dẫn trước',
  sizes: ['Nhỏ', 'Vừa', 'Lớn'],
  baseline: 'mốc chuẩn',
  perfect: 'Hoàn hảo!',
  tooSmall: 'Nhỏ quá!',
  tooBig: 'Lớn quá, tốn tiền!',
  pass: 'CI đạt!',
  fail: 'CI trượt!',
  grey: 'Đường xám: hãy nhìn độ dốc',
}

export default words
