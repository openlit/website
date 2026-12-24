import type { Numbers } from 'lib/i18n/numbers'

/** Words of components/features/scenes/improvements.tsx. */
const words = {
  pullNext: 'Pull next weed',
  pullAll: 'Pull all',
  findMore: 'Find more waste',
  weeds: (n: Numbers) => [
    `${n.compact(8000)}-token prompt`,
    'No cache',
    'gpt-5 for FAQs',
    `${n.int(3)} retries`,
    'Long chat history',
    'Same embed twice',
    'Wordy replies',
    'Big model for tags',
  ],
  walking: (w: string) => `Going to the biggest saving: ${w}.`,
  pulled: (v: string) => `Pulled. ${v}, checking...`,
  verified: (w: string, v: string) => `Checked: ${w} saves ${v} a month.`,
  found: (v: string) => `Found ${v} more bits of waste.`,
  full: 'The bed is full. Pull some weeds first.',
  clean: 'No waste left. Find more?',
  saved: 'SAVED',
  next: 'NEXT',
  none: 'NONE',
  checking: 'CHECKING',
  verifiedTag: 'VERIFIED',
}

export default words
