import type en from '../../en/ui/wreck-game'

/** Same shape as locales/en/ui/wreck-game.ts. */
const words: typeof en = {
  name: 'OpenLIT 拆迁机器人。左右方向键移动吊车，按 Esc 退出。',
  armour: '戴头盔的虫子！更快地砸，或砸两次',
  flyers: '会飞的虫子！荡得更高',
  hint: '移动鼠标或按 ← → 甩动铁球',
  hintTouch: '拖动来甩动铁球',
  goal: '甩动铁球，在成本虫吃掉你的技术栈之前砸飞它们。',
  over: '技术栈被吃光了！',
  brag: (score: string) => `我用大铁球砸成本虫，省下了 ${score}。它们自找的。`,
}

export default words
