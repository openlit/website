import type {
  HOME_CTA as EnCta,
  HOME_FAQ as EnFaq,
  HOME_HERO as EnHero,
  HOME_PILLARS as EnPillars,
  HOME_SCHEMA as EnSchema,
  HOME_SECTIONS as EnSections,
  HOME_STATS as EnStats,
} from '@/data/home'

/**
 * The home page's words in Vietnamese (/vi). Same shape as data/home.ts;
 * written for Vietnamese readers, not word for word.
 */

export const HOME_TITLE: string = 'Chi phí và ROI của từng AI agent'

export const HOME_DESCRIPTION: string =
  'OpenLIT đo chi phí và ROI của AI: chi phí mỗi lượt chạy, giá trị mỗi kết quả, ROI từng agent. Cắt chi tiêu AI lãng phí và cho bộ phận tài chính thấy giá trị.'

export const HOME_DEFINITION: string =
  'OpenLIT là nền tảng đo chi phí và ROI của AI. OpenLIT tính giá từng lượt chạy của AI agent, gắn lượt chạy với kết quả nó tạo ra và cho thấy ROI của từng agent, để đội ngũ cắt chi tiêu AI lãng phí và chứng minh giá trị của phần AI giữ lại.'

export const HOME_KEYWORDS: string[] = [
  'chi phí AI',
  'ROI của AI',
  'đo lường ROI AI',
  'cách tính ROI cho AI',
  'quản lý chi phí AI',
  'tối ưu chi phí AI',
  'chi phí AI agent',
  'ROI AI agent',
  'theo dõi chi phí LLM',
  'chi phí token',
  'ngân sách AI',
  'hiệu quả đầu tư AI',
  'AI FinOps',
]

export const HOME_APP_CATEGORY: string = 'Nền tảng đo chi phí và ROI cho AI agent'

/** data/home.ts HOME_FEATURE_LIST, in the same order. */
export const HOME_FEATURE_LIST: string[] = [
  'Chi phí, giá trị và ROI của từng AI agent',
  'AI gateway có cache, ngân sách và tự chuyển nhà cung cấp dự phòng',
  'Trợ lý AI gỡ lỗi lượt chạy, dựng dashboard, bài đánh giá và cảnh báo',
  'Trình xem lượt chạy của agent, kèm chi phí từng lượt gọi model và công cụ',
  'Dashboard chi phí AI theo agent, model, nhóm và khách hàng',
  'Chủ đề: người dùng hỏi AI điều gì và mỗi chủ đề tốn bao nhiêu',
  'Các khoản tiết kiệm xếp theo số tiền, được kiểm tra trước khi triển khai',
  'Cảnh báo chi phí AI qua Slack, Teams, PagerDuty và email',
  'Đánh giá LLM với 42 mẫu có sẵn',
  'Thử nghiệm so sánh chất lượng và chi phí với mốc chuẩn',
  'Bộ dữ liệu kiểm thử lấy từ traffic production',
  'Skill, prompt và MCP server dùng chung cho mọi agent',
  'Đọc ClickHouse, Grafana Tempo, Prometheus và Loki tại chỗ',
]

/** data/home.ts HOME_SCHEMA: the site-wide JSON-LD on /vi pages. */
export const HOME_SCHEMA: typeof EnSchema = {
  knowsAbout: [
    'Chi phí và ROI của AI',
    'Đo lường ROI của AI',
    'Quản lý chi phí AI',
    'Tối ưu chi tiêu AI',
    'AI FinOps',
    'Theo dõi chi phí AI agent',
    'Theo dõi chi phí LLM',
    'AI gateway',
    'Observability cho AI agent',
    'Observability cho LLM',
    'Đánh giá LLM',
    'Quản lý prompt',
  ],
  alternateName: [
    'Nền tảng chi phí và ROI AI OpenLIT',
    'AI gateway OpenLIT',
    'Nền tảng observability cho AI agent OpenLIT',
    'Nền tảng observability cho LLM OpenLIT',
  ],
  docsName: 'Tài liệu OpenLIT',
  founderTitle: 'Nhà sáng lập',
}

export const HOME_HERO: typeof EnHero = {
  line: 'Vẫn agent đó. Hóa đơn nhỏ hơn.',
  pixel: 'ROI cao hơn',
}

export const HOME_SECTIONS: typeof EnSections = {
  monitor: { title: 'Chi phí và giá trị từng lượt chạy' },
  stats: { title: 'Các đội ngũ thấy gì' },
  why: { title: 'Vì sao chọn OpenLIT' },
  team: {
    title: 'Cho mọi đội ngũ',
    sub: 'Từ startup hai người đến tập đoàn toàn cầu.',
  },
  faq: { title: 'Câu hỏi thường gặp' },
}

export const HOME_STATS: typeof EnStats = [
  {
    value: '47%',
    tag: 'ROI',
    meter: 47,
    label: 'ROI tăng thêm trên mỗi AI agent khi mọi lượt chạy được gắn với kết quả',
  },
  {
    value: '24%',
    tag: 'Chi phí',
    meter: 24,
    label: 'mức giảm chi phí mỗi lượt chạy sau đợt cắt giảm đầu tiên',
  },
  {
    value: '86%',
    tag: 'Lãng phí',
    meter: 86,
    label: 'mức giảm chi tiêu AI lãng phí cho những lượt chạy không mang lại gì',
  },
]

export const HOME_PILLARS: typeof EnPillars = [
  {
    title: 'Dùng dữ liệu bạn có',
    body: 'Đã ghi log lượt gọi AI? Kết nối kho dữ liệu sẵn có. Không phải chuyển gì, không phải viết lại gì.',
  },
  {
    title: 'Hoặc gắn SDK trong vài phút',
    body: 'Một dòng SDK, hoặc gửi lượt gọi qua Gateway. Mọi lượt gọi đều có giá ngay từ ngày đầu.',
  },
  {
    title: 'Phần giá trị để chúng tôi đo',
    body: 'Mỗi agent tốn bao nhiêu, mang về những gì, nên cắt chi tiêu AI ở đâu: chúng tôi tính sẵn cho bạn.',
  },
]

export const HOME_FAQ: typeof EnFaq = [
  {
    q: 'Đo ROI của AI như thế nào?',
    a: 'Hãy đo ROI theo từng agent: cộng chi phí của mỗi lượt chạy, rồi ghi nhận kết quả mà lượt chạy đó tạo ra, chẳng hạn đóng một ticket, tiết kiệm một giờ hay lọc được một khách hàng tiềm năng. OpenLIT tính giá mọi lượt chạy theo đúng mức giá bạn trả, cho bạn đặt giá trị cho từng loại kết quả, rồi lấy giá trị chia cho chi phí của từng agent, nhóm và khách hàng. ROI vì thế là con số kiểm tra được, không phải ước đoán.',
  },
  {
    q: 'OpenLIT tính chi phí một lượt chạy của agent ra sao?',
    a: 'Mỗi lượt gọi model, lượt gọi công cụ và lần thử lại trong một lượt chạy đều được tính giá từ số token và bảng giá của nhà cung cấp, kể cả mức chiết khấu riêng của bạn, rồi cộng lại thành một chi phí cho cả lượt chạy. OpenLIT đọc các lượt gọi mà AI của bạn đã ghi log trong ClickHouse, Grafana hoặc Prometheus, hoặc lấy từ một dòng OpenLIT SDK.',
  },
  {
    q: 'Làm sao giảm chi tiêu AI mà không giảm chất lượng?',
    a: 'Hãy tìm những lượt chạy mà model rẻ hơn vẫn cho câu trả lời như cũ, những lượt gọi có thể cache và những vòng lặp mất kiểm soát. OpenLIT chỉ ra từng chỗ và tính sẵn số tiền, nên bạn biết mỗi tháng sẽ tiết kiệm được bao nhiêu trước khi thay đổi. Sau đó, ROI của từng agent cho thấy chất lượng có giữ được không.',
  },
  {
    q: 'Có phải chuyển dữ liệu đi nơi khác để đo chi phí AI không?',
    a: 'Không. OpenLIT đọc lượt gọi AI ngay tại nơi chúng đang được lưu, nên không phải di chuyển hay viết lại gì. Hãy kết nối kho dữ liệu bạn đang dùng, hoặc thêm một dòng OpenLIT SDK nếu chưa có gì ghi lại lượt gọi. Dữ liệu cũ đã có trong kho được tính vào chi phí và ROI ngay từ đầu.',
  },
  {
    q: 'Làm sao giữ AI agent trong ngân sách?',
    a: 'Đặt ngân sách AI hằng tháng cho từng agent, nhóm hoặc khách hàng, OpenLIT sẽ theo dõi chi tiêu theo từng lượt chạy. Bạn được báo trước khi ngân sách cạn, không phải sau khi hóa đơn đến. OpenLIT cũng chỉ ra agent nào, model nào đang đẩy chi tiêu lên, để bạn đặt trần, chuyển sang model rẻ hơn hoặc sửa vòng lặp gây ra chuyện đó.',
  },
  {
    q: 'OpenLIT giá bao nhiêu?',
    a: 'Tự host OpenLIT là miễn phí, không giới hạn số người dùng hay mức sử dụng. Bản Enterprise bổ sung các công cụ quản trị như RBAC và audit log cho tổ chức lớn. OpenLIT Cloud, phiên bản được quản lý trọn gói, sắp ra mắt: tham gia danh sách chờ để biết ngày ra mắt và xem bảng giá.',
  },
]

export const HOME_CTA: typeof EnCta = {
  title: 'Biết AI của bạn đáng giá bao nhiêu',
  body: 'OpenLIT Cloud sắp ra mắt. Tham gia danh sách chờ, chúng tôi sẽ báo bạn ngay trong ngày ra mắt.',
  waitlist: 'Vào danh sách chờ',
  strip: [
    'Chi phí mỗi lượt chạy, đến từng cent',
    'Giá trị mỗi kết quả',
    'ROI từng agent',
    'Trước và sau khi có AI',
    'Nên cắt chi tiêu AI ở đâu',
    'Giữ ngân sách AI trước khi vượt',
    'Báo cáo ROI mà tài chính tin được',
  ],
}
