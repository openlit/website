import type en from '../../en/ui/river-scene'
import { numbers } from 'lib/i18n/numbers'
import { pct, type Bill } from '../../en/ui/river-scene'

const n = numbers('zh')

/** Same shape as locales/en/ui/river-scene.ts. */
const words: typeof en = {
  play: '开始',
  playLabel: '玩 OpenLIT 河流小游戏',
  lanes: { gateway: '网关', sdk: 'SDK', source: '数据源' },
  pairs: [
    { before: 'gpt-4o', after: '缓存命中', figure: n.usd(0, 4) },
    { before: 'claude-sonnet', after: '换便宜模型', figure: '−75%' },
    { before: 'gpt-4o', after: '价值', figure: n.usdSigned(2.4, 2) },
    { before: 'gemini-pro', after: 'ROI', figure: '4.1×' },
    { before: `${n.compact(8000)} token 提示词`, after: '优化', figure: '提示词 −66%' },
  ],
  say: {
    bot: ['唉，又来一张账单。', `谁把 gpt-4o 调了 ${n.int(9000)} 次？`],
    laptop: ['没有链路，毫无头绪。', '这些钱花得值吗？'],
    flag: ['预算守住了！', '耶！'],
    otter: ['我们用 OpenLIT。', '答案不变，花得更少！'],
  },
  talk: [
    (b: Bill) => `我们的 AI 账单 ${n.usd(b.before, 2)}？！`,
    (b: Bill) => `耶！我们的：${n.usd(b.after, 2)}`,
    () => '钱都是哪个智能体花的？',
    (b: Bill) => `省了 ${pct(b)}%，ROI ${n.dec(b.before / b.after, 1)}x！`,
    () => '不知道哪些调用值得。',
    () => 'OpenLIT 找到更便宜的模型了！',
    () => `又是 ${n.compact(8000)} token 的提示词。`,
    () => '答案一样，花费大减！',
  ],
}

export default words
