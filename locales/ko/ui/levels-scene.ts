import type en from '../../en/ui/levels-scene'

/** Same shape as locales/en/ui/levels-scene.ts. */
const words: typeof en = {
  levels: ['셀프 호스팅', 'Free', 'Pro', 'Max', 'Enterprise'],
  say: [
    '셀프 호스팅: 내 서버에서 무료로.',
    (zero: string) => `Free: ${zero}로 시작해요.`,
    'Pro: 성장할 여유가 더 생겨요.',
    'Max: 가장 넉넉해요.',
    'Enterprise: 회사 전체가 함께!',
  ],
  start: '눌러서 레벨 업!',
  next: '레벨 업',
  home: '처음으로',
}

export default words
