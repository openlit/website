import type en from '../../en/ui/improvements-game'

/** Same shape as locales/en/ui/improvements-game.ts. */
const words: typeof en = {
  name: 'OpenLIT 堵漏巡逻。方向键移动，空格敲锤，Esc 离开。',
  fixed: '处已修复',
  hint: '移动鼠标，按住敲锤。也可用方向键和空格',
  hintTouch: '拖到漏点上，按住敲锤',
  goal: '每个漏点都是浪费。先堵最贵的，倍数就会上涨。别让金库见底。',
  over: '金库见底了！',
  brag: (score: string) => `我抡锤子堵预算漏洞，省下了 ${score}。别告诉水管工。`,
  tank: '剩余预算',
  next: '最贵的漏点',
  undone: '又漏了！',
  costliest: '橙色标签是最贵的漏点。一直先堵它，倍数可到 ×5',
  shaky: '有些修复不牢靠。看到钢板抖动，再敲一下',
}

export default words
