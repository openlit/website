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
  start: '点一下，升一级！',
  next: '升一级',
  home: '回家',
}

export default words
