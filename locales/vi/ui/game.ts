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
  games: {
    about: 'Đi câu cá',
    alerts: 'Đập Cú Tăng Vọt',
    bumper: 'Xe Điện Đụng',
    'data-sources': 'Nối Ống',
    datasets: 'Xếp Thùng',
    evaluations: 'Bạn Là Giám Khảo',
    experiments: 'Đua Model',
    gateway: 'Bảo vệ ngân sách',
    ghost: 'Săn Ma',
    improvements: 'Đội vá rò rỉ',
    pricing: 'Pinball gói dịch vụ',
    river: 'Vượt sông',
    roi: 'Điểm cân bằng',
    toolkit: 'Ném Đồ Nghề',
    topics: 'Chém Chủ Đề',
    wreck: 'Robot Phá Dỡ',
  },
  brag: {
    about: (score: string) =>
      `Mình đi câu chi phí AI lãng phí và kéo lên được ${score}. Hóa đơn bất ngờ thì sổng mất.`,
    alerts: (score: string) =>
      `Mình đã đập ${score} chi phí AI tăng vọt trước khi phòng tài chính kịp nhận ra.`,
    bumper: (score: string) =>
      `Mình lái xe điện húc văng ${score} hóa đơn AI. Chưa ai đòi bảo hiểm.`,
    'data-sources': (score: string) =>
      `Mình làm thợ ống nước dữ liệu không bằng cấp và tiết kiệm được ${score}. Coi chừng trơn trượt.`,
    datasets: (score: string) =>
      `Mình xếp ví dụ tốt vào thùng và tiết kiệm được ${score}. Công ty chuyển nhà, gọi mình nhé.`,
    evaluations: (score: string) =>
      `Mình chấm câu trả lời của AI chạy đua với đồng hồ và tiết kiệm được ${score}. Đám robot đang kháng cáo.`,
    experiments: (score: string) =>
      `Mình đổi model AI ngay giữa cuộc đua và tiết kiệm được ${score}. Đội kỹ thuật đòi tăng lương.`,
    gateway: (score: string) =>
      `Mình cầm súng bắn bay ${score} khỏi hóa đơn AI. Hóa đơn gây sự trước.`,
    ghost: (score: string) =>
      `Mình săn đám ma ám ngân sách AI và tiết kiệm được ${score}. Giờ hóa đơn nào mình cũng không sợ.`,
    improvements: (score: string) =>
      `Mình lấy búa vá chỗ rò rỉ ngân sách và tiết kiệm được ${score}. Đừng mách thợ ống nước.`,
    pricing: (score: string) =>
      `Mình chơi pinball, tiết kiệm được ${score} và gọi đó là lập ngân sách.`,
    river: (score: string) =>
      `Mình và một chú rái cá gắn tên lửa đã đo ${score} token AI. Rái cá làm gần hết.`,
    roi: (score: string) =>
      `Mình đá mấy AI agent ăn lương quá cao khỏi bập bênh và tiết kiệm được ${score}. Phòng nhân sự muốn hỏi chuyện.`,
    toolkit: (score: string) =>
      `Mình ném đồ nghề vào AI agent và tiết kiệm được ${score}. Chúng còn cảm ơn.`,
    topics: (score: string) =>
      `Mình chém câu hỏi AI như chém hoa quả và tiết kiệm được ${score}. Chỉ có spam là phàn nàn.`,
    wreck: (score: string) =>
      `Mình vung quả cầu sắt vào lũ bọ chi phí và tiết kiệm được ${score}. Tại chúng cả.`,
  },
  title: (score: string, game: string) => `${score} trong ${game}`,
  challenge: 'Bạn vượt được không?',
  star: 'Tặng sao',
  starNow: 'Giờ tặng sao nhé!',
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
