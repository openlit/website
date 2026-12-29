import type {
  CompareGroup,
  Plan,
  PlanColumn,
  PricingFaqItem,
  PRICING as En_PRICING,
  PRICING_SCHEMA as En_PRICING_SCHEMA,
  PRICING_SEO as En_PRICING_SEO,
} from '@/data/pricing'
import { numbers } from 'lib/i18n/numbers'

/** /vi/pricing. Same shapes, prices and links as data/pricing.ts. */

const n = numbers('vi')

/** The prices, written as the plan cards write them. */
const ZERO = n.usd(0)
const PRO = n.usd(49)
const MAX = n.usd(199)
const PRO_OVER = n.usd(0.3, 2)
const MAX_OVER = n.usd(0.2, 2)

export const PRICING_SCHEMA: typeof En_PRICING_SCHEMA = {
  categories: {
    self: 'Phần mềm tự host',
    selfEnterprise: 'Phần mềm tự host có giấy phép thương mại',
    cloud: 'Phần mềm trên cloud',
  },
  catalog: 'Bảng giá OpenLIT',
  freeOffer:
    'Bản tự host miễn phí của OpenLIT, nền tảng đo chi phí và ROI của AI, trên máy chủ của bạn.',
  selfService: {
    name: 'OpenLIT tự host',
    type: 'Nền tảng chi phí và ROI cho AI, tự host',
    description:
      'Chạy OpenLIT miễn phí trên máy chủ của bạn, hoặc mua giấy phép Enterprise cho máy chủ đó.',
  },
  cloudService: {
    name: 'OpenLIT Cloud',
    type: 'Nền tảng chi phí và ROI cho AI trên cloud',
    description: `OpenLIT do OpenLIT vận hành: Free, Pro ${PRO} mỗi tháng, Max ${MAX} mỗi tháng và Enterprise. Sắp ra mắt.`,
  },
}

export const PRICING_SEO: typeof En_PRICING_SEO = {
  title: 'Bảng giá: tự host miễn phí, Cloud và Enterprise',
  description: `Chạy OpenLIT miễn phí trên máy chủ của bạn, hoặc vào danh sách chờ OpenLIT Cloud: Free ${ZERO}, Pro ${PRO} mỗi tháng, Max ${MAX} mỗi tháng, Enterprise báo giá riêng.`,
  keywords: [
    'giá OpenLIT',
    'bảng giá OpenLIT',
    'OpenLIT Cloud',
    'OpenLIT Enterprise',
    'giá nền tảng quản lý chi phí AI',
    'nền tảng đo ROI AI',
    'giám sát chi phí AI tự host',
    'AI observability tự host miễn phí',
    'giá AI gateway',
    'theo dõi chi phí LLM',
  ],
}

const T = true
const F = false
const NO_LIMIT = 'Không giới hạn'

export const PRICING: typeof En_PRICING = {
  crumbs: { home: 'Trang chủ', page: 'Bảng giá' },
  title: 'Bảng giá',
  hero: {
    line: 'Bắt đầu miễn phí. AI sinh lời thì nâng cấp.',
    pixel: 'Lên cấp',
    sub: 'Chạy OpenLIT miễn phí trên máy chủ của bạn, hoặc tham gia danh sách chờ OpenLIT Cloud: các gói Free, Pro, Max, và Enterprise cho cả công ty.',
    play: 'Leo từng gói',
  },
  switch: {
    label: 'Cách bạn chạy OpenLIT',
    cloud: { name: 'Cloud', note: 'Chúng tôi vận hành' },
    self: { name: 'Tự host', note: 'Máy chủ của bạn' },
  },
  plansTitle: 'Chọn gói của bạn',
  cloudNote:
    'OpenLIT Cloud chưa ra mắt. Tham gia danh sách chờ, chúng tôi sẽ báo bạn ngay trong ngày ra mắt. Đổi hoặc hủy gói lúc nào cũng được.',
  selfNote:
    'Bản tự host miễn phí dùng được ngay hôm nay. Enterprise bổ sung những gì một công ty cần.',
  recommended: 'Nên chọn',
  links: {},
  cloudPlans: [
    {
      id: 'free',
      name: 'Free',
      tag: 'LV 1',
      line: 'Chúng tôi vận hành, để một kỹ sư bắt đầu đo.',
      price: 0,
      cta: { label: 'Vào danh sách chờ', to: 'waitlist' },
      intro: 'OpenLIT vận hành, gồm:',
      points: [
        'Gateway, Khám phá, dashboard, đánh giá, thử nghiệm, bộ dữ liệu và Toolkit',
        'ROI cho tối đa 5 KPI',
        'Trợ lý AI (1 triệu token mỗi tháng) và các phát hiện từ mục Cải thiện',
        'Theo dõi tối đa 50 triệu token mỗi tháng',
        'Lưu dữ liệu 7 ngày',
        'Hỗ trợ từ cộng đồng',
      ],
    },
    {
      id: 'pro',
      name: 'Pro',
      tag: 'LV 2',
      line: 'Cho đội ngũ đã có agent trên production.',
      price: 49,
      per: '/tháng',
      cta: { label: 'Vào danh sách chờ', to: 'waitlist' },
      intro: 'Mọi thứ trong Free, cộng thêm:',
      points: [
        '5 người dùng và 10 dự án',
        `Theo dõi tối đa 200 triệu token mỗi tháng, sau đó ${PRO_OVER} cho mỗi 1 triệu`,
        'Lưu dữ liệu 14 ngày',
        'Autopilot, Chủ đề và KPI ROI không giới hạn',
        'Đăng nhập một lần (OIDC và SAML)',
        'Slack, Microsoft Teams, các kênh cảnh báo và ứng dụng GitHub',
        'Hỗ trợ qua email',
      ],
      recommended: true,
    },
    {
      id: 'max',
      name: 'Max',
      tag: 'LV 3',
      line: 'Cho công ty vận hành nhiều agent.',
      price: 199,
      per: '/tháng',
      cta: { label: 'Vào danh sách chờ', to: 'waitlist' },
      intro: 'Mọi thứ trong Pro, cộng thêm:',
      points: [
        'Không giới hạn người dùng và dự án',
        `Theo dõi tối đa 1 tỷ token mỗi tháng, sau đó ${MAX_OVER} cho mỗi 1 triệu`,
        'Lưu dữ liệu 30 ngày',
        'SCIM, vai trò tùy chỉnh và audit log',
        'Thư viện điểm toàn tổ chức, mốc chuẩn được bảo vệ và duyệt phát hành',
        'Hỗ trợ ưu tiên',
      ],
    },
    {
      id: 'enterprise',
      name: 'Enterprise',
      tag: 'BOSS',
      line: 'Cho cả công ty, trên cloud hoặc máy chủ của bạn.',
      price: 'Liên hệ',
      cta: { label: 'Liên hệ tư vấn', to: 'contact' },
      intro: 'Mọi thứ trong Max, cộng thêm:',
      points: [
        'Bản triển khai riêng, hoặc máy chủ của bạn với license key',
        'Số người dùng, dữ liệu và thời gian lưu theo thỏa thuận',
        'Khóa mã hóa của riêng bạn (KMS) và HIPAA BAA',
        'Hỗ trợ riêng kèm SLA',
      ],
    },
  ] satisfies Plan[] as Plan[],
  selfPlans: [
    {
      id: 'self',
      name: 'Tự host',
      tag: 'HOME',
      line: 'Bản tự host miễn phí, trên máy chủ của bạn.',
      price: 0,
      priceNote: 'Miễn phí trên máy chủ của bạn, không giới hạn mức dùng.',
      cta: { label: 'Triển khai từ GitHub', to: 'github' },
      intro: 'Đủ cho một đội ngũ:',
      points: [
        'Gateway, Khám phá và dashboard',
        'Đánh giá, thử nghiệm, bộ dữ liệu và Toolkit',
        'Đăng nhập một lần (OIDC và SAML), SCIM, vai trò và audit log',
        'Dữ liệu telemetry ở lại trong kho của bạn',
        'Hỗ trợ từ cộng đồng trên GitHub',
      ],
    },
    {
      id: 'self-enterprise',
      name: 'Enterprise',
      tag: 'BOSS',
      line: 'Các tính năng của Cloud, trên máy chủ của bạn.',
      price: 'Liên hệ',
      priceNote: 'Cấp phép theo hợp đồng.',
      cta: { label: 'Liên hệ tư vấn', to: 'contact' },
      intro: 'Mọi thứ trong bản tự host, cộng thêm:',
      points: [
        'ROI, có bằng chứng từ Salesforce, HubSpot, Zendesk, Snowflake và nhiều nguồn khác',
        'Trợ lý AI chạy trên nhà cung cấp AI của bạn, trong Slack và Microsoft Teams',
        'Chủ đề, Cải thiện, autopilot và cảnh báo',
        'Thư viện điểm toàn tổ chức, che dữ liệu nhạy cảm và duyệt phát hành',
        'Hỗ trợ riêng kèm SLA',
      ],
    },
  ] satisfies Plan[] as Plan[],
  compare: {
    title: 'So sánh các gói',
    feature: 'Tính năng',
    columns: {
      self: 'Tự host',
      free: 'Free',
      pro: 'Pro',
      max: 'Max',
      enterprise: 'Enterprise',
    } satisfies Record<PlanColumn, string>,
    yes: 'Có',
    no: 'Không có',
    scroll: 'Cuộn ngang để xem thêm gói',
  },
  faqTitle: 'Câu hỏi thường gặp',
  questions: 'Còn thắc mắc? Gửi email tới',
}

export const PRICING_COMPARE: CompareGroup[] = [
  {
    group: 'Chi phí và giá trị',
    rows: [
      {
        name: 'Gateway: một endpoint, dự phòng, ngân sách, cache, guardrail',
        feature: 'gateway',
        cells: [T, T, T, T, T],
      },
      { name: 'Cache ngữ nghĩa và định tuyến tự động', cells: [F, F, T, T, T] },
      {
        name: 'ROI từng agent: chi phí, kết quả đứng vững, giá trị',
        feature: 'roi',
        cells: [F, '5 KPI', NO_LIMIT, NO_LIMIT, NO_LIMIT],
      },
      { name: 'ROI trên mọi dự án', cells: [F, F, T, T, T] },
      {
        name: 'Bằng chứng từ hệ thống kinh doanh (Salesforce, HubSpot, Zendesk, kho dữ liệu)',
        cells: [F, F, T, T, T],
      },
      {
        name: 'Cải thiện: khoản tiết kiệm được xếp hạng, thử và xác minh',
        feature: 'improvements',
        cells: [F, T, T, T, T],
      },
      {
        name: 'Số lần điều tra của Cải thiện mỗi tháng',
        cells: [F, '5', '100', NO_LIMIT, NO_LIMIT],
      },
      {
        name: 'Chủ đề: người dùng hỏi gì và mỗi chủ đề tốn bao nhiêu',
        feature: 'topics',
        cells: [F, F, T, T, T],
      },
    ],
  },
  {
    group: 'Xem và khám phá',
    rows: [
      {
        name: 'Khám phá: phiên, trace, log và metric',
        feature: 'explore',
        cells: [T, T, T, T, T],
      },
      {
        name: 'Dashboard',
        feature: 'dashboards',
        cells: [NO_LIMIT, '5', NO_LIMIT, NO_LIMIT, NO_LIMIT],
      },
      {
        name: 'Cảnh báo về chi phí, lỗi và chất lượng',
        feature: 'alerts',
        cells: [F, 'Chỉ email', T, T, T],
      },
      {
        name: 'Cảnh báo tới Slack, Microsoft Teams, PagerDuty, webhook và nhiều kênh khác',
        cells: [F, F, T, T, T],
      },
      {
        name: 'Kho có sẵn, ClickHouse, Prometheus, Loki và Tempo',
        feature: 'data-sources',
        cells: [T, T, T, T, T],
      },
      { name: 'Dùng SigNoz, GreptimeDB và PostHog làm kho', cells: [F, F, T, T, T] },
    ],
  },
  {
    group: 'Chất lượng',
    rows: [
      {
        name: 'Đánh giá: kiểm tra tự động, LLM chấm, người chấm',
        feature: 'evaluations',
        cells: [T, T, T, T, T],
      },
      {
        name: 'Chấm điểm trực tiếp trên traffic production',
        cells: [NO_LIMIT, '5', '20', NO_LIMIT, NO_LIMIT],
      },
      {
        name: 'Số kết quả được chấm mỗi tháng',
        cells: [NO_LIMIT, n.int(10_000), n.int(500_000), '5 triệu', NO_LIMIT],
      },
      {
        name: 'Thư viện điểm toàn tổ chức, chính sách và điểm được bảo vệ',
        cells: [F, F, F, T, T],
      },
      {
        name: 'Thử nghiệm có chốt chặn CI',
        feature: 'experiments',
        cells: [T, T, T, T, T],
      },
      {
        name: 'Số lượt thử nghiệm mỗi tháng',
        cells: [NO_LIMIT, '15', '500', NO_LIMIT, NO_LIMIT],
      },
      { name: 'Sandbox để thử nghiệm coding agent (E2B, Vercel)', cells: [F, F, T, T, T] },
      { name: 'Mốc chuẩn được bảo vệ', cells: [F, F, F, T, T] },
      {
        name: 'Bộ dữ liệu',
        feature: 'datasets',
        cells: [NO_LIMIT, '5', '100', NO_LIMIT, NO_LIMIT],
      },
      { name: 'Che dữ liệu cá nhân, bộ dữ liệu được bảo vệ', cells: [F, F, T, T, T] },
      {
        name: 'Toolkit: skill, prompt, quy tắc và MCP server',
        feature: 'toolkit',
        cells: [NO_LIMIT, '25', NO_LIMIT, NO_LIMIT, NO_LIMIT],
      },
      { name: 'Duyệt phát hành cho prompt', cells: [F, F, F, T, T] },
      { name: 'Autopilot cho bộ dữ liệu, đánh giá và thử nghiệm', cells: [F, F, T, T, T] },
    ],
  },
  {
    group: 'Trợ lý AI',
    rows: [
      {
        name: 'Trợ lý AI: trả lời từ dữ liệu của bạn, chỉ thay đổi khi bạn duyệt',
        feature: 'ai-assistant',
        cells: [F, '1 triệu token mỗi tháng', '20 triệu token mỗi tháng', NO_LIMIT, NO_LIMIT],
      },
      {
        name: 'Chạy trên nhà cung cấp AI của bạn (OpenAI, Anthropic và nhiều bên khác)',
        cells: [F, T, T, T, T],
      },
      { name: 'Trong Slack và Microsoft Teams', cells: [F, F, T, T, T] },
      {
        name: 'GitHub: nhập skill và bộ dữ liệu, mở pull request sửa lỗi',
        cells: [F, F, T, T, T],
      },
    ],
  },
  {
    group: 'Bảo mật và quản trị',
    rows: [
      { name: 'Vai trò và nhóm', cells: [T, T, T, T, T] },
      { name: 'Vai trò tùy chỉnh', cells: [T, F, F, T, T] },
      { name: 'Đăng nhập một lần (OIDC và SAML)', cells: [T, F, T, T, T] },
      { name: 'SCIM', cells: [T, F, F, T, T] },
      { name: 'Xác thực hai lớp và passkey', cells: [T, T, T, T, T] },
      { name: 'Audit log', cells: [T, F, F, n.days(30), T] },
      { name: 'Xuất dữ liệu tổ chức', cells: [T, T, T, T, T] },
      { name: 'Khóa mã hóa của riêng bạn (KMS)', cells: [F, F, F, F, T] },
    ],
  },
  {
    group: 'Gói',
    rows: [
      {
        name: 'Chạy ở đâu',
        cells: [
          'Máy chủ của bạn',
          'OpenLIT Cloud (Mỹ)',
          'OpenLIT Cloud (Mỹ)',
          'OpenLIT Cloud (Mỹ)',
          'Cloud hoặc máy chủ của bạn',
        ],
      },
      { name: 'Người dùng', cells: [NO_LIMIT, '1', '5', NO_LIMIT, 'Theo thỏa thuận'] },
      { name: 'Dự án', cells: [NO_LIMIT, '2', '10', NO_LIMIT, NO_LIMIT] },
      { name: 'Nguồn dữ liệu', cells: [NO_LIMIT, '2', '10', NO_LIMIT, NO_LIMIT] },
      {
        name: 'Token theo dõi mỗi tháng',
        cells: [
          NO_LIMIT,
          'Tối đa 50 triệu',
          `Tối đa 200 triệu, sau đó ${PRO_OVER} cho mỗi 1 triệu`,
          `Tối đa 1 tỷ, sau đó ${MAX_OVER} cho mỗi 1 triệu`,
          'Theo thỏa thuận',
        ],
      },
      {
        name: 'Thời gian lưu dữ liệu',
        cells: ['Bạn chọn', n.days(7), n.days(14), n.days(30), 'Theo thỏa thuận'],
      },
      {
        name: 'Hỗ trợ',
        cells: ['Cộng đồng', 'Cộng đồng', 'Email', 'Ưu tiên', 'Riêng, kèm SLA'],
      },
    ],
  },
]

export const PRICING_FAQ: PricingFaqItem[] = [
  {
    q: 'OpenLIT giá bao nhiêu?',
    a: `Bản tự host miễn phí trên máy chủ của bạn. OpenLIT Cloud có giá ${ZERO} cho gói Free, ${PRO} mỗi tháng cho Pro và ${MAX} mỗi tháng cho Max. Enterprise được báo giá riêng, do OpenLIT vận hành hoặc chạy trên máy chủ của bạn.`,
  },
  {
    q: 'Cloud và bản tự host khác nhau thế nào?',
    a: 'Bản tự host chạy trên máy chủ của bạn và do bạn vận hành. Cloud do OpenLIT vận hành, có thêm ROI, trợ lý AI, Chủ đề, Cải thiện, cảnh báo và nhiều tính năng khác. Enterprise mang các tính năng đó về máy chủ của bạn bằng license key.',
  },
  {
    q: 'Bản tự host miễn phí có bị giới hạn không?',
    a: 'Đây không phải bản dùng thử và không giới hạn mức dùng. Bản này gồm Gateway, Khám phá, dashboard, đánh giá, thử nghiệm, bộ dữ liệu và Toolkit, cùng đăng nhập một lần, SCIM, vai trò và audit log.',
  },
  {
    q: 'Tính năng nào cần Cloud hoặc Enterprise?',
    a: 'ROI, trợ lý AI, Chủ đề, Cải thiện, cảnh báo, ứng dụng GitHub, các kho SigNoz, GreptimeDB và PostHog, cùng các công cụ quản trị cấp tổ chức như thư viện điểm toàn tổ chức, che dữ liệu nhạy cảm, mốc chuẩn được bảo vệ và duyệt phát hành.',
  },
  {
    q: 'Free, Pro và Max khác nhau ra sao?',
    a: 'Free dành cho một kỹ sư: một người dùng, theo dõi tối đa 50 triệu token mỗi tháng, lưu dữ liệu 7 ngày và các giới hạn nhỏ. Pro có 5 người dùng, tối đa 200 triệu token, lưu dữ liệu 14 ngày, autopilot, Chủ đề, đăng nhập một lần, cùng Slack, Microsoft Teams và ứng dụng GitHub. Max không giới hạn người dùng, tối đa 1 tỷ token, lưu dữ liệu 30 ngày, có SCIM, vai trò tùy chỉnh, audit log và các công cụ quản trị cấp tổ chức. Bảng so sánh ghi đủ mọi giới hạn.',
  },
  {
    q: 'Những token nào được tính?',
    a: 'Token đầu vào, đầu ra và ghi cache của mọi lượt gọi AI trong trace của bạn, từ bất kỳ nguồn dữ liệu nào, dù nằm trong kho của OpenLIT hay của bạn. Token đọc từ cache không tính. 50 triệu token mỗi tháng đủ cho một kỹ sư dùng coding agent ba giờ mỗi ngày.',
  },
  {
    q: 'Chuyện gì xảy ra khi tôi chạm giới hạn?',
    a: `Với gói Free, sau một tháng báo trước, OpenLIT tạm dừng xử lý phần vượt 50 triệu token cho đến tháng sau hoặc khi bạn nâng cấp; dữ liệu đã thu thập vẫn xem được. Với Pro và Max, token vượt mức của gói được tính ${PRO_OVER} hoặc ${MAX_OVER} cho mỗi 1 triệu, tới mức trần hằng tháng do bạn đặt: mặc định ${n.usd(150)} ở Pro, mức mà Max có giá tương đương và chúng tôi sẽ gợi ý chuyển, và gấp đôi giá gói ở Max. Các giới hạn khác, như số người dùng và dự án, cần nâng cấp. Chuyển xuống gói thấp hơn sẽ xóa dữ liệu cũ hơn thời hạn lưu của gói đó.`,
  },
  {
    q: 'Trợ lý AI được tính như thế nào?',
    a: 'Tính theo token, nên câu hỏi dài được tính đúng mức nó tiêu tốn: 1 triệu token mỗi tháng ở Free, 20 triệu ở Pro và không giới hạn ở Max.',
  },
  {
    q: 'Khi nào OpenLIT Cloud ra mắt?',
    a: 'Sắp rồi. Tham gia danh sách chờ, chúng tôi sẽ báo bạn ngay trong ngày ra mắt.',
  },
  {
    q: 'Tôi có cần nhà cung cấp AI riêng cho trợ lý không?',
    a: 'Có. Trên Cloud cũng như trên máy chủ của bạn, trợ lý chạy trên nhà cung cấp AI mà bạn kết nối, nên lượt gọi model được tính vào tài khoản của chính bạn. Bạn cũng có thể dùng OpenLIT ngay trong các công cụ AI đang dùng, qua MCP server của OpenLIT.',
  },
  {
    q: 'Dữ liệu của tôi nằm ở đâu?',
    a: 'OpenLIT đọc dữ liệu telemetry ngay tại nơi bạn lưu, qua các nguồn dữ liệu, và không sao chép ra ngoài. OpenLIT Cloud hiện chạy tại Mỹ. Với bản tự host, mọi thứ ở lại trên máy chủ của bạn.',
  },
  {
    q: 'Đăng nhập một lần có tính thêm phí không?',
    a: 'Trên Cloud, đăng nhập một lần (OIDC và SAML) có từ gói Pro, còn SCIM, vai trò tùy chỉnh và audit log có từ gói Max. Bản tự host miễn phí có đủ tất cả.',
  },
]
