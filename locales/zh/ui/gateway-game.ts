import type en from '../../en/ui/gateway-game'

/** Same shape as locales/en/ui/gateway-game.ts. */
const words: typeof en = {
  name: 'OpenLIT 预算保卫战。方向键移动，空格键射击，按 Esc 退出。',
  tokens: 'token 已路由',
  overspent: '超支',
  hint: '方向键移动，空格射击',
  hintTouch: '拖动来移动',
  goal: '击中落下的调用，砍掉成本。原价落地的调用会吃掉你的预算。',
  over: '超预算了！',
  brag: (score: string) => `我用激光枪从 AI 账单上打掉了 ${score}。是账单先动的手。`,
  huge: '超长提示词',
  down: (p: string) => `${p} 宕机了！接住故障转移。`,
  up: (p: string) => `${p} 已恢复。`,
  hugeComes: '超长提示词来袭！',
  free: '免费',
  blocked: '已拦截',
  powers: {
    cache: '缓存',
    fallback: '故障转移',
    routing: '智能路由',
    cap: '预算上限',
  },
  got: {
    cache: '缓存命中：重复调用免费',
    fallback: '故障转移：调用已改道',
    routing: '智能路由：三连发',
    cap: '预算上限：拦下接下来 3 次漏网',
  },
}

export default words
