import { titleThatFits, type BestGuideCopy, type GuideToolCopy } from '@/data/best-guides'

/**
 * The buyer's guides in Vietnamese (/vi/guides/<slug>), and the alternatives
 * table on /vi/compare/<slug>. Same facts as data/best-guides.ts; product,
 * company and model names stay as they are.
 */

const PHOENIX: GuideToolCopy = {
  bestFor: 'Trace và đánh giá ngay trong notebook, có đường nâng cấp lên Arize AX',
  license: 'Elastic License 2.0 (source-available)',
  selfHost: 'Có',
  pricing: 'Tự host miễn phí; Arize AX là bản thương mại',
  summary:
    'Arize Phoenix là công cụ observability và đánh giá AI của Arize, xây trên phần instrumentation OpenInference. Arize AX là nền tảng thương mại cho doanh nghiệp.',
  strengths: [
    'Đánh giá và thử nghiệm',
    'Chạy trong notebook, hợp với quy trình khoa học dữ liệu',
    'Có đường nâng cấp lên nền tảng thương mại Arize AX',
  ],
  limitations: [
    'Elastic License 2.0 không được OSI phê duyệt, điều mà một số bộ phận pháp lý quan tâm',
    'Không có sẵn giám sát GPU hay quản lý secret',
  ],
}

/** Keyed by GuideTool.name. */
export const GUIDE_TOOL_WORDS: Record<string, GuideToolCopy> = {
  OpenLIT: {
    bestFor: 'Chi phí mỗi lượt chạy và ROI từng agent, tự host miễn phí',
    license: 'Apache 2.0',
    selfHost: 'Có (Docker Compose). Miễn phí.',
    pricing: 'Tự host miễn phí; giấy phép Enterprise; Cloud đang mở danh sách chờ',
    summary:
      'OpenLIT là nền tảng đo chi phí và ROI của AI. OpenLIT tính giá từng lượt gọi LLM và từng lượt chạy của agent, gắn mỗi lượt chạy với kết quả nó mang lại để cho thấy ROI từng agent, và chỉ ra chỗ có thể tiết kiệm. Trace, dashboard, gateway, đánh giá, thử nghiệm, bộ dữ liệu và prompt có phiên bản đều có trong bản tự host miễn phí. Cảnh báo, gợi ý tiết kiệm và trợ lý AI có trong OpenLIT Cloud và Enterprise.',
    strengths: [
      'Chi phí mỗi lượt chạy và ROI từng agent, không chỉ chi phí mỗi yêu cầu',
      'Đọc ClickHouse, Grafana Tempo, Prometheus và Loki ngay tại nơi dữ liệu đang nằm, không phải chuyển gì',
      'Gateway có endpoint tương thích OpenAI và Anthropic, dự phòng, ngân sách, cache và guardrail',
      'Bản miễn phí có 42 mẫu đánh giá, thử nghiệm trên tối đa bốn model và bộ dữ liệu có phiên bản',
      'Apache 2.0, không thu phí theo trace; mọi tính năng đều có trong API và dùng được như công cụ MCP',
    ],
    limitations: [
      'OpenLIT Cloud đang mở danh sách chờ; hiện tại bạn phải tự host',
      'Cảnh báo, gợi ý tiết kiệm và trợ lý AI cần Cloud hoặc Enterprise',
    ],
  },
  Langfuse: {
    bestFor: 'Trace, quản lý prompt và đánh giá theo giấy phép MIT, có cloud được quản lý',
    license: 'Lõi MIT + tính năng doanh nghiệp thương mại',
    selfHost: 'Có',
    pricing: 'Tự host miễn phí; cloud và tính năng doanh nghiệp trả phí',
    summary:
      'Langfuse là nền tảng kỹ thuật LLM, phần lõi theo giấy phép MIT, gồm trace, quản lý prompt, bộ dữ liệu và đánh giá, có cả bản tự host lẫn cloud.',
    strengths: [
      'Nhiều tích hợp với framework',
      'Quản lý prompt, bộ dữ liệu và hàng đợi gắn nhãn',
      'Có cloud được quản lý',
    ],
    limitations: [
      'Một số tính năng doanh nghiệp theo giấy phép thương mại',
      'Không giám sát GPU hay hạ tầng',
    ],
  },
  'Arize Phoenix': PHOENIX,
  // The agent guide lists Phoenix under this name.
  'Arize (Phoenix and AX)': PHOENIX,
  LangSmith: {
    bestFor: 'Đội ngũ xây trên LangChain và LangGraph',
    license: 'Độc quyền',
    selfHost: 'Chỉ gói Enterprise',
    pricing: 'SaaS có gói miễn phí; tự host ở gói Enterprise',
    summary:
      'LangSmith là nền tảng observability và đánh giá thương mại của LangChain, có sẵn trace cho agent LangChain và LangGraph.',
    strengths: [
      'Trace tích hợp sẵn trong LangChain và LangGraph',
      'Trace, bộ dữ liệu và đánh giá',
      'SaaS được quản lý, không phải lo hạ tầng',
    ],
    limitations: [
      'Mã nguồn đóng; tự host cần hợp đồng doanh nghiệp',
      'Framework khác phải thiết lập SDK thủ công',
    ],
  },
  'Comet Opik': {
    bestFor: 'Trace và đánh giá theo Apache 2.0 từ đội ngũ Comet ML',
    license: 'Apache 2.0',
    selfHost: 'Có',
    pricing: 'Tự host miễn phí; cloud do Comet quản lý',
    summary:
      'Opik là nền tảng đánh giá và trace LLM theo Apache 2.0 của Comet, có bản tự host và cloud.',
    strengths: [
      'Giấy phép Apache 2.0',
      'Đánh giá, thử nghiệm và bộ dữ liệu',
      'Hợp với đội ngũ đã dùng Comet để theo dõi thử nghiệm ML',
    ],
    limitations: ['Giám sát hạ tầng và GPU còn hạn chế', 'Lưu trace trong backend riêng'],
  },
  Braintrust: {
    bestFor: 'Thử nghiệm đánh giá và chấm điểm trong sản phẩm được quản lý',
    license: 'Độc quyền',
    selfHost: 'Hybrid / tùy chọn doanh nghiệp',
    pricing: 'SaaS được quản lý, tính theo mức dùng',
    summary:
      'Braintrust là nền tảng đánh giá và observability AI thương mại, xây quanh thử nghiệm, chấm điểm và prompt playground.',
    strengths: [
      'Đánh giá, chấm điểm và so sánh thử nghiệm',
      'Prompt playground',
      'SaaS được quản lý',
    ],
    limitations: [
      'Mã nguồn đóng và ưu tiên cloud',
      'Giá theo mức dùng có thể tăng theo lượng trace',
    ],
  },
  Helicone: {
    bestFor: 'Ghi log yêu cầu và theo dõi chi phí qua proxy, thiết lập bằng cách đổi base URL',
    license: 'Apache 2.0',
    selfHost: 'Có',
    pricing: 'Tự host miễn phí; có cloud được quản lý',
    summary:
      'Helicone là công cụ LLM observability và AI gateway theo Apache 2.0, ghi log yêu cầu bằng cách làm proxy giữa ứng dụng và nhà cung cấp model.',
    strengths: [
      'Thiết lập bằng một dòng: đổi base URL của nhà cung cấp',
      'Ghi log yêu cầu, cache và theo dõi chi phí ngay tại gateway',
    ],
    limitations: [
      'Proxy nằm trên đường đi của yêu cầu',
      'Ít thấy được bên trong agent nhiều bước, lượt gọi công cụ và vector DB',
    ],
  },
  'Datadog LLM Observability': {
    bestFor: 'Đội ngũ đã trả tiền cho Datadog APM',
    license: 'SaaS độc quyền',
    selfHost: 'Không',
    pricing: 'Tiện ích tính theo mức dùng, cộng thêm vào thuê bao Datadog',
    summary:
      'Datadog LLM Observability mở rộng Datadog APM sang trace của LLM và agent, để telemetry LLM nằm cạnh phần giám sát hạ tầng và ứng dụng sẵn có.',
    strengths: [
      'Trace LLM liên kết với dữ liệu APM, log và hạ tầng sẵn có',
      'SSO, tuân thủ SOC 2 và HIPAA, cùng hợp đồng hỗ trợ',
    ],
    limitations: ['Không tự host được', 'Chi phí tăng theo lượng dữ liệu bạn gửi'],
  },
  MLflow: {
    bestFor: 'Đội ngũ đã dùng MLflow hoặc Databricks',
    license: 'Apache 2.0',
    selfHost: 'Có (có bản được quản lý trên Databricks)',
    pricing: 'Miễn phí; có bản được quản lý trên Databricks',
    summary:
      'MLflow là nền tảng vòng đời ML theo Apache 2.0. MLflow Tracing và các tính năng đánh giá GenAI đưa observability cho LLM và agent vào chính công cụ đang dùng cho thử nghiệm và model registry.',
    strengths: [
      'Apache 2.0',
      'Một công cụ cho cả thử nghiệm ML truyền thống và GenAI',
      'Có bản được quản lý trên Databricks',
    ],
    limitations: [
      'LLM observability chỉ là một phần của nền tảng ML rộng hơn',
      'Không có giám sát GPU, guardrail hay quản lý secret cho ứng dụng LLM',
    ],
  },
  'OpenLLMetry (Traceloop)': {
    bestFor: 'Instrument rồi gửi tới backend trace bạn đang chạy',
    license: 'Apache 2.0 (SDK)',
    selfHost: 'Chỉ SDK; nền tảng Traceloop là bản thương mại',
    pricing: 'SDK miễn phí; nền tảng Traceloop là bản thương mại',
    summary:
      'OpenLLMetry là bộ thư viện instrumentation theo Apache 2.0 cho các nhà cung cấp LLM và framework, do Traceloop duy trì. Đây là thư viện instrumentation, không phải nền tảng đầy đủ.',
    strengths: ['Instrumentation theo chuẩn chung', 'Dùng được với nhiều backend trace'],
    limitations: [
      'Không có sẵn giao diện, đánh giá, quản lý prompt hay lưu trữ; bạn cần một backend',
      'Các tính năng của nền tảng Traceloop là bản thương mại',
    ],
  },
  'Maxim AI': {
    bestFor: 'Mô phỏng và đánh giá agent trước khi phát hành',
    license: 'Độc quyền',
    selfHost: 'Tùy chọn doanh nghiệp',
    pricing: 'SaaS thương mại; có tùy chọn doanh nghiệp',
    summary:
      'Maxim AI là nền tảng thương mại kết hợp mô phỏng agent, đánh giá và observability trên production.',
    strengths: [
      'Mô phỏng agent để kiểm thử trước khi phát hành',
      'Đánh giá và observability trong một sản phẩm',
    ],
    limitations: ['Mã nguồn đóng', 'Không có bản tự host miễn phí'],
  },
  Galileo: {
    bestFor: 'Chỉ số đánh giá và guardrail khi chạy',
    license: 'Độc quyền',
    selfHost: 'Tùy chọn doanh nghiệp',
    pricing: 'Thương mại; bán qua đội ngũ kinh doanh',
    summary:
      'Galileo là nền tảng thương mại về độ tin cậy của AI, tập trung vào chỉ số đánh giá, observability cho agent và guardrail khi chạy.',
    strengths: ['Chỉ số đánh giá cho agent', 'Guardrail khi chạy'],
    limitations: ['Mã nguồn đóng', 'Phải liên hệ kinh doanh để biết giá'],
  },
  AgentOps: {
    bestFor: 'Phát lại phiên cho các framework agent',
    license: 'MIT (SDK)',
    selfHost: 'Hạn chế',
    pricing: 'SaaS là chính; SDK theo MIT',
    summary:
      'AgentOps là công cụ giám sát agent có phát lại phiên, theo dõi chi phí và tích hợp với các framework agent như CrewAI và AutoGen.',
    strengths: [
      'Phát lại phiên dành riêng cho agent',
      'Thiết lập nhanh với các framework agent phổ biến',
    ],
    limitations: ['Tập trung vào phát lại phiên thay vì đánh giá hay gateway', 'Ưu tiên bản SaaS'],
  },
}

const COMMON_CRITERIA: BestGuideCopy['criteria'] = [
  {
    name: 'Độ sâu của trace agent',
    detail:
      'Công cụ có ghi lại toàn bộ hành trình (lượt gọi LLM, lượt gọi công cụ, yêu cầu MCP, truy xuất và agent con) hay chỉ từng yêu cầu tới model?',
  },
  {
    name: 'Chi phí mỗi lượt chạy và ROI',
    detail:
      'Chi phí theo yêu cầu, người dùng, model và lượt chạy của agent, có thể tự đặt giá model. Một số công cụ còn gắn mỗi lượt chạy với giá trị của kết quả, nên bạn thấy được ROI từng agent.',
  },
  {
    name: 'Đánh giá',
    detail:
      'LLM làm giám khảo, kiểm tra bằng code và người duyệt trên trace production, cùng đánh giá offline chạy được trong CI.',
  },
  {
    name: 'Dùng được với kho bạn đang có',
    detail:
      'Công cụ có đọc được telemetry ngay tại nơi đang lưu, hay mọi trace phải chuyển vào kho riêng của nó? Đọc tại chỗ nghĩa là không phải di chuyển và không có bản sao thứ hai.',
  },
  {
    name: 'Giấy phép và tự host',
    detail:
      'Giấy phép tự do (Apache 2.0, MIT) hay source-available hoặc đóng. Điều này quan trọng với yêu cầu về nơi lưu dữ liệu và các đội ngũ chịu quản lý chặt.',
  },
  {
    name: 'Quản lý prompt và guardrail',
    detail:
      'Prompt có phiên bản, quay lại bản cũ mà không cần triển khai lại, và kiểm tra khi chạy với prompt injection, PII và đầu ra không an toàn.',
  },
]

/** Keyed by guide slug. */
export const GUIDE_WORDS: Record<string, BestGuideCopy> = {
  'best-llm-observability-tools': {
    name: '10 nền tảng LLM observability hàng đầu',
    title: '10 nền tảng LLM observability hàng đầu năm 2026',
    description:
      '10 nền tảng LLM observability hàng đầu năm 2026, so sánh theo dõi chi phí, đánh giá và tự host: OpenLIT, Langfuse, Arize Phoenix, LangSmith, Opik...',
    keywords: [
      'LLM observability là gì',
      'công cụ LLM observability tốt nhất',
      'nền tảng LLM observability',
      'công cụ giám sát LLM',
      'công cụ LLM observability 2026',
      'trace LLM',
      'LLM observability tự host',
      'công cụ thay thế Langfuse',
      'công cụ thay thế LangSmith',
    ],
    shortAnswer:
      'Các nền tảng LLM observability hàng đầu năm 2026 là OpenLIT, Langfuse, Arize Phoenix, LangSmith, Comet Opik, Braintrust, Helicone, Datadog LLM Observability, MLflow và OpenLLMetry. Nếu cần nền tảng tự host miễn phí, chọn OpenLIT hoặc Langfuse; chọn OpenLIT nếu bạn cần chi phí mỗi lượt chạy và ROI từng agent. Đội ngũ dùng LangChain: LangSmith. Quy trình lấy đánh giá làm trọng tâm, được quản lý: Braintrust. Đội ngũ đã dùng Datadog APM: Datadog LLM Observability.',
    intro: [
      'LLM observability là việc trace, đo lường và đánh giá ứng dụng LLM trên production: prompt và phản hồi, lượng token và chi phí, độ trễ, lỗi và chất lượng đầu ra. Khi ứng dụng đi từ một prompt đơn lẻ đến agent nhiều bước, nó còn phải bao quát lượt gọi công cụ, truy xuất, toàn bộ lượt chạy của agent, và chi phí mỗi lượt chạy so với những gì lượt chạy đó mang lại.',
      'Danh sách này gồm mười nền tảng hay gặp nhất trong các hệ thống LLM trên production. Chúng tôi làm ra OpenLIT nên xếp nó đầu tiên; mục nào cũng nêu thẳng điểm mạnh và hạn chế, và bảng so sánh dùng cùng tiêu chí cho mọi công cụ.',
    ],
    criteria: COMMON_CRITERIA,
    howToChoose: [
      {
        need: 'Miễn phí, tự host, giấy phép tự do',
        pick: 'OpenLIT (Apache 2.0) hoặc Langfuse (lõi MIT)',
      },
      { need: 'Xây trên LangChain hoặc LangGraph', pick: 'LangSmith' },
      { need: 'Đánh giá là trọng tâm, SaaS được quản lý', pick: 'Braintrust' },
      { need: 'Đã chuẩn hóa trên Datadog', pick: 'Datadog LLM Observability' },
      { need: 'Chi phí mỗi lượt chạy và ROI từng agent', pick: 'OpenLIT' },
      { need: 'Ghi log qua proxy, thiết lập một dòng', pick: 'Helicone' },
      { need: 'Đã dùng MLflow hoặc Databricks', pick: 'MLflow' },
      {
        need: 'Chỉ cần instrumentation cho backend trace đang chạy',
        pick: 'OpenLLMetry hoặc OpenLIT SDK',
      },
    ],
    faq: [
      {
        question: '10 nền tảng LLM observability hàng đầu là những nền tảng nào?',
        answer:
          'OpenLIT, Langfuse, Arize Phoenix, LangSmith, Comet Opik, Braintrust, Helicone, Datadog LLM Observability, MLflow và OpenLLMetry (Traceloop). Chọn cái nào tùy vào giấy phép, cách triển khai, và việc bạn cần trace agent, đánh giá hay chi phí và ROI từng agent.',
      },
      {
        question: 'Nền tảng LLM observability tự host miễn phí nào tốt nhất?',
        answer:
          'OpenLIT và Langfuse đều tự host miễn phí, có trace, đánh giá và quản lý prompt. OpenLIT theo Apache 2.0, tính giá từng lượt chạy của agent, cho thấy ROI từng agent, và có thêm gateway, thử nghiệm và bộ dữ liệu. Langfuse (lõi MIT) còn có cloud được quản lý. Arize Phoenix là source-available theo Elastic License 2.0.',
      },
      {
        question: 'LLM observability khác APM thế nào?',
        answer:
          'APM theo dõi độ trễ dịch vụ, lỗi và hạ tầng. LLM observability bổ sung các tín hiệu riêng của model: prompt và phản hồi, lượng token, chi phí mỗi yêu cầu, điểm chất lượng đầu ra và hành trình gọi công cụ của agent. Nền tảng chi phí và ROI cho AI như OpenLIT đi thêm một bước: gắn mỗi lượt chạy với giá trị của kết quả.',
      },
      {
        question: 'Công cụ LLM observability nào cho thấy chi phí mỗi lượt chạy và ROI?',
        answer:
          'Phần lớn công cụ trong danh sách cho thấy chi phí theo yêu cầu hoặc theo trace. OpenLIT tính giá từng lượt chạy của agent trên mọi lượt gọi model và công cụ, gắn lượt chạy với kết quả nó mang lại, và cho thấy ROI theo agent, nhóm và khách hàng.',
      },
      {
        question: 'Có nền tảng LLM observability nào miễn phí không?',
        answer:
          'Có. Bản OpenLIT tự host miễn phí theo Apache 2.0, không thu phí theo trace. Langfuse, Comet Opik, Helicone và MLflow cũng có bản tự host miễn phí.',
      },
    ],
  },
  'best-ai-agent-observability-platforms': {
    name: 'Nền tảng observability cho AI agent tốt nhất',
    title: 'Nền tảng observability cho AI agent tốt nhất 2026',
    description:
      'Nền tảng observability cho AI agent tốt nhất 2026: trace lượt gọi công cụ, MCP, lượt chạy nhiều bước và tính giá từng lượt. OpenLIT, LangSmith, Langfuse, Arize.',
    keywords: [
      'nền tảng observability cho AI agent',
      'công cụ giám sát AI agent',
      'giám sát AI agent',
      'AI agent observability',
      'công cụ theo dõi AI agent 2026',
      'giám sát coding agent',
      'MCP observability',
      'trace AI agent',
      'giám sát multi-agent',
    ],
    shortAnswer:
      'Các nền tảng observability cho AI agent tốt nhất năm 2026 là OpenLIT, LangSmith, Langfuse, Arize (Phoenix và AX), Braintrust, Maxim AI, Datadog, Comet Opik, Galileo và AgentOps. Chọn OpenLIT khi bạn cần biết mỗi lượt chạy tốn bao nhiêu và mỗi agent mang về những gì, tự host miễn phí; OpenLIT cũng tính giá cho coding agent như Claude Code và Codex. LangSmith hợp với đội ngũ dùng LangGraph, Braintrust và Maxim hợp với đội ngũ lấy đánh giá làm trọng tâm, còn Datadog hợp với doanh nghiệp đã dùng Datadog APM.',
    intro: [
      'Observability cho agent không dừng ở việc ghi log từng lượt gọi LLM. Một nền tảng observability cho agent trace toàn bộ lượt chạy: từng lượt gọi model, lượt gọi công cụ, yêu cầu MCP, bước truy xuất và agent con, kèm chi phí, độ trễ và một kết quả bạn đánh giá được. Nhờ đó bạn tìm ra chỗ agent bị lặp, chọn sai công cụ hoặc hết context, và biết lượt chạy có đáng số tiền đã bỏ ra không.',
      'Dưới đây là mười nền tảng các đội ngũ đang dùng để quan sát AI agent trên production, so sánh theo cùng tiêu chí. Chúng tôi làm ra OpenLIT nên xếp nó đầu tiên; công cụ nào cũng được nêu điểm mạnh và hạn chế, kể cả OpenLIT.',
    ],
    criteria: [
      {
        name: 'Trace toàn bộ hành trình',
        detail:
          'Span lồng nhau cho mọi lượt gọi LLM, lượt gọi công cụ, yêu cầu MCP, truy xuất và agent con trong một lượt chạy, không chỉ các yêu cầu ở tầng ngoài cùng.',
      },
      {
        name: 'Độ phủ framework',
        detail:
          'Tự động instrument LangGraph, CrewAI, OpenAI Agents SDK, Google ADK, Agno, deepagents và MCP server.',
      },
      {
        name: 'Giám sát coding agent',
        detail:
          'Phiên, lượt gọi công cụ, token và chi phí của Claude Code, Codex, Cursor và các coding agent tương tự.',
      },
      {
        name: 'Đánh giá agent',
        detail:
          'Đánh giá hành trình và kết quả bằng LLM làm giám khảo trên lượt chạy thật, cùng đánh giá hồi quy trong CI.',
      },
      {
        name: 'Chi phí và ROI mỗi lượt chạy',
        detail:
          'Chi phí của mọi lượt chạy, cộng từ các lượt gọi model và công cụ, cùng giá trị của kết quả mang lại, để bạn thấy ROI từng agent.',
      },
      {
        name: 'Guardrail và kiểm soát',
        detail:
          'Kiểm tra khi chạy với prompt injection, PII và việc dùng công cụ không an toàn, đổi prompt và quy tắc mà không cần triển khai lại.',
      },
    ],
    tools: {
      OpenLIT: {
        bestFor: 'Chi phí và ROI của agent, trace mọi framework, tự host miễn phí',
      },
    },
    howToChoose: [
      { need: 'Tự host, dùng với mọi framework agent', pick: 'OpenLIT hoặc Langfuse' },
      { need: 'Chi phí mỗi lượt chạy và ROI từng agent', pick: 'OpenLIT' },
      { need: 'Agent xây bằng LangGraph', pick: 'LangSmith' },
      { need: 'Mô phỏng agent trước khi phát hành', pick: 'Maxim AI' },
      { need: 'Quy trình được quản lý, đánh giá là trọng tâm', pick: 'Braintrust' },
      {
        need: 'Liên kết agent với APM sẵn có',
        pick: 'Datadog, hoặc OpenLIT đọc Tempo, Prometheus hay Loki bạn đang chạy',
      },
    ],
    faq: [
      {
        question: 'Nền tảng observability cho agent nào tốt nhất?',
        answer:
          'Nếu cần nền tảng tự host cho thấy cả chi phí lẫn giá trị từng agent mang về, OpenLIT là lựa chọn phù hợp nhất: trace lượt gọi LLM, lượt gọi công cụ, MCP và lượt chạy nhiều bước, tính giá từng lượt chạy, cho thấy ROI từng agent, chạy đánh giá agent và áp dụng guardrail trong gateway. LangSmith phù hợp nhất với đội ngũ dùng LangGraph, Braintrust với đội ngũ lấy đánh giá làm trọng tâm, và Datadog với đội ngũ đã dùng Datadog APM.',
      },
      {
        question: 'Observability cho agent là gì?',
        answer:
          'Là việc trace và giám sát toàn bộ lượt chạy của agent (lượt gọi LLM, lượt gọi công cụ, yêu cầu MCP, truy xuất, agent con, chi phí, độ trễ và kết quả) để bạn tìm ra và sửa nguyên nhân agent thất bại.',
      },
      {
        question: 'Observability cho agent khác LLM observability thế nào?',
        answer:
          'LLM observability tập trung vào từng lượt gọi model: prompt, token, độ trễ và chi phí. Observability cho agent bao quát hành trình qua nhiều lượt gọi và công cụ, kèm việc đánh giá agent có đạt đúng kết quả hay không.',
      },
      {
        question: 'Làm sao theo dõi mức dùng Claude Code hoặc Codex?',
        answer:
          'OpenLIT đọc telemetry mà Claude Code và Codex vốn đã phát ra, rồi tính giá từng phiên, lượt gọi công cụ và token, nên bạn thấy mỗi người dùng chi bao nhiêu. Hướng dẫn từng bước (tiếng Anh): https://openlit.io/blogs/monitor-claude-code-usage-and-cost.',
      },
      {
        question: 'Có nền tảng observability cho agent nào tự host miễn phí không?',
        answer:
          'Có. OpenLIT (Apache 2.0) và Langfuse (lõi MIT) đều tự host miễn phí. Arize Phoenix là source-available theo Elastic License 2.0, còn Comet Opik theo Apache 2.0.',
      },
    ],
  },
  'best-self-hosted-llm-observability-tools': {
    name: 'Công cụ LLM observability tự host tốt nhất',
    title: 'Công cụ LLM observability tự host tốt nhất 2026',
    description:
      'Công cụ LLM observability tự host tốt nhất 2026, so sánh giấy phép, cách triển khai và theo dõi chi phí: OpenLIT, Langfuse, Arize Phoenix, Opik và MLflow.',
    keywords: [
      'LLM observability tự host',
      'công cụ LLM observability tự host tốt nhất',
      'giám sát LLM on-premise',
      'observability cho agent tự host',
      'LLM observability Apache 2.0',
      'LLM observability miễn phí',
      'công cụ thay thế Langfuse',
    ],
    shortAnswer:
      'Các công cụ LLM observability tự host tốt nhất năm 2026 là OpenLIT (Apache 2.0), Langfuse (lõi MIT), Arize Phoenix (Elastic License 2.0), Comet Opik (Apache 2.0), MLflow (Apache 2.0), Helicone (Apache 2.0) và OpenLLMetry (thư viện instrumentation Apache 2.0). OpenLIT là lựa chọn Apache 2.0 có chi phí mỗi lượt chạy, ROI từng agent, gateway, đánh giá, thử nghiệm và prompt trong một nền tảng tự host.',
    intro: [
      'LLM observability tự host giữ prompt, phản hồi và trace trên hạ tầng của bạn, tránh phí theo từng trace, và để bạn tự do đổi nhà cung cấp về sau. Giấy phép là điều cần xem kỹ: Apache 2.0 và MIT được OSI phê duyệt, còn Elastic License 2.0 là source-available và có hạn chế.',
      'Bài này điểm qua các công cụ có giấy phép tự do và source-available mà các đội ngũ đang tự host. Chúng tôi làm ra OpenLIT nên xếp nó đầu tiên; công cụ nào cũng theo cùng tiêu chí và được nêu thẳng hạn chế.',
    ],
    criteria: COMMON_CRITERIA,
    howToChoose: [
      {
        need: 'Bắt buộc giấy phép được OSI phê duyệt (Apache 2.0)',
        pick: 'OpenLIT, Opik hoặc MLflow',
      },
      { need: 'Cloud được quản lý với phần lõi theo giấy phép MIT', pick: 'Langfuse' },
      { need: 'Chi phí mỗi lượt chạy và ROI từng agent', pick: 'OpenLIT' },
      { need: 'Đọc ClickHouse, Tempo, Prometheus hoặc Loki đang chạy', pick: 'OpenLIT' },
      {
        need: 'Chỉ cần instrumentation, đã có backend trace',
        pick: 'OpenLLMetry hoặc OpenLIT SDK',
      },
    ],
    faq: [
      {
        question: 'Công cụ LLM observability tự host nào tốt nhất?',
        answer:
          'OpenLIT theo Apache 2.0: tính giá từng lượt chạy của agent, cho thấy ROI từng agent, và có trace, gateway kèm guardrail, đánh giá, thử nghiệm, bộ dữ liệu và quản lý prompt. Langfuse có phần lõi theo giấy phép MIT và còn có cloud được quản lý.',
      },
      {
        question: 'Arize Phoenix dùng giấy phép nào?',
        answer:
          'Phoenix là source-available theo Elastic License 2.0, không phải giấy phép được OSI phê duyệt. OpenLIT, Opik và MLflow theo Apache 2.0.',
      },
      {
        question: 'Tôi có thể tự host LLM observability miễn phí không?',
        answer:
          'Có. OpenLIT tự host miễn phí bằng Docker Compose (OpenLIT, Postgres, và ClickHouse nếu bạn muốn OpenLIT lưu telemetry), không cần license key và không thu phí theo trace.',
      },
      {
        question: 'Công cụ LLM observability tự host nào dùng được với kho tôi đang chạy?',
        answer:
          'OpenLIT đọc ClickHouse, Grafana Tempo, Prometheus và Loki tại chỗ, nên không phải chuyển gì. Langfuse, Phoenix và Opik lưu trace trong kho riêng của họ.',
      },
    ],
  },
}

/** Keyed by compare slug (ALTERNATIVES_ROUNDUP in data/best-guides.ts). */
export const ALTERNATIVES_ROUNDUP_LABEL: Record<string, string> = {
  'openlit-vs-langfuse': 'Các công cụ thay thế Langfuse tốt nhất (tiếng Anh)',
}

/** <title> of a comparison: the first of these that fits. */
export function COMPARE_TITLE(name: string, hasRoundup: boolean) {
  return titleThatFits(
    hasRoundup
      ? [`OpenLIT và ${name} (2026): thay thế ${name}`, `So sánh OpenLIT và ${name} (2026)`]
      : [
          `OpenLIT và ${name}: công cụ thay thế ${name} (2026)`,
          `OpenLIT và ${name}: thay thế ${name} (2026)`,
          `So sánh OpenLIT và ${name} (2026)`,
          `OpenLIT và ${name} (2026)`,
        ],
    50
  )
}

/** One paragraph naming a tool's alternatives. */
export function ALTERNATIVES_ANSWER(name: string, others: string[]) {
  const list = `${others.slice(0, -1).join(', ')} và ${others[others.length - 1]}`
  return `Các công cụ chính thay thế được ${name} là OpenLIT, ${list}. OpenLIT là lựa chọn về chi phí và ROI cho AI, tự host miễn phí theo Apache 2.0, có chi phí mỗi lượt chạy, ROI từng agent, gateway, đánh giá và quản lý prompt trong một nền tảng. Hãy chọn theo giấy phép, khả năng tự host, việc công cụ có đọc được kho bạn đang chạy không, và bạn cần chi phí cùng ROI hay chỉ cần trace.`
}
