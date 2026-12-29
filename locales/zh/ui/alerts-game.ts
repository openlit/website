import type en from '../../en/ui/alerts-game'

/** Same shape as locales/en/ui/alerts-game.ts. */
const words: typeof en = {
  name: 'OpenLIT 敲尖峰。左右方向键移动，空格键敲击，Esc 退出。',
  lives: '条命',
  hint: '柱子变红就点它，或用 ← → 和空格键',
  hintTouch: '柱子变红就点它',
  goal: '变红说明花费越过了告警线。在它冲到顶之前敲下去。',
  over: '预算花光了！',
  brag: (score: string) => `我赶在财务发现之前，敲掉了 ${score} 的 AI 开支尖峰。`,
  missed: '太晚了！',
  false: '误报！',
  close: '有些只是接近，等变红再敲',
  hats: '戴安全帽的要敲两下',
  rush: '奖励时间！全都敲',
  alert: '告警',
}

export default words
