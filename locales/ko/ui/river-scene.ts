import type en from '../../en/ui/river-scene'
import { numbers } from 'lib/i18n/numbers'
import { pct, type Bill } from '../../en/ui/river-scene'

const n = numbers('ko')

/** Same shape as locales/en/ui/river-scene.ts. */
const words: typeof en = {
  play: '플레이',
  playLabel: 'OpenLIT 리버 게임 하기',
  lanes: { gateway: '게이트웨이', sdk: 'SDK', source: '데이터' },
  pairs: [
    { before: 'gpt-4o', after: '캐시 적중', figure: n.usd(0, 4) },
    { before: 'claude-sonnet', after: '저렴한 모델', figure: '−75%' },
    { before: 'gpt-4o', after: '가치', figure: n.usdSigned(2.4, 2) },
    { before: 'gemini-pro', after: 'ROI', figure: '4.1×' },
    { before: `${n.compact(8000)} 토큰 프롬프트`, after: '개선', figure: '프롬프트 −66%' },
  ],
  say: {
    bot: ['으, 청구서가 또 왔네.', `누가 gpt-4o를 ${n.int(9000)}번 불렀어?`],
    laptop: ['트레이스가 없으니 깜깜해.', '이거 다 값어치는 해?'],
    flag: ['예산을 지켰다!', '야호!'],
    otter: ['우린 OpenLIT을 써요.', '답변은 그대로, 지출은 적게!'],
  },
  talk: [
    (b: Bill) => `우리 AI 청구서가 ${n.usd(b.before, 2)}?!`,
    (b: Bill) => `야호! 우린 ${n.usd(b.after, 2)}!`,
    () => '대체 어떤 에이전트가 다 쓴 거야?',
    (b: Bill) => `${pct(b)}% 절감. ROI ${n.dec(b.before / b.after, 1)}x!`,
    () => '어떤 호출이 제값을 하는지 모르겠어.',
    () => 'OpenLIT이 더 저렴한 모델을 찾았어!',
    () => `또 ${n.compact(8000)} 토큰 프롬프트야.`,
    () => '답변은 같은데 지출은 확 줄었어!',
  ],
}

export default words
