import type en from '../../en/ui/river-scene'
import { numbers } from 'lib/i18n/numbers'
import { pct, type Bill } from '../../en/ui/river-scene'

const n = numbers('vi')

/** Same shape as locales/en/ui/river-scene.ts. */
const words: typeof en = {
  play: 'CHƠI',
  playLabel: 'Chơi trò dòng sông OpenLIT',
  lanes: { gateway: 'GATEWAY', sdk: 'SDK', source: 'DATA' },
  pairs: [
    { before: 'gpt-4o', after: 'trúng cache', figure: n.usd(0, 4) },
    { before: 'claude-sonnet', after: 'model rẻ hơn', figure: '−75%' },
    { before: 'gpt-4o', after: 'giá trị', figure: n.usdSigned(2.4, 2) },
    { before: 'gemini-pro', after: 'ROI', figure: '4,1×' },
    { before: `prompt ${n.compact(8000)} token`, after: 'cải thiện', figure: 'prompt −66%' },
  ],
  say: {
    bot: ['Trời. Lại hóa đơn.', `Ai gọi gpt-4o ${n.int(9000)} lần thế?`],
    laptop: ['Không trace. Chịu.', 'Có đáng tiền không đây?'],
    flag: ['Giữ được ngân sách!', 'Tuyệt vời!'],
    otter: ['Bọn mình dùng OpenLIT.', 'Đáp án như cũ, chi ít hơn!'],
  },
  talk: [
    (b: Bill) => `Hóa đơn AI ${n.usd(b.before, 2)} á?!`,
    (b: Bill) => `Tuyệt! Bên mình: ${n.usd(b.after, 2)}`,
    () => 'Agent nào tiêu hết vậy?',
    (b: Bill) => `Giảm ${pct(b)}%. ROI ${n.dec(b.before / b.after, 1)}x!`,
    () => 'Chẳng biết lượt nào đáng tiền.',
    () => 'OpenLIT tìm ra model rẻ hơn!',
    () => `Lại prompt ${n.compact(8000)} token.`,
    () => 'Đáp án như cũ. Chi ít hẳn!',
  ],
}

export default words
