import type en from '../../en/ui/levels-scene'

/** Same shape as locales/en/ui/levels-scene.ts. */
const words: typeof en = {
  levels: ['自托管', 'Free', 'Pro', 'Max', '企业版'],
  say: [
    '自托管：在自己的服务器上免费跑。',
    (zero: string) => `Free：${zero} 起步。`,
    'Pro：更多成长空间。',
    'Max：最充足的余量。',
    '企业版：整个公司都用上！',
  ],
  tracks: (n: string) => `每月 ${n} token`,
  play: '▶ 开始',
  playLabel: '玩套餐弹珠台，定价页的小游戏',
}

export default words
