import type en from '../../en/ui/ghost-game'

/** Same shape as locales/en/ui/ghost-game.ts. */
const words: typeof en = {
  name: 'Săn Ma của OpenLIT. Mũi tên trái phải để xoay đèn, Escape để thoát.',
  big: 'Con to sẽ tách làm đôi!',
  shy: 'Con xanh biết né. Hãy rọi khi mắt chúng lim dim',
  coins: 'xu còn lại',
  hint: 'Di chuột hoặc dùng ← → để rọi đèn',
  hintTouch: 'Kéo để rọi đèn',
  goal: 'Giữ ánh đèn trên con ma cho đến khi nó nổ. Đừng để chúng mang xu đi.',
  over: 'Bị vét sạch!',
  brag: (score: string) =>
    `Mình săn đám ma ám ngân sách AI và tiết kiệm được ${score}. Giờ hóa đơn nào mình cũng không sợ.`,
}

export default words
