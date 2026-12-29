import type en from '../../en/ui/experiments-game'

/** Same shape as locales/en/ui/experiments-game.ts. */
const words: typeof en = {
  name: 'OpenLIT 模型赛车。左右方向键换小一号或大一号的模型，Esc 退出。',
  hint: '把鼠标移到三个模型上，或用 ← → 更换',
  hintTouch: '点一个模型就换上它',
  goal: '模型要配路况：好走用小的，陡坡用大的。正好在分界处更换会加速，别被基线甩开。',
  over: '基线跑远了！',
  brag: (score: string) => `我在比赛途中换 AI 模型，省下了 ${score}。维修组要求加薪。`,
  lead: '领先',
  sizes: ['小', '中', '大'],
  baseline: '基线',
  perfect: '完美！',
  tooSmall: '太小了！',
  tooBig: '太大了，费钱！',
  pass: 'CI 通过！',
  fail: 'CI 失败！',
  grey: '灰色路段：看坡度判断',
}

export default words
