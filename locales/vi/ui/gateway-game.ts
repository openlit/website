import type en from '../../en/ui/gateway-game'

/** Same shape as locales/en/ui/gateway-game.ts. */
const words: typeof en = {
  name: 'OpenLIT Bảo vệ ngân sách. Phím mũi tên để di chuyển, Space để bắn, Escape để thoát.',
  tokens: 'token đã chuyển',
  overspent: 'Chi vượt',
  hint: 'Mũi tên để di chuyển, Space để bắn',
  hintTouch: 'Kéo để di chuyển',
  goal: 'Bắn các lượt gọi đang rơi để giảm giá. Lượt nào chạm đất nguyên giá sẽ ăn vào ngân sách.',
  over: 'Vượt ngân sách!',
  brag: (score: string) => `Mình cầm súng bắn bay ${score} khỏi hóa đơn AI. Hóa đơn gây sự trước.`,
  huge: 'PROMPT KHỔNG LỒ',
  down: (p: string) => `${p} bị sập! Hãy bắt lấy dự phòng.`,
  up: (p: string) => `${p} đã hoạt động lại.`,
  hugeComes: 'Prompt khổng lồ đang tới!',
  free: 'Miễn phí',
  blocked: 'Đã chặn',
  powers: {
    cache: 'Cache',
    fallback: 'Dự phòng',
    routing: 'Định tuyến',
    cap: 'Trần ngân sách',
  },
  got: {
    cache: 'Trúng cache: lượt lặp miễn phí',
    fallback: 'Dự phòng: đã chuyển hướng',
    routing: 'Định tuyến: bắn ba tia',
    cap: 'Trần ngân sách: chặn 3 lần lọt tới',
  },
}

export default words
