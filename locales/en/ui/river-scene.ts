import type { Via } from '@/components/home/river-scene'
import type { SpriteName } from '@/components/home/pixel-critters'
import { numbers } from 'lib/i18n/numbers'

export type Bill = { before: number; after: number }
/** How much of the bill OpenLIT saved, in percent. */
export const pct = (b: Bill) => Math.round((1 - b.after / b.before) * 100)

const n = numbers('en')

/** Words of components/home/river-scene.tsx. */
const words = {
  play: 'PLAY',
  playLabel: 'Play the OpenLIT river game',
  lanes: { gateway: 'GATEWAY', sdk: 'OTEL', source: 'DATA' } as Record<Via, string>,
  pairs: [
    { before: 'gpt-4o', after: 'cache hit', figure: n.usd(0, 4) },
    { before: 'claude-sonnet', after: 'cheaper model', figure: '−75%' },
    { before: 'gpt-4o', after: 'value', figure: n.usdSigned(2.4, 2) },
    { before: 'gemini-pro', after: 'ROI', figure: '4.1×' },
    { before: `${n.compact(8000)}-token prompt`, after: 'improvement', figure: 'prompt −66%' },
  ],
  say: {
    bot: ['Ugh. Another invoice.', `Who called gpt-4o ${n.int(9000)} times?`],
    laptop: ['No traces. No clue.', 'Is any of this worth it?'],
    flag: ['Budget held!', 'Woohoo!'],
    otter: ['We run on OpenLIT.', 'Same answers, less spend!'],
  } as Partial<Record<SpriteName, string[]>>,
  talk: [
    (b: Bill) => `Our AI bill is ${n.usd(b.before, 2)}?!`,
    (b: Bill) => `Woohoo! Ours: ${n.usd(b.after, 2)}`,
    () => 'Which agent spent all that?',
    (b: Bill) => `Saved ${pct(b)}%. ROI ${n.dec(b.before / b.after, 1)}x!`,
    () => 'No idea which calls are worth it.',
    () => 'OpenLIT found a cheaper model!',
    () => `${n.compact(8000)}-token prompt. Again.`,
    () => 'Same answers. Way less spend!',
  ],
}

export default words
