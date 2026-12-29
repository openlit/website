import type en from '../../en/ui/about-game'

/** Same shape as locales/en/ui/about-game.ts. */
const words: typeof en = {
  name: 'OpenLIT 钓鱼去。左右方向键控制鱼钩，空格键收线，Esc 键退出。',
  lines: '剩余鱼线',
  hint: '移动鼠标或按 ← → 控制鱼钩，点击或按空格收线',
  hintTouch: '拖动来控制鱼钩',
  goal: '每条鱼都是一次 AI 调用。下沉时躲开，上浮时尽量钓。发光的是浪费的支出。',
  over: '鱼线用完了！',
  brag: (score: string) => `我去钓浪费掉的 AI 开支，钓上来 ${score}。那张意外账单跑掉了。`,
  deep: '现在尽量多钓。意外账单会咬断鱼线！',
  whale: '下面有个大家伙',
  snap: '鱼线断了！',
}

export default words
