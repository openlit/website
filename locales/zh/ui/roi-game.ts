import type en from '../../en/ui/roi-game'

/** Same shape as locales/en/ui/roi-game.ts. */
const words: typeof en = {
  name: 'OpenLIT 平衡点。左右方向键奔跑，空格踢，Esc 离开。',
  budget: '% 预算剩余',
  hint: '移动鼠标或用 ← → 奔跑，点击或按空格踢',
  hintTouch: '拖动在横梁上奔跑，轻点踢',
  goal: '智能体消耗预算，它们赚的宝石会补上。跑到重的另一边保持横梁平衡，不然它们会滑下去。',
  over: '预算用完了！',
  brag: (score: string) =>
    `我把拿钱不干活的 AI 智能体踢下跷跷板，省下了 ${score}。人事想找我谈谈。`,
  lost: '丢了一个智能体！',
  paid: '回本了！',
  poor: '红色智能体花的比赚的多，把它踢下去',
  big: '更大的智能体花得多，赚得也多。小心倾斜',
}

export default words
