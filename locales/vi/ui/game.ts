import type en from '../../en/ui/game'

/** Same shape as locales/en/ui/game.ts. */
const words: typeof en = {
  wave: 'Đợt',
  saved: 'đã tiết kiệm',
  record: 'Kỷ lục mới!',
  best: 'Kỷ lục của bạn',
  paused: 'Tạm dừng',
  again: 'Chơi lại',
  resume: 'Chơi tiếp',
  exit: 'Thoát trò chơi',
  share: {
    button: 'Chia sẻ',
    menu: 'Chia sẻ điểm của bạn',
    copy: 'Sao chép lời nhắn',
    more: 'Ứng dụng khác',
    copied: 'Đã sao chép',
    notCopied: 'Không sao chép được',
    message: {
      x: (brag: string) => `${brag} Vượt điểm mình đi:`,
      linkedin: (brag: string) =>
        `Xin báo một tin vui trong sự nghiệp. ${brag}\n\nChỉ là game trên trình duyệt thôi, nhưng mình sẽ ghi vào CV. Bạn vượt được điểm của mình không?`,
      reddit: (brag: string) =>
        `${brag} Có ai vượt được điểm của mình trong game trình duyệt này không?`,
      whatsapp: (brag: string) => `${brag} Đố bạn vượt được điểm mình 😏`,
      telegram: (brag: string) => `🕹️ ${brag} Đến lượt bạn.`,
    },
  },
}

export default words
