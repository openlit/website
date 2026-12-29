import type en from '../../en/ui/about-game'

/** Same shape as locales/en/ui/about-game.ts. */
const words: typeof en = {
  name: 'OpenLIT Đi câu cá. Mũi tên trái và phải lái lưỡi câu, phím Cách thu dây, Esc để thoát.',
  lines: 'dây câu còn lại',
  hint: 'Di chuột hoặc dùng ← → để lái. Nhấp hoặc phím Cách để thu dây',
  hintTouch: 'Kéo để lái lưỡi câu',
  goal: 'Mỗi con cá là một lượt gọi AI. Né chúng khi thả xuống, bắt chúng khi kéo lên. Con phát sáng là khoản chi lãng phí.',
  over: 'Hết dây câu rồi!',
  brag: (score: string) =>
    `Mình đi câu chi phí AI lãng phí và kéo lên được ${score}. Hóa đơn bất ngờ thì sổng mất.`,
  deep: 'Giờ bắt càng nhiều càng tốt. Hóa đơn bất ngờ sẽ làm đứt dây!',
  whale: 'Có con gì rất to dưới đó',
  snap: 'ĐỨT DÂY!',
}

export default words
