import type { Competitor, CompetitorCopy } from '@/data/comparisons'

/**
 * The /compare pages in Vietnamese (/vi/compare/<slug>), keyed by slug. Same
 * shape and same facts as data/comparisons.ts: every category and feature row
 * in the same order. Product and company names stay as they are.
 */

/** Rows several comparisons share, in Vietnamese. */
const ROWS = {
  license: 'Giấy phép',
  selfHost: 'Tự host được',
  cloud: 'Cloud được quản lý',
  tokens: 'Theo dõi lượng token',
  cost: 'Chi phí mỗi yêu cầu',
  runCost: 'Chi phí mỗi lượt chạy của agent',
  roi: 'ROI từng agent (chi phí so với giá trị kết quả)',
  savings: 'Khoản tiết kiệm xếp theo số tiền',
  pricing: 'Tự đặt giá cho model',
  latency: 'Độ trễ / chỉ số p95',
  logging: 'Ghi log prompt và phản hồi',
  sdk60: 'SDK tự động instrument hơn 60 LLM, framework và vector DB',
  broad: 'Tự động instrument nhiều LLM và framework',
  stores: 'Dùng được với kho bạn đang có (ClickHouse, Tempo, Prometheus, Loki)',
  gateway: 'Gateway có ngân sách, cache và dự phòng',
  prompts: 'Quản lý prompt (có phiên bản)',
  evals: 'Đánh giá',
  judge: 'Đánh giá (LLM làm giám khảo)',
  agentView: 'Sơ đồ agent và chế độ xem hội thoại',
  experiments: 'Thử nghiệm và bộ dữ liệu',
  orgs: 'Quản lý tổ chức',
  grafana: 'Nhập dashboard Grafana',
}

const CATEGORY = {
  deployment: 'Triển khai',
  cost: 'Chi phí và ROI',
  tracing: 'Trace',
  gateway: 'Gateway',
  quality: 'Chất lượng',
  teams: 'Đội ngũ',
  pricing: 'Giá',
}

const PER_TRACE = 'Theo từng trace'
const CLOUD_ENT = 'Cloud và Enterprise'
const WAITLIST = 'Danh sách chờ'
const PRESETS = '42 mẫu có sẵn'
const PROPRIETARY = 'Độc quyền'

const READ_STORES =
  'Bạn muốn đọc dữ liệu telemetry đã có trong ClickHouse, Tempo, Prometheus hoặc Loki'

export const COMPETITOR_WORDS: Record<string, CompetitorCopy> = {
  'openlit-vs-langfuse': {
    name: 'Langfuse',
    tagline: 'OpenLIT và Langfuse',
    description:
      'OpenLIT và Langfuse đều tự host miễn phí. OpenLIT có thêm chi phí và ROI từng agent, gateway, guardrail và thử nghiệm. So sánh và cách chọn.',
    heroHeadline: 'OpenLIT và Langfuse: lựa chọn thay thế Langfuse cho thấy ROI từng agent',
    heroSubheadline:
      'Cả hai đều trace ứng dụng LLM, chạy đánh giá và tự host miễn phí. Langfuse tập trung vào trace, prompt và gắn nhãn. OpenLIT tính giá từng lượt chạy của agent, gắn lượt chạy với kết quả nó mang lại và cho thấy ROI từng agent, có sẵn gateway, đánh giá, thử nghiệm và bộ dữ liệu. Dưới đây là so sánh chi tiết.',
    features: [
      {
        category: CATEGORY.cost,
        features: [
          { name: ROWS.cost, openlit: true, competitor: true },
          { name: ROWS.runCost, openlit: true, competitor: PER_TRACE },
          { name: ROWS.roi, openlit: true, competitor: false },
          { name: ROWS.savings, openlit: CLOUD_ENT, competitor: false },
          { name: ROWS.pricing, openlit: true, competitor: false },
        ],
      },
      {
        category: CATEGORY.deployment,
        features: [
          { name: ROWS.license, openlit: 'Apache 2.0', competitor: 'MIT (lõi) + EE (Enterprise)' },
          { name: ROWS.selfHost, openlit: true, competitor: true },
          { name: ROWS.cloud, openlit: WAITLIST, competitor: true },
          { name: ROWS.stores, openlit: true, competitor: false },
        ],
      },
      {
        category: CATEGORY.tracing,
        features: [
          { name: ROWS.tokens, openlit: true, competitor: true },
          { name: ROWS.latency, openlit: true, competitor: true },
          { name: ROWS.logging, openlit: true, competitor: true },
          { name: 'Hỗ trợ streaming', openlit: true, competitor: true },
          {
            name: ROWS.sdk60,
            openlit: true,
            competitor: 'Dựa vào SDK bên thứ ba hoặc instrument thủ công',
          },
        ],
      },
      {
        category: CATEGORY.gateway,
        features: [
          { name: ROWS.gateway, openlit: true, competitor: false },
          { name: 'Guardrail', openlit: 'Trong Gateway', competitor: false },
        ],
      },
      {
        category: CATEGORY.quality,
        features: [
          { name: ROWS.prompts, openlit: true, competitor: true },
          { name: ROWS.evals, openlit: PRESETS, competitor: true },
          { name: ROWS.experiments, openlit: true, competitor: true },
        ],
      },
      {
        category: CATEGORY.teams,
        features: [
          { name: ROWS.orgs, openlit: true, competitor: true },
          { name: ROWS.grafana, openlit: true, competitor: false },
        ],
      },
    ],
    summary: {
      chooseOpenlit: [
        'Bạn cần chi phí của từng lượt chạy và ROI của từng agent, không chỉ chi phí mỗi trace',
        'Bạn muốn đọc dữ liệu telemetry ngay tại nơi đang lưu: ClickHouse, Tempo, Prometheus hoặc Loki',
        'Bạn muốn có gateway với ngân sách, cache, dự phòng và guardrail ngay cạnh trace',
        'Bạn muốn có đánh giá, thử nghiệm và bộ dữ liệu trong bản tự host miễn phí',
      ],
      chooseCompetitor: [
        'Bạn muốn một dịch vụ cloud đăng ký được ngay hôm nay (OpenLIT Cloud đang mở danh sách chờ)',
        'Quy trình chính của bạn xoay quanh việc con người gắn nhãn, chú thích và phản hồi',
      ],
    },
  },
  'openlit-vs-helicone': {
    name: 'Helicone',
    tagline: 'OpenLIT và Helicone',
    description:
      'OpenLIT và Helicone: lựa chọn thay thế Helicone có chi phí và ROI từng agent, đánh giá, thử nghiệm. Dùng SDK, tự host miễn phí, không cần proxy.',
    heroHeadline: 'OpenLIT và Helicone: lựa chọn thay thế Helicone tính giá từng lượt chạy',
    heroSubheadline:
      'Helicone là gateway ghi log các yêu cầu đi qua nó. OpenLIT tính giá từng lượt gọi và từng lượt chạy của agent từ SDK, từ gateway riêng hoặc từ kho dữ liệu bạn đang chạy, rồi gắn mỗi lượt chạy với kết quả để cho thấy ROI từng agent. Dưới đây là so sánh chi tiết.',
    features: [
      {
        category: CATEGORY.deployment,
        features: [
          { name: ROWS.license, openlit: 'Apache 2.0', competitor: 'Apache 2.0' },
          { name: ROWS.selfHost, openlit: true, competitor: true },
          { name: 'Chạy được mà không cần proxy', openlit: true, competitor: false },
          { name: 'Instrument bằng SDK', openlit: true, competitor: false },
          { name: ROWS.stores, openlit: true, competitor: false },
        ],
      },
      {
        category: CATEGORY.cost,
        features: [
          { name: ROWS.cost, openlit: true, competitor: true },
          { name: ROWS.runCost, openlit: true, competitor: 'Theo yêu cầu hoặc phiên' },
          { name: ROWS.roi, openlit: true, competitor: false },
          { name: ROWS.savings, openlit: CLOUD_ENT, competitor: false },
          { name: ROWS.pricing, openlit: true, competitor: false },
        ],
      },
      {
        category: CATEGORY.tracing,
        features: [
          { name: ROWS.tokens, openlit: true, competitor: true },
          { name: ROWS.latency, openlit: true, competitor: true },
          { name: ROWS.logging, openlit: true, competitor: true },
          {
            name: ROWS.sdk60,
            openlit: true,
            competitor: 'Chỉ các endpoint tương thích OpenAI',
          },
        ],
      },
      {
        category: CATEGORY.gateway,
        features: [
          { name: 'Gateway tương thích OpenAI và Anthropic', openlit: true, competitor: true },
          { name: 'Cache yêu cầu', openlit: true, competitor: true },
          { name: 'Giới hạn tần suất và quản lý key', openlit: true, competitor: true },
        ],
      },
      {
        category: CATEGORY.quality,
        features: [
          { name: ROWS.prompts, openlit: true, competitor: true },
          { name: ROWS.evals, openlit: PRESETS, competitor: 'Cơ bản' },
        ],
      },
      {
        category: CATEGORY.teams,
        features: [
          { name: ROWS.orgs, openlit: true, competitor: true },
          { name: ROWS.grafana, openlit: true, competitor: false },
        ],
      },
    ],
    summary: {
      chooseOpenlit: [
        'Bạn cần chi phí mỗi lượt chạy và ROI từng agent, không chỉ chi phí mỗi yêu cầu',
        'Bạn muốn đo lượt gọi mà không phải đưa tất cả qua proxy',
        'Bạn dùng API không tương thích OpenAI (SDK gốc của Anthropic, Bedrock, Vertex AI, v.v.)',
        'Bạn muốn có đánh giá, thử nghiệm và bộ dữ liệu ngay cạnh dữ liệu chi phí',
        READ_STORES,
      ],
      chooseCompetitor: [
        'Bạn chỉ cần một gateway ghi log yêu cầu, thiết lập bằng cách đổi base URL của nhà cung cấp',
        'Đội ngũ của bạn đã cho traffic đi qua Helicone',
        'Bạn muốn dùng gateway được quản lý thay vì tự chạy',
      ],
    },
  },
  'openlit-vs-langsmith': {
    name: 'LangSmith',
    tagline: 'OpenLIT và LangSmith',
    description:
      'OpenLIT và LangSmith: lựa chọn tự host theo Apache 2.0. So sánh trace, chi phí và ROI từng agent, đánh giá, quản lý prompt, giá và mức phụ thuộc.',
    heroHeadline: 'OpenLIT và LangSmith: lựa chọn thay thế LangSmith tự host, có ROI từng agent',
    heroSubheadline:
      'LangSmith là nền tảng trace và đánh giá độc quyền của LangChain. OpenLIT dùng được với mọi framework và nhà cung cấp, tự host miễn phí theo Apache 2.0, và cho thấy mỗi lượt chạy của agent tốn bao nhiêu, mang về bao nhiêu. Dưới đây là so sánh chi tiết.',
    features: [
      {
        category: CATEGORY.deployment,
        features: [
          { name: ROWS.license, openlit: 'Apache 2.0', competitor: PROPRIETARY },
          { name: ROWS.selfHost, openlit: true, competitor: 'Chỉ gói Enterprise' },
          {
            name: 'Không phụ thuộc framework',
            openlit: true,
            competitor: 'Gốc LangChain; framework khác qua SDK',
          },
          { name: ROWS.stores, openlit: true, competitor: false },
        ],
      },
      {
        category: CATEGORY.cost,
        features: [
          { name: ROWS.cost, openlit: true, competitor: true },
          { name: ROWS.runCost, openlit: true, competitor: PER_TRACE },
          { name: ROWS.roi, openlit: true, competitor: false },
          { name: ROWS.savings, openlit: CLOUD_ENT, competitor: false },
          { name: ROWS.pricing, openlit: true, competitor: false },
        ],
      },
      {
        category: CATEGORY.tracing,
        features: [
          { name: ROWS.tokens, openlit: true, competitor: true },
          { name: ROWS.latency, openlit: true, competitor: true },
          { name: ROWS.logging, openlit: true, competitor: true },
          {
            name: ROWS.sdk60,
            openlit: true,
            competitor: 'Chủ yếu qua wrapper của LangChain',
          },
        ],
      },
      {
        category: CATEGORY.quality,
        features: [
          { name: ROWS.prompts, openlit: true, competitor: true },
          { name: ROWS.evals, openlit: PRESETS, competitor: true },
          { name: 'Prompt playground', openlit: 'Tối đa 4 model cạnh nhau', competitor: true },
          { name: 'Quản lý bộ dữ liệu cho đánh giá', openlit: true, competitor: true },
          { name: ROWS.gateway, openlit: true, competitor: false },
        ],
      },
      {
        category: CATEGORY.pricing,
        features: [
          {
            name: 'Gói miễn phí',
            openlit: 'Không giới hạn trace (tự host)',
            competitor: '5.000 trace/tháng',
          },
          { name: 'Bắt đầu không cần thẻ tín dụng', openlit: true, competitor: false },
          { name: 'Bản tự host miễn phí', openlit: true, competitor: false },
          {
            name: 'Quyền sở hữu dữ liệu',
            openlit: 'Toàn quyền (tự host)',
            competitor: 'Cloud của LangChain',
          },
        ],
      },
    ],
    summary: {
      chooseOpenlit: [
        'Bạn không dùng LangChain và muốn trace được với mọi framework, mọi nhà cung cấp',
        'Bạn cần tự host vì quyền riêng tư dữ liệu, tuân thủ hoặc kiểm soát chi phí mà không phải mua gói Enterprise',
        'Bạn cần chi phí mỗi lượt chạy và ROI từng agent để cho bộ phận tài chính thấy AI mang về những gì',
        'Bạn muốn trace không giới hạn trên hạ tầng tự host, không tốn phí giấy phép',
        READ_STORES,
      ],
      chooseCompetitor: [
        'Agent của bạn xây trên LangChain hoặc LangGraph và bạn muốn framework tự thiết lập trace',
        'Bạn muốn dùng prompt playground và bộ dữ liệu của LangSmith cho ứng dụng LangChain',
        'Bạn muốn dịch vụ cloud được quản lý thay vì tự chạy nền tảng',
      ],
    },
  },
  'openlit-vs-datadog': {
    name: 'Datadog LLM Observability',
    tagline: 'OpenLIT và Datadog LLM Observability',
    description:
      'OpenLIT và Datadog LLM Observability: tính giá từng lượt chạy, xem ROI từng agent, có đánh giá và guardrail. Tự host miễn phí theo Apache 2.0. Nên chọn bên nào.',
    heroHeadline:
      'OpenLIT và Datadog: lựa chọn thay thế Datadog LLM Observability, có ROI từng agent',
    heroSubheadline:
      'Datadog là nền tảng observability tổng quát; phần giám sát LLM là tiện ích trả phí và cần có sẵn Datadog. OpenLIT được làm riêng cho chi phí và ROI của AI: tính giá từng lượt chạy, cho thấy ROI từng agent và tự host miễn phí. Dưới đây là so sánh chi tiết.',
    features: [
      {
        category: CATEGORY.deployment,
        features: [
          { name: ROWS.license, openlit: 'Apache 2.0', competitor: PROPRIETARY },
          { name: ROWS.selfHost, openlit: true, competitor: false },
          { name: 'Làm riêng cho chi phí và ROI của AI', openlit: true, competitor: false },
          { name: 'Bản tự host miễn phí', openlit: true, competitor: false },
          { name: ROWS.stores, openlit: true, competitor: false },
        ],
      },
      {
        category: CATEGORY.cost,
        features: [
          { name: ROWS.cost, openlit: true, competitor: true },
          { name: ROWS.runCost, openlit: true, competitor: PER_TRACE },
          { name: ROWS.roi, openlit: true, competitor: false },
          { name: ROWS.savings, openlit: CLOUD_ENT, competitor: false },
          { name: ROWS.pricing, openlit: true, competitor: false },
        ],
      },
      {
        category: CATEGORY.tracing,
        features: [
          { name: ROWS.tokens, openlit: true, competitor: true },
          { name: ROWS.latency, openlit: true, competitor: true },
          { name: ROWS.logging, openlit: true, competitor: true },
          {
            name: ROWS.sdk60,
            openlit: true,
            competitor: 'Hỗ trợ sẵn một số ít nhà cung cấp LLM',
          },
        ],
      },
      {
        category: 'Chất lượng và kiểm soát',
        features: [
          { name: ROWS.prompts, openlit: true, competitor: false },
          { name: ROWS.evals, openlit: PRESETS, competitor: 'Cơ bản (LLM làm giám khảo)' },
          { name: ROWS.gateway, openlit: true, competitor: false },
          {
            name: 'Dashboard chi phí AI có sẵn',
            openlit: true,
            competitor: 'Cần thiết lập / mua thêm',
          },
          {
            name: 'Observability hợp nhất cho hạ tầng + APM + LLM',
            openlit: false,
            competitor: true,
          },
        ],
      },
      {
        category: CATEGORY.pricing,
        features: [
          { name: 'Tự host miễn phí', openlit: true, competitor: false },
          { name: 'Không thu phí agent theo từng máy chủ', openlit: true, competitor: false },
          { name: 'Không tính phí theo mức dùng (tự host)', openlit: true, competitor: false },
          {
            name: 'Chi phí LLM Observability',
            openlit: '0 $ (tự host)',
            competitor: 'Tiện ích trả phí theo mức dùng, cộng thêm vào thuê bao Datadog',
          },
        ],
      },
    ],
    summary: {
      chooseOpenlit: [
        'Bạn muốn có chi phí AI và ROI từng agent mà không phải trả tiền cho một nền tảng APM tổng quát',
        'Bạn cần tự host vì quyền riêng tư dữ liệu, tuân thủ, hoặc để tránh phí theo máy chủ và theo mức dùng',
        'Bạn muốn prompt, đánh giá, thử nghiệm và gateway nằm cùng một sản phẩm với dữ liệu chi phí',
        'Bạn muốn một nền tảng Apache 2.0 có thể tự chạy và giữ lâu dài mà không cần hợp đồng với nhà cung cấp',
        READ_STORES,
      ],
      chooseCompetitor: [
        'Bạn đã trả tiền cho Datadog và muốn trace LLM nằm cùng tài khoản với APM, log và hạ tầng',
        'Bạn cần nhà cung cấp dịch vụ có SOC 2, HIPAA và hợp đồng hỗ trợ',
        'Bạn muốn cảnh báo hợp nhất cho LLM, APM, hạ tầng và log trong một nền tảng đang dùng',
      ],
    },
  },
  'openlit-vs-arize-phoenix': {
    name: 'Arize Phoenix',
    tagline: 'OpenLIT và Arize Phoenix',
    description:
      'OpenLIT và Arize Phoenix: lựa chọn thay thế Phoenix theo Apache 2.0, có trace tự host, chi phí và ROI từng agent, đánh giá, prompt, guardrail và gateway.',
    heroHeadline:
      'OpenLIT và Arize Phoenix: lựa chọn thay thế Phoenix có chi phí và ROI từng agent',
    heroSubheadline:
      'Cả hai đều trace ứng dụng LLM, chạy đánh giá và tự host được. OpenLIT theo giấy phép Apache 2.0, tính giá từng lượt chạy của agent, cho thấy ROI từng agent, và có thêm gateway, thử nghiệm và bộ dữ liệu. Phoenix tập trung vào trace theo OpenInference và quy trình đánh giá, theo Elastic License 2.0. Dưới đây là so sánh chi tiết.',
    features: [
      {
        category: CATEGORY.deployment,
        features: [
          { name: ROWS.license, openlit: 'Apache 2.0', competitor: 'Elastic License 2.0' },
          { name: ROWS.selfHost, openlit: true, competitor: true },
          { name: ROWS.cloud, openlit: WAITLIST, competitor: true },
          { name: ROWS.stores, openlit: true, competitor: false },
        ],
      },
      {
        category: CATEGORY.cost,
        features: [
          { name: ROWS.cost, openlit: true, competitor: true },
          { name: ROWS.runCost, openlit: true, competitor: PER_TRACE },
          { name: ROWS.roi, openlit: true, competitor: false },
          { name: ROWS.savings, openlit: CLOUD_ENT, competitor: false },
        ],
      },
      {
        category: CATEGORY.tracing,
        features: [
          { name: ROWS.tokens, openlit: true, competitor: true },
          { name: ROWS.latency, openlit: true, competitor: true },
          { name: ROWS.logging, openlit: true, competitor: true },
          { name: ROWS.broad, openlit: true, competitor: true },
          { name: ROWS.agentView, openlit: true, competitor: 'Qua trace' },
        ],
      },
      {
        category: CATEGORY.quality,
        features: [
          {
            name: ROWS.prompts,
            openlit: true,
            competitor: 'Thiên về đánh giá / playground',
          },
          { name: ROWS.judge, openlit: true, competitor: true },
          { name: ROWS.experiments, openlit: true, competitor: true },
          { name: ROWS.gateway, openlit: true, competitor: false },
        ],
      },
    ],
    summary: {
      chooseOpenlit: [
        'Bạn cần Apache 2.0 thay vì Elastic License 2.0 để tuân thủ hoặc phân phối lại',
        'Bạn cần chi phí mỗi lượt chạy và ROI từng agent, không chỉ trace và điểm đánh giá',
        'Bạn muốn có gateway với ngân sách, cache và guardrail trong cùng một sản phẩm',
        READ_STORES,
      ],
      chooseCompetitor: [
        'Bộ phận pháp lý của bạn chấp nhận Elastic License 2.0 và bạn muốn dùng công cụ trace, đánh giá của Phoenix',
        'Quy trình của bạn xoay quanh OpenInference và notebook / thử nghiệm đánh giá của Phoenix',
        'Bạn đã dùng Arize để giám sát model ML',
      ],
    },
  },
  'openlit-vs-comet-opik': {
    name: 'Comet Opik',
    tagline: 'OpenLIT và Comet Opik',
    description:
      'OpenLIT và Comet Opik: so sánh hai nền tảng agent theo Apache 2.0. OpenLIT có thêm chi phí và ROI từng agent, cùng ngân sách, cache và guardrail trong gateway.',
    heroHeadline: 'OpenLIT và Comet Opik: lựa chọn thay thế Opik có chi phí và ROI từng agent',
    heroSubheadline:
      'Opik là dự án Apache 2.0 về trace và đánh giá LLM của Comet, công ty theo dõi thử nghiệm ML. OpenLIT cũng theo Apache 2.0 và tự host được, tập trung vào chi phí mỗi lượt chạy và ROI từng agent, với gateway áp dụng ngân sách, cache và guardrail. Dưới đây là so sánh chi tiết.',
    features: [
      {
        category: CATEGORY.deployment,
        features: [
          { name: ROWS.license, openlit: 'Apache 2.0', competitor: 'Apache 2.0' },
          { name: ROWS.selfHost, openlit: true, competitor: true },
          { name: ROWS.cloud, openlit: WAITLIST, competitor: true },
          { name: ROWS.stores, openlit: true, competitor: false },
        ],
      },
      {
        category: CATEGORY.cost,
        features: [
          { name: ROWS.cost, openlit: true, competitor: true },
          { name: ROWS.runCost, openlit: true, competitor: PER_TRACE },
          { name: ROWS.roi, openlit: true, competitor: false },
          { name: ROWS.savings, openlit: CLOUD_ENT, competitor: false },
        ],
      },
      {
        category: CATEGORY.tracing,
        features: [
          { name: ROWS.tokens, openlit: true, competitor: true },
          { name: ROWS.latency, openlit: true, competitor: true },
          { name: ROWS.logging, openlit: true, competitor: true },
          { name: ROWS.broad, openlit: true, competitor: true },
          { name: ROWS.agentView, openlit: true, competitor: 'Qua trace / thử nghiệm' },
        ],
      },
      {
        category: CATEGORY.quality,
        features: [
          { name: ROWS.prompts, openlit: true, competitor: true },
          { name: ROWS.judge, openlit: true, competitor: true },
          { name: ROWS.experiments, openlit: true, competitor: true },
        ],
      },
      {
        category: CATEGORY.teams,
        features: [{ name: ROWS.grafana, openlit: true, competitor: false }],
      },
    ],
    summary: {
      chooseOpenlit: [
        'Bạn cần chi phí mỗi lượt chạy và ROI từng agent ngay cạnh trace và đánh giá',
        'Bạn muốn có gateway với ngân sách, cache, dự phòng và guardrail trong cùng một sản phẩm',
        READ_STORES,
        'Bạn muốn dashboard Grafana nằm ngay cạnh dữ liệu chi phí AI',
      ],
      chooseCompetitor: [
        'Bạn đã dùng Comet ML để theo dõi thử nghiệm và muốn có phần đánh giá của Opik trong cùng tài khoản',
        'Nhu cầu chính của bạn là trace và đánh giá, không cần báo cáo chi phí và ROI',
      ],
    },
  },
  'openlit-vs-braintrust': {
    name: 'Braintrust',
    tagline: 'OpenLIT và Braintrust',
    description:
      'OpenLIT và Braintrust: lựa chọn thay thế Braintrust để đánh giá agent, thử nghiệm và theo dõi chi phí, có ROI từng agent. Apache 2.0, tự host miễn phí.',
    heroHeadline: 'OpenLIT và Braintrust: lựa chọn thay thế Braintrust tự host, có ROI từng agent',
    heroSubheadline:
      'Braintrust là sản phẩm cloud cho prompt, bộ dữ liệu và thử nghiệm đánh giá. OpenLIT là nền tảng Apache 2.0 bạn tự host miễn phí, có đánh giá, thử nghiệm, bộ dữ liệu và prompt ngay cạnh chi phí của từng lượt chạy và ROI của từng agent. Dưới đây là so sánh chi tiết.',
    features: [
      {
        category: CATEGORY.deployment,
        features: [
          { name: ROWS.license, openlit: 'Apache 2.0', competitor: 'Thương mại / ưu tiên cloud' },
          { name: ROWS.selfHost, openlit: true, competitor: 'Hạn chế / thương mại' },
          { name: 'Bản tự host miễn phí', openlit: true, competitor: false },
          { name: ROWS.stores, openlit: true, competitor: false },
        ],
      },
      {
        category: CATEGORY.cost,
        features: [
          { name: ROWS.cost, openlit: true, competitor: true },
          { name: ROWS.runCost, openlit: true, competitor: PER_TRACE },
          { name: ROWS.roi, openlit: true, competitor: false },
          { name: ROWS.savings, openlit: CLOUD_ENT, competitor: false },
        ],
      },
      {
        category: CATEGORY.tracing,
        features: [
          { name: ROWS.tokens, openlit: true, competitor: true },
          { name: ROWS.latency, openlit: true, competitor: true },
          { name: ROWS.logging, openlit: true, competitor: true },
          { name: ROWS.broad, openlit: true, competitor: 'Qua SDK / tích hợp' },
        ],
      },
      {
        category: CATEGORY.quality,
        features: [
          { name: ROWS.prompts, openlit: true, competitor: true },
          { name: ROWS.judge, openlit: true, competitor: true },
          { name: 'Bộ dữ liệu và thử nghiệm', openlit: true, competitor: true },
        ],
      },
      {
        category: 'Giá và dữ liệu',
        features: [
          { name: 'Tự host miễn phí', openlit: true, competitor: false },
          {
            name: 'Dữ liệu nằm trên hạ tầng của bạn',
            openlit: 'Toàn bộ (tự host)',
            competitor: 'Mặc định trên cloud',
          },
        ],
      },
    ],
    summary: {
      chooseOpenlit: [
        'Bạn cần một hệ thống Apache 2.0, tự host để tuân thủ hoặc kiểm soát chi phí',
        'Bạn muốn có đánh giá và thử nghiệm ngay cạnh chi phí của từng lượt chạy và ROI của từng agent',
        'Bạn muốn có gateway với ngân sách, cache và guardrail trong cùng một sản phẩm',
        'Bạn muốn tự host không giới hạn mức dùng, không trả phí SaaS theo từng trace',
      ],
      chooseCompetitor: [
        'Bạn muốn một sản phẩm cloud được quản lý cho thử nghiệm đánh giá và bộ dữ liệu',
        'Bạn không bắt buộc phải tự host hay có giấy phép tự do',
      ],
    },
  },
  'openlit-vs-openllmetry': {
    name: 'OpenLLMetry',
    tagline: 'OpenLIT và OpenLLMetry',
    description:
      'OpenLIT và OpenLLMetry: OpenLLMetry là thư viện instrumentation; OpenLIT là nền tảng tự host có chi phí và ROI từng agent, trace, đánh giá và guardrail.',
    heroHeadline: 'OpenLIT và OpenLLMetry: nền tảng đầy đủ, không chỉ là thư viện instrumentation',
    heroSubheadline:
      'OpenLLMetry (của Traceloop) là thư viện instrumentation, gửi trace LLM tới backend do bạn vận hành. OpenLIT là nền tảng tự host đầy đủ: tính giá từng lượt chạy của agent, cho thấy ROI từng agent, có giao diện, đánh giá, thử nghiệm, prompt và gateway. OpenLIT cũng nhận được trace do OpenLLMetry gửi. Dưới đây là so sánh chi tiết.',
    features: [
      {
        category: 'Đây là gì',
        features: [
          {
            name: 'Loại sản phẩm',
            openlit: 'Nền tảng chi phí và ROI cho AI + SDK',
            competitor: 'Thư viện instrumentation',
          },
          { name: ROWS.license, openlit: 'Apache 2.0', competitor: 'Apache 2.0 (SDK)' },
          { name: 'Giao diện sản phẩm tự host', openlit: true, competitor: false },
          {
            name: 'Cần backend riêng',
            openlit: 'Tùy chọn (có kho dữ liệu đi kèm)',
            competitor: true,
          },
        ],
      },
      {
        category: CATEGORY.tracing,
        features: [
          { name: 'Tự động instrument lượt gọi LLM', openlit: true, competitor: true },
          { name: 'Thuộc tính token / chi phí trên span', openlit: true, competitor: true },
          { name: 'Giao diện trace có sẵn', openlit: true, competitor: false },
          { name: 'Dashboard có sẵn', openlit: true, competitor: false },
        ],
      },
      {
        category: 'Tính năng nền tảng',
        features: [
          { name: ROWS.runCost, openlit: true, competitor: false },
          { name: ROWS.roi, openlit: true, competitor: false },
          { name: ROWS.judge, openlit: true, competitor: false },
          { name: ROWS.prompts, openlit: true, competitor: false },
          { name: ROWS.gateway, openlit: true, competitor: false },
        ],
      },
      {
        category: 'Khả năng kết hợp',
        features: [
          {
            name: 'Gửi được trace tới OpenLIT',
            openlit: 'Không áp dụng (chính là nền tảng)',
            competitor: true,
          },
          { name: ROWS.stores, openlit: true, competitor: 'Gửi tới backend của bạn' },
        ],
      },
    ],
    summary: {
      chooseOpenlit: [
        'Bạn muốn một giao diện tự host cho trace, chi phí, đánh giá và prompt, không chỉ một SDK',
        'Bạn cần có sẵn chi phí mỗi lượt chạy và ROI từng agent',
        'Bạn muốn một nền tảng Apache 2.0 gồm cả phần instrumentation lẫn backend',
        'Bạn muốn đưa trace từ OpenLLMetry hoặc thư viện instrumentation khác vào OpenLIT',
      ],
      chooseCompetitor: [
        'Bạn chỉ cần thư viện instrumentation và đã có backend cho trace',
        'Bạn đang chuẩn hóa việc instrument bằng Traceloop/OpenLLMetry trên các dịch vụ',
        'Bạn không cần giao diện sản phẩm cho prompt, đánh giá hay chi phí',
      ],
    },
  },
}

/** A bullet as part of a sentence: no full stop, "Bạn …" → "bạn …". */
const inSentence = (s: string) => {
  const t = s.trim().replace(/[.…]+$/, '')
  return /^(Bạn|Bộ phận|Đội ngũ|Quy trình|Nhu cầu|Agent của)/.test(t)
    ? t[0].toLowerCase() + t.slice(1)
    : t
}

/** Questions people ask about OpenLIT and another tool, answered from the data above. */
export function COMPARE_FAQ(
  c: Competitor,
  license?: Competitor['features'][number]['features'][number]
) {
  const name = c.name
  const text = (v: boolean | string) =>
    v === true ? 'giấy phép tự do' : v === false ? 'độc quyền' : v
  const faq = [
    {
      question: `OpenLIT và ${name} khác nhau thế nào?`,
      answer: c.heroSubheadline.replace(/\s*Dưới đây là so sánh chi tiết\.?$/, '').trim(),
    },
    {
      question: `Khi nào nên chọn OpenLIT thay vì ${name}?`,
      answer: `Chọn OpenLIT khi: ${c.summary.chooseOpenlit.map(inSentence).join('; ')}.`,
    },
    {
      question: `Khi nào nên chọn ${name} thay vì OpenLIT?`,
      answer: `Chọn ${name} khi: ${c.summary.chooseCompetitor.map(inSentence).join('; ')}.`,
    },
  ]
  if (license) {
    faq.push({
      question: `${name} dùng giấy phép nào?`,
      answer: `${name}: ${text(license.competitor)}.${c.openSourceUrl ? ` Nguồn: ${c.openSourceUrl}.` : ''} OpenLIT: ${text(license.openlit)}, tự host miễn phí. Nguồn: https://github.com/openlit/openlit.`,
    })
  }
  return faq
}
