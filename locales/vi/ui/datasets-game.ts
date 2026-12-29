import type en from '../../en/ui/datasets-game'

/** Same shape as locales/en/ui/datasets-game.ts. */
const words: typeof en = {
  name: 'OpenLIT Xếp Thùng. Phím mũi tên để chọn và di chuyển, Space để nhặt và đặt, Escape để thoát.',
  lives: 'mạng',
  hint: 'Kéo mẫu từ băng chuyền vào thùng',
  hintTouch: 'Kéo mẫu từ băng chuyền vào thùng',
  goal: 'Lấp đầy một hàng hoặc một cột để đóng gói. Đừng để mẫu tốt rơi vào thùng rác.',
  over: 'Hết mạng!',
  brag: (score: string) =>
    `Mình xếp ví dụ tốt vào thùng và tiết kiệm được ${score}. Công ty chuyển nhà, gọi mình nhé.`,
  version: (v: string) => `Đã lưu ${v}`,
  broken: 'Mẫu bị nứt là dữ liệu xấu. Để chúng rơi vào thùng rác',
  sly: 'Mẫu xấu giờ trông giống mẫu tốt. Hãy để ý vết nứt',
  spoiled: 'Dữ liệu xấu!',
  lost: 'Mất một mẫu tốt!',
}

export default words
