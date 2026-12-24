import type en from '../../en/ui/levels-scene'

/** Same shape as locales/en/ui/levels-scene.ts. */
const words: typeof en = {
  levels: ['Tự host', 'Free', 'Pro', 'Max', 'Enterprise'],
  say: [
    'Tự host: miễn phí, trên máy chủ của tôi.',
    (zero: string) => `Free: bắt đầu với ${zero}.`,
    'Pro: thêm chỗ để lớn.',
    'Max: dư dả nhất.',
    'Enterprise: cả công ty cùng dùng!',
  ],
  start: 'Chạm để lên cấp!',
  next: 'Lên cấp',
  home: 'Về nhà',
}

export default words
