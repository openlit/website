import type en from '../../en/ui/data-sources-game'

/** Same shape as locales/en/ui/data-sources-game.ts. */
const words: typeof en = {
  name: 'OpenLIT Nối Ống. Phím mũi tên chọn ống, Space để xoay, Escape để thoát.',
  lives: 'mạng',
  hint: 'Bấm vào ống để xoay, hoặc dùng phím mũi tên và Space',
  hintTouch: 'Chạm vào ống để xoay',
  goal: 'Nối kho đang sáng tới OpenLIT trước khi hết thanh thời gian. Đi qua tín hiệu để được thêm điểm.',
  over: 'Rò rỉ quá nhiều!',
  brag: (score: string) =>
    `Mình làm thợ ống nước dữ liệu không bằng cấp và tiết kiệm được ${score}. Coi chừng trơn trượt.`,
  joined: 'Đã nối!',
  spilled: 'Rò rỉ!',
  two: 'Giờ có thể có hai kho cùng chờ',
}

export default words
