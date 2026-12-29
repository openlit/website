import type { ABOUT as En_ABOUT } from '@/data/about'

/** /vi/about-us. Same shape as data/about.ts. */
export const ABOUT: typeof En_ABOUT = {
  meta: {
    title: 'Giới thiệu OpenLIT: nền tảng chi phí và ROI cho AI',
    description:
      'OpenLIT giúp các đội ngũ biết AI tốn bao nhiêu và đáng giá bao nhiêu. Đọc câu chuyện, sứ mệnh và gặp những người đang cùng xây dựng OpenLIT trên GitHub.',
    keywords: [
      'giới thiệu OpenLIT',
      'OpenLIT là gì',
      'đội ngũ OpenLIT',
      'người đóng góp OpenLIT',
      'nền tảng chi phí và ROI AI',
      'chi phí AI agent',
      'ROI của AI',
    ],
    schemaDescription:
      'OpenLIT là nền tảng đo chi phí và ROI của AI: mỗi AI agent tốn bao nhiêu, kết quả đáng giá bao nhiêu và tiết kiệm được ở đâu.',
  },
  crumbs: { home: 'Trang chủ', page: 'Giới thiệu' },
  title: 'Giới thiệu',
  hero: {
    line: 'Chúng tôi giúp bạn thấy AI đáng giá bao nhiêu.',
    pixel: 'Đây là OpenLIT',
    sub: 'OpenLIT là nền tảng đo chi phí và ROI của AI: mỗi agent tốn bao nhiêu, kết quả đáng giá bao nhiêu và tiết kiệm được ở đâu. Được xây dựng công khai bởi đội ngũ và cộng đồng người đóng góp.',
    play: 'Câu cá cùng rái cá',
  },
  mission: {
    title: 'Sứ mệnh',
    body: 'AI đang thay đổi cách làm phần mềm và cách các công ty chi tiền. Đội ngũ nào vận hành agent cũng nên biết từng agent tốn bao nhiêu và mang về những gì, bằng con số kiểm tra được. Giúp họ làm được điều đó là sứ mệnh của chúng tôi.',
  },
  story: {
    title: 'Câu chuyện',
    chapters: [
      {
        title: 'Khởi đầu',
        body: 'OpenLIT ra đời từ nỗi khổ khi phát hành ứng dụng AI mà không thấy rõ trace, chi phí hay chất lượng. Các đội ngũ cứ chi tiền cho AI mà không biết tiền đi đâu.',
      },
      {
        title: 'Những gì đã làm',
        body: 'Một nền tảng trọn vẹn quanh model: gateway cho mọi lượt gọi, trace để bạn xem kỹ từng bước, đánh giá và thử nghiệm để giữ chất lượng, cùng chi phí của từng lượt chạy.',
      },
      {
        title: 'Chặng tiếp theo',
        body: 'Từ chi phí đến giá trị: ROI từng agent, những khoản tiết kiệm được tìm ra và kiểm tra sẵn cho bạn, và OpenLIT Cloud cho những đội ngũ không muốn tự vận hành.',
      },
    ],
  },
  numbers: {
    title: 'Qua các con số',
    stars: { label: 'Số sao GitHub của openlit/openlit', tag: 'Sao' },
    contributors: { label: 'Số người đã đóng góp code', tag: 'Đội ngũ' },
    downloads: { label: 'Lượt tải SDK', tag: 'SDK' },
  },
  values: {
    title: 'Điều chúng tôi tin',
    items: [
      {
        title: 'Con số kiểm tra được',
        body: 'Mọi chi phí, giá trị và khoản tiết kiệm đều truy về được những lượt chạy phía sau.',
      },
      {
        title: 'Dữ liệu vẫn là của bạn',
        body: 'OpenLIT đọc dữ liệu telemetry ngay tại nơi bạn lưu, không sao chép ra ngoài.',
      },
      {
        title: 'Tự vận hành, miễn phí',
        body: 'Bản tự host miễn phí trên máy chủ của bạn, có sẵn đăng nhập một lần (SSO) và phân quyền theo vai trò.',
      },
      {
        title: 'Xây dựng công khai',
        body: 'Mọi việc diễn ra trên GitHub, theo góp ý của chính những người đang dùng.',
      },
    ],
  },
  contributors: {
    title: 'Những người đứng sau',
    before: 'Tất cả những người đã đóng góp code cho ',
    after: ', tải trực tiếp từ GitHub.',
    count: (n: string) => `${n} người đóng góp`,
    tooltip: (login: string, n: string) => `${login} · ${n} đóng góp`,
    become: 'Trở thành người đóng góp',
    you: 'Bạn?',
    loading: 'Đang tải danh sách người đóng góp',
  },
  join: {
    title: 'Tham gia cùng chúng tôi',
    body: 'OpenLIT lớn lên nhờ người đóng góp, người dùng và phản hồi của họ. Sửa một lỗi, thêm một tích hợp, hoặc cho chúng tôi biết nên làm gì tiếp theo.',
    contribute: {
      label: 'Đóng góp trên GitHub',
      body: 'Sửa lỗi, thêm tích hợp, cải thiện tài liệu.',
    },
    star: { label: 'Gắn sao cho dự án', body: 'Theo dõi mọi bản phát hành trên GitHub.' },
    docs: { label: 'Đọc tài liệu', body: 'Bắt đầu và khám phá nền tảng.' },
  },
}
