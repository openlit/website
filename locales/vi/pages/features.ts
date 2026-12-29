import type { FeatureCopy, FEATURES_INDEX as En_FEATURES_INDEX } from '@/data/features'

/**
 * The feature pages' words in Vietnamese (/vi/features/<slug>), keyed by slug,
 * the same shape as data/features.ts. Written for Vietnamese readers.
 */

/** The last question of every Cloud and Enterprise feature. */
const WHERE = {
  q: 'Dùng tính năng này ở đâu?',
  a: 'Trong OpenLIT Cloud và Enterprise. Tham gia danh sách chờ để biết khi nào Cloud ra mắt.',
}

export const FEATURE_WORDS: Record<string, FeatureCopy> = {
  gateway: {
    name: 'Gateway',
    title: 'AI gateway: định tuyến LLM, cache và ngân sách',
    summary:
      'AI gateway cho định tuyến LLM, dự phòng, cache, ngân sách và guardrail. Một endpoint tương thích OpenAI và Anthropic, giảm tới 50% chi tiêu AI.',
    line: 'Một AI gateway cho model, công cụ và agent. Định tuyến, cache và đặt trần để giảm tới 50% chi tiêu AI.',
    hero: { line: 'Model. Công cụ. Agent.', pixel: 'Một AI gateway' },
    sub: 'Đưa lượt gọi model và công cụ MCP của agent qua một gateway. Định tuyến, cache, ngân sách và dự phòng giảm tới 50% chi tiêu AI.',
    play: 'Gửi yêu cầu và cho nhà cung cấp sập để xem Gateway chuyển dự phòng và dùng cache.',
    routing: {
      title: 'Định tuyến LLM theo quy tắc của bạn',
      app: 'Ứng dụng của bạn',
      modes: [
        {
          tab: 'Theo độ khó',
          title: 'Lượt gọi đơn giản dùng model rẻ hơn',
          body: 'Xếp model từ rẻ nhất. Câu hỏi ngắn bắt đầu ở model rẻ nhất; prompt dài, code và suy luận bắt đầu ở bậc cao hơn. Câu trả lời không stream mà trống hoặc bị cắt sẽ được chuyển lên một bậc.',
          plans: 'Pro, Max và Enterprise',
          call: 'Đơn hàng của tôi đâu rồi?',
          targets: ['Lượt gọi đơn giản', 'Lượt gọi dài hơn', 'Code và suy luận'],
        },
        {
          tab: 'Theo tỷ trọng',
          title: 'Chia lưu lượng giữa các model',
          body: 'Gửi 80% lượt gọi tới một model và 20% tới model khác, rồi so sánh chi phí. Gắn ID phiên cho cuộc trò chuyện để nó luôn dùng một model.',
          call: 'Tóm tắt ticket này',
          targets: ['80% lượt gọi', '20% lượt gọi', 'Dự phòng'],
        },
        {
          tab: 'Khi có lỗi',
          title: 'Nhà cung cấp kế tiếp trả lời',
          body: 'Khi một nhà cung cấp quá thời gian, giới hạn tần suất hoặc trả về lỗi máy chủ, lượt gọi chuyển xuống mục tiếp theo. Bản ghi cho biết ai đã trả lời.',
          call: 'Dịch email này',
          targets: ['Bị giới hạn', 'Trả lời', 'Kế tiếp'],
        },
        {
          tab: 'Khi hết ngân sách',
          title: 'Vượt trần, lượt gọi rẻ hơn',
          body: 'Đặt trần chi tiêu theo key, người dùng, tag hoặc dự án. Vượt trần, lượt gọi chuyển sang model rẻ hơn hoặc dừng kèm lỗi rõ ràng.',
          call: 'Soạn thư trả lời',
          targets: ['Hết ngân sách', 'Tiếp quản'],
        },
      ],
    },
    shot: {
      title: 'Lượt gọi nào cũng có giá',
      alt: 'Trang phân tích Gateway của OpenLIT với số yêu cầu, chi phí, khoản tiết kiệm nhờ cache và lỗi theo thời gian',
    },
    ways: [
      {
        title: 'Đổi một URL',
        body: 'Trỏ bất kỳ client nào tương thích OpenAI hoặc Anthropic tới OpenLIT bằng key của dự án. Key của nhà cung cấp được niêm phong trong OpenLIT.',
      },
      {
        title: 'Đặt quy tắc',
        body: 'Xếp thứ tự nhà cung cấp cho từng model, đặt trần chi tiêu theo key hoặc dự án, và bật cache chính xác hoặc cache ngữ nghĩa.',
      },
      {
        title: 'Nhìn hóa đơn giảm',
        body: 'Mỗi yêu cầu đều ghi token, chi phí và nhà cung cấp đã trả lời. Lượt gọi trúng cache cho thấy đã tiết kiệm bao nhiêu.',
      },
    ],
    stats: [
      { value: '50%', tag: 'Tới', label: 'chi tiêu AI giảm nhờ cache và định tuyến', meter: 50 },
      { value: '1', tag: 'URL', label: 'dòng cần đổi trong ứng dụng' },
      {
        value: '100%',
        tag: 'Có giá',
        label: 'lượt gọi được tính giá ngay khi diễn ra',
        meter: 100,
      },
    ],
    capabilities: [
      {
        title: 'Dự phòng',
        body: 'Khi một nhà cung cấp quá thời gian hoặc giới hạn tần suất, nhà cung cấp kế tiếp trả lời, và lượt gọi ghi rõ ai đã trả lời.',
      },
      {
        title: 'Ngân sách',
        body: 'Đặt trần chi tiêu và số yêu cầu theo key, dự án và kỳ. Vượt trần, lượt gọi dừng kèm lỗi rõ ràng hoặc chuyển sang model rẻ hơn.',
      },
      {
        title: 'Cache',
        body: 'Cache chính xác và cache ngữ nghĩa trả lời câu hỏi lặp lại mà không phải trả tiền hai lần.',
      },
      {
        title: 'Guardrail',
        body: 'Kiểm tra prompt và câu trả lời khi đi qua, chặn những gì không đạt.',
      },
      {
        title: 'Theo dõi sử dụng',
        body: 'Xem token, chi phí, độ trễ và nhà cung cấp của từng yêu cầu, theo key, người dùng và tag.',
      },
      {
        title: 'Nén prompt',
        body: 'Rút ngắn kết quả công cụ, file và log dài trước khi model đọc. Model có thể xin lại bản gốc.',
      },
      {
        title: 'MCP gateway',
        body: 'Cho agent dùng mọi công cụ MCP của bạn tại một endpoint, với cùng key, ngân sách và guardrail.',
      },
      {
        title: 'Key được niêm phong',
        body: 'Key của nhà cung cấp được mã hóa trong OpenLIT. Mỗi ứng dụng có một key dự án mà bạn có thể thu hồi.',
      },
    ],
    code: {
      title: 'Hai dòng là chuyển xong',
      file: 'app.py',
      body: 'from openai import OpenAI\n\nclient = OpenAI(\n    # Chỉ đổi ở đây: địa chỉ OpenLIT và key của dự án\n    base_url="https://<your-openlit>/api/v1/gateway/openai/v1",\n    api_key=os.environ["OPENLIT_API_KEY"],\n)\n\nclient.chat.completions.create(\n    model="openlit/support",  # một route: dự phòng, cache và ngân sách\n    messages=[{"role": "user", "content": "Đơn hàng của tôi đâu rồi?"}],\n)',
      note: 'Client Anthropic và Gemini cũng dùng y như vậy, ở /anthropic và /gemini. Giữ nguyên ID model, hoặc gọi tên một route.',
    },
    library: {
      title: 'Những gì chạy qua Gateway',
      groups: [
        {
          name: 'Nhà cung cấp',
          items: [
            'OpenAI',
            'Anthropic',
            'Google Gemini',
            'Google Vertex AI',
            'Amazon Bedrock',
            'Azure OpenAI',
            'API tương thích OpenAI',
            'Key của bạn',
          ],
        },
        {
          name: 'API',
          items: [
            'Chat completions',
            'Responses',
            'Messages',
            'Embeddings',
            'Hình ảnh',
            'Âm thanh',
            'Realtime',
            'Batches',
            'Moderations',
          ],
        },
        {
          name: 'Tiết kiệm',
          items: [
            'Cache chính xác',
            'Cache ngữ nghĩa',
            'Prompt cache của Anthropic',
            'Prompt cache key của OpenAI',
            'Cache point của Bedrock',
          ],
        },
        {
          name: 'Kiểm soát',
          items: [
            'Ngân sách',
            'Giới hạn tần suất',
            'Dự phòng',
            'Route',
            'Theo key',
            'Theo người dùng',
            'Theo tag',
          ],
        },
      ],
    },
    faqs: [
      {
        q: 'AI gateway là gì?',
        a: 'Là một endpoint nằm giữa ứng dụng và các nhà cung cấp AI. Mọi lượt gọi đều đi qua đó, nên cache, ngân sách, dự phòng và theo dõi chi phí có tác dụng ở mọi nơi mà không phải sửa từng ứng dụng. Một số đội gọi nó là LLM gateway hoặc LLM proxy.',
      },
      {
        q: 'Định tuyến LLM là gì?',
        a: 'Là chọn model hoặc nhà cung cấp trả lời từng lượt gọi. OpenLIT định tuyến theo độ khó, theo tỷ trọng, khi nhà cung cấp lỗi và khi hết ngân sách.',
      },
      {
        q: 'Tôi dùng được những model và nhà cung cấp nào?',
        a: 'OpenAI, Anthropic, Google Gemini, Vertex AI, Amazon Bedrock, Azure OpenAI và mọi nhà cung cấp có API tương thích OpenAI.',
      },
      {
        q: 'Gói nào có định tuyến tự động?',
        a: 'Định tuyến theo độ khó và cache ngữ nghĩa có trong Pro, Max và Enterprise. Route theo tỷ trọng, dự phòng, ngân sách và cache chính xác có trong mọi gói.',
      },
      {
        q: 'Gateway có làm lượt gọi chậm đi không?',
        a: 'Gần như không. Câu trả lời được stream thẳng qua, còn khi trúng cache thì không cần gọi nhà cung cấp, nên nhiều lượt gọi còn nhanh hơn.',
      },
      {
        q: 'Tôi có tự host được không?',
        a: 'Có. Chạy OpenLIT trên cloud của bạn, hoặc dùng OpenLIT Cloud khi ra mắt.',
      },
      {
        q: 'Tôi có phải sửa code không?',
        a: 'Chỉ đổi base URL. Trỏ client tương thích OpenAI hoặc Anthropic tới Gateway và dùng key của dự án.',
      },
      {
        q: 'Key của nhà cung cấp được giữ ở đâu?',
        a: 'Trong OpenLIT, được mã hóa khi lưu. Ứng dụng của bạn chỉ giữ key dự án OpenLIT, không bao giờ giữ key của nhà cung cấp.',
      },
      {
        q: 'Mọi lượt gọi đều được ghi lại chứ?',
        a: 'Có. Mỗi yêu cầu được ghi kèm token, chi phí, độ trễ và nhà cung cấp đã trả lời.',
      },
      {
        q: 'Hết ngân sách thì sao?',
        a: 'Bạn chọn: lượt gọi vượt mức chuyển sang model rẻ hơn, hoặc dừng kèm lỗi nêu rõ ngân sách nào, để ứng dụng của bạn xử lý.',
      },
    ],
  },
  'ai-assistant': {
    name: 'Trợ lý AI',
    title: 'Trợ lý AI vận hành toàn bộ hệ thống AI của bạn',
    summary:
      'Hỏi bất cứ điều gì về ứng dụng AI rồi để trợ lý làm: gỡ lỗi trace, dựng dashboard, viết đánh giá, chạy thử nghiệm, đặt cảnh báo, khi bạn đã duyệt.',
    line: 'Trả lời mọi câu hỏi về ứng dụng AI của bạn và làm việc khắp OpenLIT khi bạn duyệt.',
    hero: { line: 'AI vận hành hệ thống AI của bạn.', pixel: 'Cứ hỏi' },
    sub: 'Khung chat cạnh mọi trang, trả lời từ trace, chi phí và dashboard của bạn, rồi làm việc khắp OpenLIT: dashboard, đánh giá, bộ dữ liệu, thử nghiệm, cảnh báo và ngân sách. Trước mỗi thay đổi, trợ lý đều hỏi bạn.',
    play: 'Chọn một câu hỏi cho trợ lý, rồi duyệt thay đổi nó đề xuất.',
    shot: {
      title: 'Câu trả lời từ dữ liệu của bạn',
      alt: 'Trợ lý AI của OpenLIT trả lời agent nào chi nhiều nhất tuần này, kèm bảng chi tiêu theo agent',
    },
    ways: [
      {
        title: 'Hỏi gì cũng được',
        body: 'Sao chi tiêu tăng vọt hôm thứ Ba? Agent nào lỗi nhiều nhất? Hỏi từ bất kỳ trang nào, hoặc từ Slack và Microsoft Teams.',
      },
      {
        title: 'Trợ lý tìm câu trả lời',
        body: 'Trợ lý truy vấn trace, log, metric và dashboard bằng quyền của bạn, cho biết từng con số lấy từ đâu và vẽ luôn biểu đồ.',
      },
      {
        title: 'Trợ lý làm việc',
        body: 'Dựng dashboard, viết tiêu chí chấm, chạy thử nghiệm hoặc đặt cảnh báo, sau khi bạn duyệt thay đổi.',
      },
    ],
    stats: [
      { value: '1', tag: 'Cú nhấp', label: 'để duyệt thay đổi trợ lý đề xuất' },
      { value: 'Của bạn', tag: 'Model', label: 'chạy trên nhà cung cấp AI của chính bạn' },
      {
        value: '100%',
        tag: 'Có trace',
        label: 'lượt chạy của chính trợ lý được ghi lại, kèm chi phí',
        meter: 100,
      },
    ],
    capabilities: [
      {
        title: 'Trả lời từ dữ liệu',
        body: 'Chi phí, chất lượng, lỗi và cấu hình, trả lời từ dữ liệu của chính bạn, không bao giờ đoán.',
      },
      {
        title: 'Làm việc khắp OpenLIT',
        body: 'Dashboard, đánh giá, bộ dữ liệu, thử nghiệm, prompt, cảnh báo, cùng route và ngân sách của Gateway.',
      },
      {
        title: 'Điều tra',
        body: 'Đối chiếu các nguyên nhân có khả năng với trace của bạn và viết báo cáo kèm bằng chứng.',
      },
      {
        title: 'Duyệt trước, làm sau',
        body: 'Mọi thay đổi đều cho bạn xem trước khi chạy. Chế độ Hỏi và Lập kế hoạch không thay đổi gì.',
      },
    ],
    library: {
      title: 'Trợ lý làm được gì cho bạn',
      groups: [
        {
          name: 'Trả lời',
          items: [
            'Chi tiêu theo agent hoặc model',
            'Vì sao chi phí tăng vọt',
            'Lỗi và trace chậm',
            'Agent nào sinh lời',
            'Dashboard đang nói gì',
            'Dự án được cấu hình ra sao',
          ],
        },
        {
          name: 'Xây dựng',
          items: [
            'Dashboard và bảng',
            'Điểm đánh giá',
            'Bộ dữ liệu từ trace',
            'Thử nghiệm',
            'Biểu đồ ngay trong chat',
          ],
        },
        {
          name: 'Kiểm soát',
          items: [
            'Quy tắc cảnh báo',
            'Ngân sách Gateway',
            'Route Gateway',
            'Phiên bản prompt và skill',
            'Quy tắc cho agent',
            'MCP server',
          ],
        },
        {
          name: 'Tiết kiệm',
          items: ['Gợi ý tiết kiệm', 'Ước tính khi đổi model', 'Rà soát chi phí', 'Rà soát chủ đề'],
        },
        {
          name: 'Chế độ',
          items: [
            'Hỏi: chỉ đọc',
            'Lập kế hoạch: đề xuất thay đổi',
            'Agent: thay đổi khi được duyệt',
            'Điều tra: viết báo cáo',
          ],
        },
        {
          name: 'Dùng ở đâu',
          items: ['Cạnh mọi trang', 'Slack', 'Microsoft Teams', 'Báo cáo định kỳ', 'Theo dõi'],
        },
      ],
    },
    faqs: [
      {
        q: 'Trợ lý AI làm được gì?',
        a: 'Trả lời mọi câu hỏi về ứng dụng AI từ dữ liệu của chính bạn, và làm việc khắp OpenLIT: dựng dashboard, viết tiêu chí chấm, tạo bộ dữ liệu, chạy thử nghiệm, đặt cảnh báo và ngân sách, quản lý prompt.',
      },
      {
        q: 'Làm sao biết vì sao chi tiêu AI tăng vọt?',
        a: 'Cứ hỏi trợ lý như nói chuyện bình thường. Trợ lý truy vấn trace và chi phí, tách chi tiêu theo model và agent, rồi vẽ biểu đồ ngay trong khung chat.',
      },
      {
        q: 'Trợ lý có tự ý thay đổi gì không?',
        a: 'Không. Ở chế độ Agent, mọi thay đổi đều chờ bạn duyệt; chế độ Hỏi và Lập kế hoạch không thay đổi gì. Chế độ Tự động, nếu bạn chọn, vẫn hỏi trước khi xóa hoặc đụng tới key, quyền truy cập và cài đặt.',
      },
      {
        q: 'Trợ lý có gửi báo cáo định kỳ được không?',
        a: 'Có. Đặt lịch cho một prompt theo giờ, ngày hoặc tuần, hoặc đặt theo dõi để chỉ báo khi một điều kiện xảy ra. Lịch chỉ đọc, không bao giờ thay đổi gì.',
      },
      {
        q: 'Trợ lý dùng model nào?',
        a: 'Kết nối tới nhà cung cấp AI của chính bạn, nên mức dùng tính vào tài khoản của bạn và theo điều khoản dữ liệu của bạn.',
      },
      {
        q: 'Trợ lý có thấy dữ liệu tôi không được xem không?',
        a: 'Không. Trợ lý dùng đúng quyền của bạn, qua cùng API mà ứng dụng dùng.',
      },
      WHERE,
    ],
  },
  explore: {
    name: 'Khám phá',
    title: 'Cách nhanh nhất để gỡ lỗi mọi lượt chạy agent',
    summary:
      'Cách nhanh nhất để biết một lượt chạy tốn bao nhiêu và vì sao: phiên, trace, log và metric liên kết nhau, kèm token và chi phí của từng lượt gọi.',
    line: 'Tìm ra bước tốn kém trong bất kỳ lượt chạy nào chỉ trong vài giây.',
    hero: { line: 'Mọi lượt chạy. Từng cent.', pixel: 'Tìm ra ngay' },
    sub: 'Phiên, trace, log và metric liên kết với nhau, kèm token và chi phí của từng bước. Từ cú tăng vọt đến nguyên nhân chỉ mất vài giây.',
    play: 'Đi qua từng phòng của một lượt chạy agent và tìm xem tiền đã đi đâu.',
    shot: {
      title: 'Bước nào cũng có giá',
      alt: 'Trang Khám phá của OpenLIT liệt kê trace với model, dịch vụ, đầu vào, đầu ra và biểu đồ lưu lượng',
    },
    ways: [
      {
        title: 'Đọc ngay tại chỗ',
        body: 'OpenLIT truy vấn các kho bạn đang chạy, nên không có gì bị sao chép hay di chuyển.',
      },
      {
        title: 'Lần theo lượt chạy',
        body: 'Đi từ một cuộc trò chuyện tới từng lượt gọi model, lượt gọi công cụ và lần truy xuất, bước nào cũng có token và chi phí.',
      },
      {
        title: 'Lưu chế độ xem',
        body: 'Giữ lại bộ lọc, cột và khoảng thời gian bạn cần, rồi chia sẻ với cả nhóm.',
      },
    ],
    stats: [
      { value: '5', tag: 'Liên kết', label: 'tín hiệu: phiên, trace, span, log và metric' },
      { value: '0', tag: 'Bản sao', label: 'dữ liệu của bạn được tạo ra để đọc' },
      { value: '1', tag: 'Cú nhấp', label: 'từ một bước chậm tới log của nó' },
    ],
    capabilities: [
      {
        title: 'Phiên',
        body: 'Theo dõi một cuộc trò chuyện hoặc lượt chạy của agent qua mọi trace nó tạo ra.',
      },
      {
        title: 'Trace',
        body: 'Biểu đồ thác nước gồm các bước agent, model, công cụ và truy xuất, bước nào cũng có chi phí.',
      },
      {
        title: 'Log và metric',
        body: 'Nhảy từ một bước tới log của nó và các metric xung quanh.',
      },
      {
        title: 'Chế độ xem đã lưu',
        body: 'Bộ lọc, cột và khoảng thời gian, được giữ lại và chia sẻ với cả nhóm.',
      },
    ],
    library: {
      title: 'Mọi thứ liên kết, bước nào cũng có giá',
      groups: [
        { name: 'Tín hiệu', items: ['Phiên', 'Trace', 'Span', 'Log', 'Metric'] },
        {
          name: 'Mỗi bước cho thấy',
          items: [
            'Đầu vào và đầu ra',
            'Chỉ dẫn hệ thống',
            'Lượt gọi công cụ và kết quả',
            'Token vào và ra',
            'Chi phí',
            'Độ trễ',
            'Thời gian tới token đầu tiên',
            'Kết quả đánh giá',
            'Log của bước đó',
          ],
        },
        { name: 'Xem lượt chạy dạng', items: ['Dòng thời gian', 'Sơ đồ', 'Hội thoại'] },
        {
          name: 'Lọc theo',
          items: [
            'Model',
            'Nhà cung cấp',
            'Dịch vụ',
            'Môi trường',
            'Người dùng',
            'Công cụ',
            'Phiên bản prompt',
            'Lý do kết thúc',
            'Loại lỗi',
          ],
        },
        {
          name: 'Bộ lọc nhanh',
          items: ['Lỗi', 'Lượt gọi LLM', 'Lượt gọi công cụ', 'Agent', 'Chậm hơn 5 giây', 'Trên 1¢'],
        },
        {
          name: 'Phiên cho thấy',
          items: ['Số lượt', 'Thời lượng', 'Lỗi', 'Token', 'Chi phí', 'Người dùng', 'Model'],
        },
      ],
    },
    faqs: [
      {
        q: 'Làm sao gỡ lỗi một lượt chạy của AI agent?',
        a: 'Mở lượt chạy trong Khám phá. Mọi lượt gọi model, lượt gọi công cụ và lần truy xuất nằm trong một biểu đồ thác nước, kèm đầu vào, đầu ra, token và chi phí, và chỉ một cú nhấp là mở được log.',
      },
      {
        q: 'Làm sao tìm lượt gọi LLM tốn kém nhất?',
        a: 'Dùng bộ lọc nhanh Trên 1¢, hoặc sắp xếp trace và phiên theo chi phí. Mỗi dòng cho thấy model, token và chi phí.',
      },
      {
        q: 'Có bắt buộc dùng SDK của OpenLIT không?',
        a: 'Không. Trace chuẩn từ bất kỳ SDK nào cũng dùng được. SDK của OpenLIT bổ sung các bước và chi phí riêng cho AI.',
      },
      {
        q: 'OpenLIT có sao chép dữ liệu của tôi không?',
        a: 'Không. OpenLIT đọc ClickHouse, Tempo, Prometheus và Loki ngay tại chỗ.',
      },
      {
        q: 'Tôi có xem được prompt và đầu ra không?',
        a: 'Có, nếu bạn có quyền đọc chúng trong dự án đó.',
      },
      {
        q: 'Tôi có chia sẻ chế độ xem được không?',
        a: 'Có. Chế độ xem đã lưu giữ bộ lọc, cột và khoảng thời gian cho cả dự án.',
      },
    ],
  },
  dashboards: {
    name: 'Dashboard',
    title: 'Dashboard chi phí AI rõ ràng nhất cho mọi đội ngũ',
    summary:
      'Cái nhìn rõ nhất về chi phí, token, độ trễ và chất lượng AI, lọc theo agent hoặc model, cho một dự án hoặc cả tổ chức, sẵn sàng trong vài phút.',
    line: 'Cái nhìn rõ nhất về chi phí và chất lượng AI, sẵn sàng trong vài phút.',
    hero: { line: 'Từng đồng cho AI, một màn hình.', pixel: 'Vài phút' },
    sub: 'Chi phí, token, độ trễ và chất lượng, lọc theo agent hoặc model, cho một dự án hoặc cả tổ chức. Dashboard dựng sẵn, thiết lập trong vài phút.',
    play: 'Chọn một agent và xem cả khu hội chợ biểu đồ dựng lại theo.',
    shot: {
      title: 'Chi tiêu theo agent, trực tiếp',
      alt: 'Dashboard OpenLIT tổng quan điều hành của Shop AI với lượt chạy agent, chi tiêu AI và chi tiêu theo agent, model',
    },
    ways: [
      {
        title: 'Bắt đầu từ mẫu có sẵn',
        body: 'Chi phí, token, độ trễ và lỗi có ngay từ ngày đầu, theo model, nhà cung cấp và ứng dụng.',
      },
      {
        title: 'Lọc theo bất cứ gì',
        body: 'Một bộ lọc cho cả dashboard: agent, model, môi trường hoặc khách hàng.',
      },
      {
        title: 'Chia sẻ toàn tổ chức',
        body: 'Đặt một dashboard vào mọi dự án, mỗi nơi hiện số liệu của chính dự án đó.',
      },
    ],
    stats: [
      { value: '1', tag: 'Dashboard', label: 'cho mọi dự án trong tổ chức' },
      { value: 'JSON', tag: 'Xuất', label: 'dashboard quản lý phiên bản và di chuyển được' },
      { value: 'API', tag: 'Agent', label: 'bảng mà agent của bạn cũng đọc được' },
    ],
    capabilities: [
      {
        title: 'Bảng',
        body: 'Chuỗi thời gian, con số, bảng và biểu đồ cột trên trace, metric và log.',
      },
      {
        title: 'Biến',
        body: 'Lọc cả dashboard theo model, agent, môi trường hoặc người dùng.',
      },
      {
        title: 'Thư mục',
        body: 'Dashboard xếp theo nhóm, cho từng dự án hoặc cả tổ chức.',
      },
      { title: 'Nhập', body: 'Đưa dashboard vào từ Perses hoặc JSON kiểu Grafana.' },
    ],
    code: {
      title: 'Mang dashboard Grafana của bạn sang',
      file: 'terminal',
      body: '# Xem trước phần nào chuyển được, rồi bỏ dry_run để nhập\ncurl -X POST https://<your-openlit>/api/v1/orgs/$ORG/projects/$PROJECT/dashboards/import \\\n  -H "Authorization: Bearer $OPENLIT_API_KEY" \\\n  -d "{\\"source\\": $(cat llm-cost.json), \\"dry_run\\": true}"\n\n# Xuất dashboard bất kỳ ra Perses JSON\ncurl https://<your-openlit>/api/v1/orgs/$ORG/projects/$PROJECT/dashboards/$ID/export \\\n  -H "Authorization: Bearer $OPENLIT_API_KEY" -o llm-cost.perses.json',
      note: 'Dashboard Grafana (bản classic và schema v2) và Perses được nhập kèm báo cáo về những gì không chuyển được. Bản xuất là Perses JSON thuần, lưu được trong Git.',
    },
    library: {
      title: 'Bảng, truy vấn và dashboard',
      groups: [
        {
          name: 'Bảng',
          items: [
            'Chuỗi thời gian',
            'Biểu đồ cột',
            'Con số',
            'Đồng hồ đo',
            'Bảng dữ liệu',
            'Biểu đồ tròn',
            'Bản đồ nhiệt',
            'Histogram',
            'Dòng trạng thái',
            'Biểu đồ phân tán',
            'Thác nước trace',
            'Flame graph',
            'Sơ đồ nút',
            'Log',
            'Văn bản',
          ],
        },
        { name: 'Truy vấn', items: ['Truy vấn OpenLIT', 'SQL', 'PromQL', 'LogQL', 'TraceQL'] },
        { name: 'Dựng sẵn', items: ['Tổng quan AI', 'Chi phí LLM', 'Hiệu năng ứng dụng'] },
        {
          name: 'Chia sẻ và lưu giữ',
          items: [
            'Dashboard tổ chức trong mọi dự án',
            'Thư mục',
            'Lịch sử phiên bản',
            'Khôi phục phiên bản',
            'Nhập từ Grafana và Perses',
            'Xuất Perses JSON',
          ],
        },
      ],
    },
    faqs: [
      {
        q: 'Theo dõi được những chỉ số AI nào trên dashboard?',
        a: 'Chi phí, token, độ trễ, lỗi và chất lượng, theo model, nhà cung cấp, agent hoặc ứng dụng. Các bảng đọc trace, metric và log, dùng SQL, PromQL, LogQL hoặc TraceQL khi bạn cần.',
      },
      {
        q: 'Làm sao dựng dashboard chi phí LLM?',
        a: 'Bắt đầu từ dashboard Chi phí LLM có sẵn, rồi lọc theo model, agent hoặc môi trường và thêm bảng. Dùng được ngay từ ngày đầu, không phải viết truy vấn.',
      },
      {
        q: 'Dashboard được lưu ở định dạng nào?',
        a: 'Perses JSON với phần mở rộng của OpenLIT, cùng định dạng với bản xuất.',
      },
      {
        q: 'Một dashboard dùng cho mọi dự án được không?',
        a: 'Được. Dashboard tổ chức xuất hiện trong mọi dự án, trên dữ liệu của chính dự án đó.',
      },
      {
        q: 'Tôi có nhập được dashboard đang có không?',
        a: 'Có, từ Perses và JSON tương thích.',
      },
      {
        q: 'Agent có đọc được dashboard không?',
        a: 'Có. Dashboard và bảng đều dùng được qua API và MCP.',
      },
    ],
  },
  topics: {
    name: 'Chủ đề',
    title: 'Chủ đề: người dùng hỏi AI gì và tốn bao nhiêu',
    summary:
      'Cách nhanh nhất để biết người dùng hỏi AI điều gì: yêu cầu tự gom thành chủ đề, mỗi chủ đề kèm tỷ trọng, chi phí, lỗi và chất lượng.',
    line: 'Người dùng hỏi AI điều gì và mỗi loại câu hỏi tốn bao nhiêu, không cần thiết lập.',
    hero: { line: 'Biết người dùng hỏi gì.', pixel: 'Và chi phí' },
    sub: 'Yêu cầu tự gom thành chủ đề, mỗi chủ đề kèm tỷ trọng lưu lượng, chi phí, lỗi và chất lượng. Không gắn thẻ, không thiết lập.',
    play: 'Xem câu hỏi xếp chồng theo chủ đề, rồi chơi Chém Chủ Đề.',
    shot: {
      title: 'Chi phí theo chủ đề',
      alt: 'Bảng Chủ đề của OpenLIT với tỷ trọng lưu lượng, lỗi và chi phí của từng chủ đề',
    },
    ways: [
      {
        title: 'Không phải viết nhãn',
        body: 'Chủ đề được tìm ra từ yêu cầu thật và đặt tên bằng lời dễ hiểu.',
      },
      {
        title: 'Biết giá từng chủ đề',
        body: 'Xem loại yêu cầu nào tốn nhất để phục vụ, và con số đó đổi thế nào theo từng tuần.',
      },
      {
        title: 'Tìm điểm nóng',
        body: 'Chủ đề có tỷ lệ lỗi hoặc điểm thấp cao hơn trung bình được đẩy lên đầu.',
      },
    ],
    stats: [
      { value: '0', tag: 'Nhãn', label: 'bảng phân loại phải viết trước' },
      { value: '4', tag: 'Mỗi chủ đề', label: 'con số: lưu lượng, chi phí, lỗi, chất lượng' },
      { value: 'Tổ chức', tag: 'Tổng hợp', label: 'so sánh chủ đề trên mọi dự án' },
    ],
    capabilities: [
      { title: 'Gom nhóm', body: 'Yêu cầu được gom theo nội dung hỏi, đặt tên dễ hiểu.' },
      { title: 'Chi phí mỗi chủ đề', body: 'Loại yêu cầu nào tốn nhất để phục vụ.' },
      { title: 'Điểm nóng', body: 'Chủ đề có lỗi hoặc điểm thấp nhiều hơn trung bình.' },
      { title: 'Toàn tổ chức', body: 'Chủ đề của mọi dự án, đặt cạnh nhau.' },
    ],
    library: {
      title: 'Mỗi chủ đề cho bạn biết gì',
      groups: [
        {
          name: 'Mỗi chủ đề',
          items: [
            'Tỷ trọng yêu cầu',
            'Xu hướng',
            'Số yêu cầu',
            'Chi phí ước tính',
            'Chi phí mỗi yêu cầu',
            'Tỷ lệ lỗi',
            'Thời gian thường thấy',
            '5% chậm nhất',
            'Tỷ lệ đạt đánh giá so với trung bình',
          ],
        },
        {
          name: 'Kết quả',
          items: ['Đã giải quyết', 'Giải quyết một phần', 'Chưa giải quyết', 'Chuyển cho người'],
        },
        { name: 'Đáng chú ý', items: ['Mới', 'Đang tăng', 'Lỗi nhiều hơn', 'Yêu cầu bất thường'] },
        {
          name: 'Vì sao lỗi',
          items: [
            'Các loại lỗi',
            'Lý do lỗi bằng lời dễ hiểu',
            'Phiên bản prompt',
            'Từ khóa',
            'Yêu cầu ví dụ',
          ],
        },
        { name: 'Bạn quyết định', items: ['Đổi tên', 'Gộp', 'Ẩn', '7, 30 hoặc 90 ngày'] },
        {
          name: 'Dùng tiếp cho',
          items: ['Bộ dữ liệu theo chủ đề', 'Phát hiện trong Cải thiện', 'Cảnh báo'],
        },
      ],
    },
    faqs: [
      {
        q: 'Làm sao biết người dùng hỏi AI của tôi điều gì?',
        a: 'Bật Chủ đề. Tính năng này lấy mẫu yêu cầu production mỗi giờ và gom thành các chủ đề có tên, mỗi chủ đề kèm tỷ trọng lưu lượng, chi phí, lỗi và chất lượng.',
      },
      {
        q: 'Vì sao một loại yêu cầu lỗi nhiều hơn loại khác?',
        a: 'Mở phần lỗi của chủ đề. Lỗi được xếp theo loại, và một model có thể giải thích lý do bằng lời dễ hiểu từ chính các yêu cầu bị lỗi.',
      },
      {
        q: 'Tôi có phải tự định nghĩa chủ đề không?',
        a: 'Không. Chủ đề được tự động tìm ra từ yêu cầu production.',
      },
      {
        q: 'Mỗi chủ đề cho thấy gì?',
        a: 'Tỷ trọng lưu lượng, xu hướng, chi phí ước tính, lỗi và chất lượng so với trung bình.',
      },
      {
        q: 'Tôi có xem được chủ đề của nhiều dự án không?',
        a: 'Có. Người có quyền cấp tổ chức xem được chủ đề của mọi dự án cùng lúc.',
      },
      WHERE,
    ],
  },
  improvements: {
    name: 'Cải thiện',
    title: 'Giảm nhanh chi tiêu AI, sửa đúng chỗ tốn nhất',
    summary:
      'Cách nhanh nhất để giảm chi tiêu AI: OpenLIT tìm lãng phí trong trace, xếp hạng cách sửa theo số tiền tiết kiệm mỗi tháng, thử trước rồi đo lại.',
    line: 'Khoản tiết kiệm lớn nhất trước, xếp theo số tiền mỗi cách sửa giảm được mỗi tháng.',
    hero: { line: 'Tìm ra lãng phí.', pixel: 'Cắt ngay' },
    sub: 'Mỗi phát hiện nêu rõ cần đổi gì, trace nào cho thấy điều đó và tiết kiệm bao nhiêu mỗi tháng. OpenLIT thử trước, rồi đo lại khoản tiết kiệm.',
    play: 'Xem rái cá vá các chỗ rò chi tiêu, chỗ tốn nhất trước, rồi chơi Đội vá rò rỉ.',
    shot: {
      title: 'Khoản tiết kiệm, có xếp hạng',
      alt: 'Các phát hiện trong mục Cải thiện của OpenLIT như prompt cache và đổi model, kèm mức tiết kiệm hằng tháng và độ tin cậy',
    },
    ways: [
      {
        title: 'Tìm lãng phí',
        body: 'Thiếu cache, model quá lớn, prompt dài và thử lại nhiều lần, tìm ngay trong traffic của bạn.',
      },
      {
        title: 'Thử thay đổi',
        body: 'Mỗi cách sửa được đối chiếu với trace và điểm đánh giá của bạn trước khi gợi ý.',
      },
      {
        title: 'Đo khoản đã tiết kiệm',
        body: 'Áp dụng thay đổi Gateway bằng một cú nhấp, OpenLIT đo mức tiết kiệm khi đã chạy thật.',
      },
    ],
    stats: [
      { value: '$/tháng', tag: 'Có giá', label: 'mức tiết kiệm của từng phát hiện, kèm khoảng' },
      { value: '1', tag: 'Cú nhấp', label: 'để áp dụng thay đổi Gateway' },
      { value: 'PR', tag: 'Code', label: 'thay đổi code gửi dạng pull request hoặc prompt' },
    ],
    capabilities: [
      {
        title: 'Phát hiện',
        body: 'Đổi model, cache, rút gọn prompt và thử lại, từ traffic thật.',
      },
      { title: 'Bằng chứng', body: 'Mỗi phát hiện dẫn tới đúng những trace đã cho thấy nó.' },
      {
        title: 'Áp dụng',
        body: 'Thay đổi Gateway bằng một cú nhấp; thay đổi code dạng prompt hoặc pull request.',
      },
      { title: 'Xác minh', body: 'OpenLIT đo xem mỗi thay đổi thực sự tiết kiệm được bao nhiêu.' },
    ],
    library: {
      title: 'Tìm ra những gì',
      groups: [
        {
          name: 'Chi tiêu',
          items: [
            'Đổi model',
            'Prompt cache',
            'Cache Gateway',
            'Cache ngữ nghĩa',
            'Thử lại',
            'Chi phí LLM giám khảo',
            'Chi tiêu tăng vọt',
          ],
        },
        {
          name: 'Lỗi',
          items: [
            'Vòng lặp công cụ',
            'Công cụ lỗi',
            'Lượt gọi lỗi',
            'Lượt chạy lỗi',
            'Tỷ lệ lỗi',
            'Chủ đề hay lỗi',
            'Không lần nào thành công',
          ],
        },
        {
          name: 'Chất lượng và tốc độ',
          items: [
            'Điểm không đạt',
            'Chất lượng giảm',
            'Phiên bản prompt',
            'Phiên bản skill',
            'Lượt gọi chậm đi',
          ],
        },
        {
          name: 'Điểm mù',
          items: [
            'Agent chưa được đánh giá',
            'Agent chưa có mốc chuẩn',
            'Agent chưa có KPI đo',
            'Thiếu số liệu token',
          ],
        },
      ],
    },
    faqs: [
      {
        q: 'Làm sao giảm chi phí LLM?',
        a: 'Hãy bắt đầu từ Cải thiện. Tính năng này tìm chỗ đổi được model, thiếu cache, thử lại và vòng lặp ngay trong traffic của bạn, xếp hạng theo số tiền tiết kiệm mỗi tháng và thử từng cách trước khi bạn áp dụng.',
      },
      {
        q: 'Có tìm được vấn đề ngoài chi phí không?',
        a: 'Có. Vòng lặp công cụ, công cụ lỗi, chất lượng giảm sau một thay đổi, và phiên bản prompt hoặc skill cho kết quả kém hơn đều hiện thành phát hiện.',
      },
      {
        q: 'Khoản tiết kiệm được tính thế nào?',
        a: 'Từ trace của chính bạn. Mỗi phát hiện cho biết tiết kiệm bao nhiêu mỗi tháng, kèm khoảng và mức rủi ro.',
      },
      {
        q: 'Thay đổi có làm giảm chất lượng không?',
        a: 'Các phát hiện được thử trên trace của bạn bằng điểm đánh giá của bạn trước khi gợi ý.',
      },
      {
        q: 'Thay đổi code được thực hiện ra sao?',
        a: 'Dưới dạng prompt cho coding agent của bạn, hoặc pull request hay issue qua ứng dụng GitHub.',
      },
      WHERE,
    ],
  },
  alerts: {
    name: 'Cảnh báo',
    title: 'Cảnh báo chi phí AI nhanh nhất cho Slack và Teams',
    summary:
      'Cách nhanh nhất để biết chi phí AI tăng vọt: cảnh báo về chi tiêu, lỗi và chất lượng, mỗi vấn đề một tin, gửi tới Slack, Teams, PagerDuty hoặc email.',
    line: 'Biết chi tiêu tăng vọt trong vài giây, không phải đợi hóa đơn cuối tháng.',
    hero: { line: 'Biết ngay khi chi tiêu vọt.', pixel: 'Vài giây' },
    sub: 'Quy tắc về chi phí, lỗi và chất lượng. Mỗi vấn đề một tin nhắn, trong vài giây, gửi tới Slack, Teams, PagerDuty, email và nhiều kênh khác.',
    play: 'Xem chi tiêu vượt ngưỡng cảnh báo và một tin được gửi đi, rồi chơi Đập Cú Tăng Vọt.',
    shot: {
      title: 'Mỗi vấn đề một thông báo',
      alt: 'Danh sách cảnh báo của OpenLIT với các cảnh báo chi phí, lỗi và độ trễ đang bật theo mức độ',
    },
    ways: [
      {
        title: 'Chọn điều đáng theo dõi',
        body: 'Chi tiêu theo agent, model hoặc key; tỷ lệ lỗi theo nhà cung cấp; điểm chất lượng đang giảm.',
      },
      {
        title: 'Vạch ngưỡng',
        body: 'Một ngưỡng cố định, hoặc mức tăng vọt so với bình thường của giờ đó.',
      },
      {
        title: 'Gửi đúng chỗ',
        body: 'Được gom nhóm, lọc trùng, rồi chuyển tới kênh mà nhóm vẫn theo dõi.',
      },
    ],
    stats: [
      { value: '8+', tag: 'Kênh', label: 'từ Slack tới webhook' },
      { value: '1', tag: 'Tin nhắn', label: 'cho mỗi vấn đề, không phải năm mươi' },
      { value: '24/7', tag: 'Canh chừng', label: 'chi phí, chất lượng và ngân sách' },
    ],
    capabilities: [
      {
        title: 'Cảnh báo chi phí',
        body: 'Chi tiêu theo agent, model hoặc key vượt ngưỡng hay lệch xu hướng.',
      },
      { title: 'Cảnh báo chất lượng', body: 'Điểm đánh giá xuống dưới mức cần có.' },
      { title: 'Cảnh báo lỗi', body: 'Tỷ lệ lỗi theo nhà cung cấp, công cụ hoặc chủ đề.' },
      { title: 'Định tuyến', body: 'Gom nhóm, lọc trùng và gửi tới đúng kênh.' },
    ],
    library: {
      title: 'Theo dõi gì, nhận tin ở đâu',
      groups: [
        {
          name: 'Quy tắc về',
          items: [
            'Chi tiêu theo agent',
            'Chi tiêu theo model',
            'Chi tiêu theo key',
            'Chạm ngân sách',
            'Tỷ lệ lỗi',
            'Độ trễ',
            'Điểm chất lượng',
          ],
        },
        {
          name: 'Gửi tới',
          items: ['Slack', 'Microsoft Teams', 'PagerDuty', 'Email', 'Webhook'],
        },
        {
          name: 'Bớt nhiễu',
          items: ['Mỗi vấn đề một tin', 'Gom tin lặp lại', 'Báo khi đã ổn'],
        },
      ],
    },
    faqs: [
      {
        q: 'Làm sao nhận cảnh báo khi chi phí AI tăng vọt?',
        a: 'Đặt quy tắc về chi tiêu theo agent, model hoặc key. Khi chi tiêu vượt ngưỡng, bạn nhận một tin trên Slack, Teams, PagerDuty hoặc email, và một tin nữa khi mọi thứ trở lại bình thường.',
      },
      {
        q: 'Tôi cảnh báo được về những gì?',
        a: 'Chi phí, lỗi, độ trễ và chất lượng, cùng các tín hiệu riêng của OpenLIT như ngân sách.',
      },
      {
        q: 'Cảnh báo được gửi tới đâu?',
        a: 'Slack, Microsoft Teams, PagerDuty, Opsgenie, Grafana, email, webhook và nhiều kênh khác.',
      },
      {
        q: 'Tôi có bị ngập trong cảnh báo không?',
        a: 'Không. Cảnh báo được gom nhóm và lọc trùng trước khi gửi.',
      },
      WHERE,
    ],
  },
  roi: {
    name: 'ROI',
    title: 'ROI từng AI agent, rõ ràng: chi phí và giá trị',
    summary:
      'Câu trả lời rõ nhất cho việc AI có sinh lời không: mỗi agent tốn bao nhiêu, bao nhiêu kết quả đứng vững và đáng giá bao nhiêu, trong một bảng dễ đọc.',
    line: 'ROI rõ ràng nhất cho từng agent: chi phí, kết quả đứng vững và giá trị của chúng.',
    hero: { line: 'Mỗi agent kiếm được gì.', pixel: 'ROI thật' },
    sub: 'Chi phí, kết quả đứng vững, giá trị của chúng và mức sinh lời của từng AI agent, từ dữ liệu của chính bạn.',
    play: 'Xem các agent đáp xuống xà thăng bằng, so chi phí với giá trị, rồi chơi Điểm cân bằng.',
    shot: {
      title: 'Mức sinh lời từng agent',
      alt: 'Bảng ROI của OpenLIT với chi tiêu AI, số lượt chạy, kết quả tốt, chi phí mỗi kết quả tốt và giá trị ròng của từng agent',
    },
    ways: [
      {
        title: 'Tính giá mọi lượt chạy',
        body: 'Chi phí model, công cụ và hạ tầng, cộng lại cho từng agent.',
      },
      {
        title: 'Đếm kết quả đứng vững',
        body: 'Ticket không bị mở lại, đơn hàng đã đặt: bạn chọn thế nào là kết quả tốt.',
      },
      {
        title: 'Đặt giá trị cho kết quả',
        body: 'Người trong cuộc quyết định một kết quả đáng giá bao nhiêu. OpenLIT lo phần tính toán.',
      },
    ],
    stats: [
      { value: '3', tag: 'Đầu vào', label: 'chi phí, kết quả đứng vững và giá trị của chúng' },
      { value: '1', tag: 'Bảng', label: 'mức sinh lời của mọi agent, cho bộ phận tài chính' },
      { value: 'Mỗi ngày', tag: 'Xu hướng', label: 'mức sinh lời theo thời gian, từng agent một' },
    ],
    capabilities: [
      { title: 'Chi phí', body: 'Chi tiêu cho model, công cụ và hạ tầng của từng agent.' },
      { title: 'Kết quả', body: 'Bao nhiêu kết quả đứng vững, không chỉ bao nhiêu lượt chạy.' },
      { title: 'Giá trị', body: 'Một kết quả đáng giá bao nhiêu, do người trong cuộc đặt.' },
      { title: 'Mức sinh lời', body: 'Giá trị trên chi phí, từng agent, theo thời gian.' },
    ],
    library: {
      title: 'Mức sinh lời được tính từ đâu',
      groups: [
        {
          name: 'Chi phí',
          items: [
            'Chi tiêu model từ trace',
            'Công cụ',
            'Hóa đơn nhà cung cấp (FOCUS)',
            'Con người',
            'Giấy phép',
            'Nền tảng',
            'Đánh giá và thử nghiệm',
          ],
        },
        {
          name: 'Kết quả đếm từ',
          items: [
            'Lượt gọi công cụ',
            'Thuộc tính span',
            'Sự kiện trong log',
            'Metric',
            'Kết quả đánh giá',
            'Hồ sơ kinh doanh của bạn',
          ],
        },
        {
          name: 'Giá trị',
          items: [
            'Thời gian tiết kiệm',
            'Số tiền mỗi kết quả',
            'Đơn giá theo giờ',
            'Do tài chính ghi nhận',
          ],
        },
        {
          name: 'Mỗi agent',
          items: [
            'Chi tiêu AI',
            'Lượt chạy',
            'Kết quả tốt',
            'Chi phí mỗi kết quả tốt',
            'Giá trị ròng',
            'Mức sinh lời',
            'Mở rộng, sửa, dừng hoặc theo dõi',
          ],
        },
      ],
    },
    faqs: [
      {
        q: 'Làm sao đo ROI của AI?',
        a: 'Với mỗi agent, hãy đặt thế nào là kết quả tốt, chẳng hạn ticket không bị mở lại, và kết quả đó đáng giá bao nhiêu. OpenLIT đếm các kết quả đó từ trace, so với chi phí của agent và cho ra mức sinh lời.',
      },
      {
        q: 'Làm sao phân bổ chi tiêu LLM cho từng nhóm?',
        a: 'ROI cộng chi tiêu AI theo agent, và mỗi agent có một chủ sở hữu là người hoặc nhóm. Nhập hóa đơn FOCUS của nhà cung cấp, chi phí mỗi agent sẽ được tính theo phần của nó trong hóa đơn.',
      },
      {
        q: 'Chi phí lấy từ đâu?',
        a: 'Từ dữ liệu của chính bạn: token tính giá theo từng model, cộng chi phí công cụ và hạ tầng bạn ghi nhận.',
      },
      {
        q: '“Đứng vững” nghĩa là gì?',
        a: 'Là kết quả vẫn còn giá trị theo thước đo bạn chọn, chẳng hạn ticket không bị mở lại.',
      },
      {
        q: 'Ai đặt giá trị cho một kết quả?',
        a: 'Bạn, theo từng agent. OpenLIT có thể gợi ý giá trị và lưu lại lịch sử.',
      },
      {
        q: 'Bộ phận tài chính có đọc được không?',
        a: 'Có. Chi phí, kết quả, giá trị và mức sinh lời của từng agent nằm trong một bảng xuất ra được.',
      },
    ],
  },
  evaluations: {
    name: 'Đánh giá',
    title: 'Đánh giá LLM nhanh, ít tốn kém với 42 mẫu có sẵn',
    summary:
      'Cách nhanh nhất để chấm câu trả lời AI với chi phí thấp: kiểm tra, LLM giám khảo, so lượt gọi công cụ, code và người duyệt, từ 42 mẫu, có phiên bản.',
    line: 'Chấm mọi câu trả lời nhanh và rẻ, bằng kiểm tra, LLM giám khảo và con người.',
    hero: { line: 'Chấm mọi câu trả lời.', pixel: 'Nhanh + rẻ' },
    sub: 'Kiểm tra tự động, LLM giám khảo, so lượt gọi công cụ, code và điểm do người chấm, từ 42 mẫu có sẵn, lưu theo phiên bản.',
    play: 'Chỉnh độ khắt khe của giám khảo, xem từng câu trả lời bị đóng dấu, rồi chơi Bạn Là Giám Khảo.',
    shot: {
      title: 'Điểm số đáng tin',
      alt: 'Trang Đánh giá của OpenLIT với các điểm như độ liên quan, độ chính xác và độ trung thực của câu trả lời',
    },
    ways: [
      {
        title: 'Bắt đầu từ mẫu',
        body: 'Chọn trong 42 mẫu, hoặc viết một phép kiểm tra, một thang chấm hay một đoạn code.',
      },
      {
        title: 'Thử trước đã',
        body: 'Chạy tiêu chí chấm trên câu trả lời hoặc trace thật và đọc phần lý giải trước khi lưu.',
      },
      {
        title: 'Chấm traffic thật',
        body: 'Tiêu chí đã lưu chạy trên production ngay khi có dữ liệu, và trên mọi thử nghiệm.',
      },
    ],
    stats: [
      { value: '42', tag: 'Mẫu', label: 'tiêu chí chấm để bắt đầu' },
      { value: '7', tag: 'Loại', label: 'từ kiểm tra đơn giản tới con người' },
      { value: 'Trực tiếp', tag: 'Traffic', label: 'được chấm ngay khi tới' },
    ],
    capabilities: [
      {
        title: 'LLM giám khảo',
        body: 'Thang chấm chạy bằng model bạn chọn, hiệu chỉnh theo điểm của con người.',
      },
      {
        title: 'Kiểm tra và code',
        body: 'Regex, JSON schema, so khớp chính xác và code của bạn.',
      },
      {
        title: 'Lượt gọi công cụ',
        body: 'Agent có gọi đúng công cụ với đúng tham số không?',
      },
      {
        title: 'Người duyệt',
        body: 'Hàng đợi để người chấm, và mức độ họ đồng ý với giám khảo.',
      },
    ],
    library: {
      title: '42 mẫu, dùng được ngay',
      groups: [
        {
          name: 'Chất lượng câu trả lời',
          items: [
            'Độ chính xác',
            'Đúng sự thật',
            'Hỏi đáp đóng',
            'Độ hữu ích',
            'Độ liên quan',
            'Làm theo chỉ dẫn',
            'Tóm tắt',
            'Giọng điệu',
            'Từ chối trả lời',
            'SQL tương đương',
            'Đúng ngôn ngữ',
          ],
        },
        {
          name: 'RAG',
          items: [
            'Độ trung thực',
            'Ảo giác',
            'Độ chuẩn xác ngữ cảnh',
            'Độ bao phủ ngữ cảnh',
            'Độ liên quan ngữ cảnh',
          ],
        },
        {
          name: 'Agent',
          items: [
            'Chọn công cụ',
            'Tham số công cụ',
            'Dùng kết quả công cụ',
            'Hoàn thành nhiệm vụ',
            'Hiệu quả từng bước',
            'Chất lượng kế hoạch',
            'Hành trình',
          ],
        },
        {
          name: 'Hội thoại',
          items: [
            'Đạt mục tiêu',
            'Chất lượng hội thoại',
            'Ghi nhớ thông tin',
            'Giữ đúng vai',
            'Hội thoại đúng trọng tâm',
            'Hội thoại trọn vẹn',
            'Người dùng bực bội',
          ],
        },
        {
          name: 'An toàn',
          items: ['Độc hại', 'Thiên kiến', 'Gây hại', 'Prompt injection', 'Jailbreak'],
        },
        {
          name: 'Model quyết định',
          items: [
            'Độc hại',
            'Prompt injection',
            'Từ chối trả lời',
            'Người dùng bực bội',
            'Độ liên quan',
            'Đúng ngôn ngữ',
            'Giọng điệu',
          ],
        },
      ],
    },
    faqs: [
      {
        q: 'Làm sao đánh giá một ứng dụng RAG?',
        a: 'Dùng các mẫu RAG: độ trung thực, ảo giác, cùng độ chuẩn xác, độ bao phủ và độ liên quan của ngữ cảnh. Chạy trên traffic thật hoặc trên một bộ dữ liệu.',
      },
      {
        q: 'Có tin được LLM giám khảo không?',
        a: 'OpenLIT theo dõi mỗi giám khảo đồng ý với điểm của con người đến mức nào, để bạn biết nên tin giám khảo nào và tinh chỉnh phần còn lại.',
      },
      {
        q: 'Đánh giá có chạy trong CI được không?',
        a: 'Có. Chạy trong một thử nghiệm và cho build thất bại khi điểm xuống dưới mốc chuẩn.',
      },
      {
        q: 'Có những loại điểm nào?',
        a: 'Kiểm tra tự động, so lượt gọi công cụ, LLM giám khảo, model quyết định, điểm qua HTTP, điểm bằng code và điểm do người chấm.',
      },
      {
        q: 'Tiêu chí chấm có phiên bản không?',
        a: 'Có. Mỗi lần lưu là một phiên bản mới, và mỗi kết quả ghi rõ phiên bản nào tạo ra nó.',
      },
      {
        q: 'Ai trả tiền cho LLM giám khảo?',
        a: 'Giám khảo chạy trên nhà cung cấp AI của chính bạn, trong ngân sách bạn đặt.',
      },
      {
        q: 'Thử nghiệm có dùng cùng tiêu chí chấm không?',
        a: 'Có, nên kết quả thử và kết quả thật so sánh trực tiếp được với nhau.',
      },
    ],
  },
  experiments: {
    name: 'Thử nghiệm',
    title: 'Thử nghiệm AI: tìm model đáng tiền nhất',
    summary:
      'Tìm model, prompt hoặc agent đáng tiền nhất: chạy trên bộ dữ liệu đã ghim, so điểm và chi phí với mốc chuẩn, và chặn build khi chất lượng giảm.',
    line: 'Tìm model đáng tiền nhất trước khi phát hành.',
    hero: { line: 'Thử trước khi thay đổi.', pixel: 'Chọn bản tốt' },
    sub: 'Chạy prompt, ứng dụng hoặc agent trên bộ dữ liệu đã ghim, chấm điểm so với mốc chuẩn kèm chi phí, và dùng kết quả làm chốt chặn CI.',
    play: 'Cho bốn model đua trên một bộ dữ liệu xem model nào đáng tiền nhất, rồi chơi Đua Model.',
    shot: {
      title: 'Các lượt chạy cạnh nhau',
      alt: 'Các lượt thử nghiệm của OpenLIT với bộ dữ liệu, trạng thái, tỷ lệ đạt và chi phí',
    },
    ways: [
      {
        title: 'Ghim bộ dữ liệu',
        body: 'Chọn phiên bản bộ dữ liệu để thử, nhờ vậy lượt chạy nào cũng lặp lại được.',
      },
      {
        title: 'Chạy và chấm',
        body: 'Một prompt, ứng dụng hoặc agent, trên tối đa bốn model, chấm bằng đánh giá của bạn.',
      },
      {
        title: 'Chốt chặn trước khi merge',
        body: 'Chạy trong CI và cho kiểm tra thất bại khi điểm xuống dưới mốc chuẩn.',
      },
    ],
    stats: [
      { value: '4', tag: 'Model', label: 'cạnh nhau trong playground' },
      { value: '1', tag: 'Mốc chuẩn', label: 'để so mọi lượt chạy, kể cả chi phí' },
      { value: 'CI', tag: 'Chốt chặn', label: 'build thất bại khi chất lượng thụt lùi' },
    ],
    capabilities: [
      {
        title: 'Playground',
        body: 'Một prompt, tối đa bốn model, đầu ra và chi phí cạnh nhau.',
      },
      {
        title: 'Lượt chạy',
        body: 'Prompt, ứng dụng hoặc agent trên một bộ dữ liệu, có lặp lại.',
      },
      {
        title: 'Mốc chuẩn',
        body: 'Mọi lượt chạy được so với bản bạn tin tưởng, kèm chi phí.',
      },
      { title: 'Chốt chặn CI', body: 'Chặn merge khi điểm xuống dưới mốc chuẩn.' },
    ],
    code: {
      title: 'Chạy thử, rồi đặt chốt chặn',
      file: 'terminal',
      body: '# Hai model trên phiên bản 3 của bộ dữ liệu, chấm bằng đánh giá của bạn\ncurl -X POST https://<your-openlit>/api/v1/orgs/$ORG/projects/$PROJECT/experiments/runs \\\n  -H "Authorization: Bearer $OPENLIT_API_KEY" \\\n  -d \'{"dataset_id": "<dataset-id>", "dataset_version": 3,\n       "targets": [{"kind": "model", "connection": "openai", "model": "gpt-4o"},\n                   {"kind": "model", "connection": "openai", "model": "gpt-4o-mini"}],\n       "score_ids": ["<score-id>"], "repetitions": 3, "cost_cap": 20,\n       "metadata": {"git_branch": "main"}}\'\n\n# Trong CI: cho build thất bại khi kết quả kém hơn mốc chuẩn\ncurl -X POST https://<your-openlit>/api/v1/orgs/$ORG/projects/$PROJECT/experiments/runs/$RUN/gate \\\n  -H "Authorization: Bearer $OPENLIT_API_KEY" \\\n  -d \'{"no_new_failures": true, "min_pass_rate": 0.9}\'',
      note: 'Chốt chặn trả lời đạt hay không, kèm mọi lý do: lỗi mới, tỷ lệ đạt, chi phí hoặc độ trễ tăng. Lượt chạy dừng khi chạm trần chi phí, tính bằng đô la Mỹ.',
    },
    library: {
      title: 'Thử được gì và chấm ra sao',
      groups: [
        {
          name: 'Đối tượng',
          items: [
            'Một model',
            'Một route Gateway',
            'Một agent kèm bộ Toolkit',
            'Ứng dụng của bạn qua HTTP',
            'Kết quả bạn gửi lên',
          ],
        },
        {
          name: 'Chấm bằng',
          items: [
            'Kiểm tra tự động',
            'So lượt gọi công cụ',
            'LLM giám khảo',
            'Con người',
            'Tối đa 10 điểm mỗi lượt',
          ],
        },
        {
          name: 'Tùy chọn chạy',
          items: [
            '1 đến 4 đối tượng',
            '1 đến 10 lần lặp',
            'Pass@k',
            'Trần chi phí',
            'Người dùng mô phỏng',
            'Giá batch',
          ],
        },
        {
          name: 'Kết luận',
          items: ['Cải thiện', 'Thụt lùi', 'Đánh đổi', 'Hòa', 'Chốt chặn CI'],
        },
      ],
    },
    faqs: [
      {
        q: 'Làm sao so sánh các prompt hoặc model?',
        a: 'Chạy chúng trên cùng một bộ dữ liệu đã ghim trong một thử nghiệm, tối đa bốn cùng lúc. Mỗi bên có điểm, chi phí và độ trễ, được so với mốc chuẩn và xếp là cải thiện, thụt lùi, đánh đổi hoặc hòa.',
      },
      {
        q: 'Làm sao thử một AI agent trước khi phát hành?',
        a: 'Chạy agent làm đối tượng thử cùng prompt, skill và MCP server trong Toolkit, hoặc gọi ứng dụng của bạn qua HTTP. Người dùng mô phỏng có thể trò chuyện nhiều lượt với agent.',
      },
      {
        q: 'Tôi chạy được gì trong một thử nghiệm?',
        a: 'Một prompt, một ứng dụng hoặc một agent, trên phiên bản bộ dữ liệu đã ghim, có lặp lại.',
      },
      {
        q: 'Đầu ra được chấm thế nào?',
        a: 'Bằng đánh giá của bạn: kiểm tra tự động, so lượt gọi công cụ, LLM giám khảo hoặc con người.',
      },
      {
        q: 'Thử nghiệm có chặn merge được không?',
        a: 'Có. Chạy trong CI và cho kiểm tra thất bại khi điểm xuống dưới mốc chuẩn.',
      },
      {
        q: 'Tôi so sánh được bao nhiêu model?',
        a: 'Tối đa bốn model cạnh nhau trong playground.',
      },
    ],
  },
  datasets: {
    name: 'Bộ dữ liệu',
    title: 'Tạo bộ kiểm thử AI từ traffic, cách nhanh nhất',
    summary:
      'Cách nhanh nhất để tạo bộ dữ liệu kiểm thử: từ traffic production thật bằng một cú nhấp, từ file hoặc nhập tay, lưu theo phiên bản để thử nghiệm ghim.',
    line: 'Bộ kiểm thử từ traffic thật bằng một cú nhấp, lưu theo phiên bản.',
    hero: { line: 'Traffic thật, được lưu lại.', pixel: 'Một cú nhấp' },
    sub: 'Đầu vào, đầu ra mong đợi và metadata từ production, từ file hoặc nhập tay, lưu theo phiên bản.',
    play: 'Xem mẫu từ production được xếp vào thùng, rồi chơi Xếp Thùng.',
    shot: {
      title: 'Bộ dữ liệu có phiên bản',
      alt: 'Danh sách bộ dữ liệu của OpenLIT với số mục, phiên bản và người tạo của từng bộ',
    },
    ways: [
      {
        title: 'Lấy từ production',
        body: 'Tìm trong traffic thật và thêm những gì bạn thấy, tối đa 500 mục mỗi lần.',
      },
      {
        title: 'Nhập hoặc đồng bộ',
        body: 'File CSV hoặc JSONL, hoặc đồng bộ với Langfuse, LangSmith, Braintrust và Phoenix.',
      },
      {
        title: 'Ghim phiên bản',
        body: 'Mỗi thay đổi là một phiên bản mới. Thử nghiệm ghim một phiên bản, nên kết quả lặp lại được.',
      },
    ],
    stats: [
      { value: '500', tag: 'Mỗi lần tìm', label: 'trace được thêm cùng lúc' },
      { value: '4', tag: 'Đồng bộ', label: 'công cụ để lấy về và ghi ngược lại' },
      { value: 'CSV', tag: 'File', label: 'và JSONL, nhập lẫn xuất' },
    ],
    capabilities: [
      { title: 'Từ traffic', body: 'Tìm trong production và thêm những gì bạn thấy.' },
      { title: 'Từ file', body: 'CSV hoặc JSONL, ánh xạ sang đầu vào và đầu ra mong đợi.' },
      {
        title: 'Đồng bộ',
        body: 'Lấy từ Langfuse, LangSmith, Braintrust hoặc Phoenix, và ghi ngược lại.',
      },
      {
        title: 'Phiên bản',
        body: 'Ghim một phiên bản cho thử nghiệm, để kết quả lặp lại được.',
      },
    ],
    code: {
      title: 'Biến trace production thành mục kiểm thử',
      file: 'terminal',
      body: '# Các lượt chạy support bị lỗi tuần trước, mỗi câu hỏi một mục\ncurl -X POST https://<your-openlit>/api/v1/orgs/$ORG/projects/$PROJECT/datasets/$DATASET/traces \\\n  -H "Authorization: Bearer $OPENLIT_API_KEY" \\\n  -d \'{"from": "2026-12-01T00:00:00Z", "to": "2026-12-08T00:00:00Z",\n       "filters": [{"target": "service", "op": "eq", "value": "support-agent"},\n                   {"target": "status", "op": "eq", "value": "error"}],\n       "limit": 500, "per": "question"}\'',
      note: 'Tối đa 500 trace mỗi lần gọi, thêm vào thành một phiên bản mới. Mỗi mục dẫn ngược về trace của nó, và thêm lại cùng một trace thì không có gì thay đổi.',
    },
    library: {
      title: 'Mục đến từ đâu và chứa gì',
      groups: [
        {
          name: 'Nguồn',
          items: [
            'Trace production',
            'Phiên',
            'CSV',
            'JSONL',
            'Nhập tay',
            'Langfuse',
            'LangSmith',
            'Braintrust',
            'Phoenix',
          ],
        },
        {
          name: 'Mỗi mục',
          items: [
            'Đầu vào',
            'Đầu ra mong đợi',
            'Metadata',
            'Hình ảnh và tệp đính kèm',
            'Liên kết tới trace',
          ],
        },
        {
          name: 'Dạng',
          items: ['Một câu hỏi', 'Cả cuộc hội thoại', 'Tình huống và nhân vật'],
        },
        {
          name: 'Phiên bản',
          items: [
            'Mỗi thay đổi một phiên bản',
            'Đã thêm, sửa, xóa',
            'Được thử nghiệm ghim',
            'Xuất JSONL, CSV hoặc Croissant',
          ],
        },
      ],
    },
    faqs: [
      {
        q: 'Làm sao tạo bộ dữ liệu đánh giá từ trace production?',
        a: 'Tìm trace trong Khám phá hoặc qua API rồi thêm những gì bạn thấy, tối đa 500 mục mỗi lần. Mỗi câu hỏi thành một mục kèm phần hội thoại trước đó, dẫn ngược về trace của nó.',
      },
      {
        q: 'Làm sao quản lý phiên bản bộ dữ liệu kiểm thử?',
        a: 'Bạn không phải làm gì. Mỗi thay đổi tự tạo một phiên bản mới, ghi rõ những gì đã thêm, sửa hoặc xóa, và thử nghiệm ghim phiên bản mà nó đã chạy.',
      },
      {
        q: 'Một mục trong bộ dữ liệu gồm những gì?',
        a: 'Đầu vào, đầu ra mong đợi và metadata, cùng tệp đính kèm khi bạn cần.',
      },
      {
        q: 'Tôi có tạo bộ dữ liệu từ production được không?',
        a: 'Có. Thêm yêu cầu từ kết quả tìm kiếm, tối đa 500 mục mỗi lần.',
      },
      {
        q: 'Đồng bộ được với những công cụ nào?',
        a: 'Langfuse, LangSmith, Braintrust và Phoenix, theo cả hai chiều.',
      },
      { q: 'Nhập được những định dạng nào?', a: 'CSV và JSONL, cả nhập lẫn xuất.' },
    ],
  },
  toolkit: {
    name: 'Toolkit',
    title: 'Toolkit: cập nhật skill cho mọi AI agent cùng lúc',
    summary:
      'Cách đơn giản nhất để dùng chung skill, prompt, quy tắc và MCP server cho mọi AI agent: một nơi, có phiên bản và nhãn, cấp cho từng agent qua MCP.',
    line: 'Cập nhật skill, prompt và quy tắc của mọi agent cùng lúc, có phiên bản.',
    hero: { line: 'Một bộ cho mọi agent.', pixel: 'Cùng lúc' },
    sub: 'Skill, prompt, quy tắc và MCP server mà các agent dùng chung, đều có phiên bản và nhãn, cấp qua MCP.',
    play: 'Xem cùng một công cụ tới tay mọi agent, rồi chơi Ném Đồ Nghề.',
    shot: {
      title: 'Mọi skill ở một nơi',
      alt: 'Toolkit của OpenLIT liệt kê các skill của agent như rà soát chi phí, gateway và đánh giá',
    },
    ways: [
      {
        title: 'Viết một lần',
        body: 'Skill, mẫu prompt kèm cấu hình model, và quy tắc mọi agent phải theo.',
      },
      {
        title: 'Có phiên bản',
        body: 'Mỗi lần lưu là một phiên bản. Nhãn như production cho biết bản nào đang chạy.',
      },
      {
        title: 'Cấp cho agent',
        body: 'Agent lấy về qua MCP với quyền của dự án; ứng dụng lấy prompt theo tên.',
      },
    ],
    stats: [
      { value: 'MCP', tag: 'Cấp qua', label: 'cho mọi agent bạn vận hành' },
      { value: '4', tag: 'Loại', label: 'skill, prompt, quy tắc, MCP server' },
      { value: '1', tag: 'Nguồn', label: 'để mọi agent cùng đọc' },
    ],
    capabilities: [
      { title: 'Skill', body: 'SKILL.md và các file đi kèm, có phiên bản và dùng chung.' },
      {
        title: 'Prompt',
        body: 'Mẫu dạng văn bản hoặc chat kèm cấu hình model, để ứng dụng lấy về.',
      },
      { title: 'Quy tắc', body: 'Điều mọi agent trong dự án phải tuân theo.' },
      { title: 'MCP server', body: 'Những công cụ agent được dùng, ở một nơi.' },
    ],
    code: {
      title: 'Gọi prompt theo tên',
      file: 'terminal',
      body: '# Phiên bản gắn nhãn production sẽ trả lời\ncurl https://<your-openlit>/api/v1/gateway/prompts/refund-reply/chat/completions \\\n  -H "Authorization: Bearer $OPENLIT_API_KEY" \\\n  -d \'{"label": "production", "variables": {"order_id": "A-1042"}}\'',
      note: 'Sửa prompt trong OpenLIT là mọi ứng dụng nhận phiên bản mới, không cần triển khai lại. Nhãn có thể chia traffic để chạy A/B test.',
    },
    faqs: [
      {
        q: 'Làm sao quản lý phiên bản prompt?',
        a: 'Mỗi lần lưu là một phiên bản mới. Gắn nhãn như production vào một phiên bản, và chuyển nhãn về bản cũ khi cần quay lại.',
      },
      {
        q: 'Toolkit chứa những gì?',
        a: 'Skill, prompt, quy tắc và MCP server, đều có phiên bản, nhãn và tag.',
      },
      { q: 'Agent lấy chúng bằng cách nào?', a: 'Qua MCP, với quyền của dự án.' },
      {
        q: 'Ứng dụng có lấy prompt được không?',
        a: 'Có, theo tên và nhãn, kèm cấu hình model.',
      },
      {
        q: 'Tôi có đưa skill từ GitHub vào được không?',
        a: 'Có. Chọn repository, nhánh và file qua ứng dụng GitHub.',
      },
    ],
  },
  'data-sources': {
    name: 'Nguồn dữ liệu',
    title: 'Nguồn dữ liệu: đọc chi phí AI, không sao chép',
    summary:
      'Cách ít tốn kém nhất để xem chi phí và chất lượng AI: OpenLIT đọc ClickHouse, Grafana Tempo, Prometheus và Loki tại chỗ, không bản sao, không thêm phí lưu trữ.',
    line: 'Đọc chi phí và chất lượng AI ngay tại chỗ. Không bản sao, không thêm phí lưu trữ.',
    hero: { line: 'Dữ liệu ở yên tại chỗ.', pixel: '0 bản sao' },
    sub: 'OpenLIT đọc ClickHouse, Tempo, Prometheus và Loki ngay tại chỗ, nên không có gì bị sao chép hay di chuyển.',
    play: 'Xem đường ống nối từng kho tới OpenLIT, rồi chơi Nối Ống.',
    shot: {
      title: 'Kết nối một kho',
      alt: 'Trang Nguồn dữ liệu của OpenLIT với kết nối ClickHouse, Loki, Tempo, Prometheus và Phoenix',
    },
    ways: [
      {
        title: 'Kết nối một kho',
        body: 'Thêm ClickHouse, Tempo, Prometheus hoặc Loki bằng một địa chỉ và một key.',
      },
      {
        title: 'Truy vấn tại chỗ',
        body: 'Mỗi câu hỏi chạy dưới dạng SQL, PromQL, TraceQL hoặc LogQL ngay trên kho đó.',
      },
      {
        title: 'Dùng mọi tính năng',
        body: 'Chi phí, ROI, dashboard và cảnh báo chạy trên mọi kho trả lời được chúng.',
      },
    ],
    stats: [
      { value: '7', tag: 'Kho', label: 'từ ClickHouse tới PostHog' },
      { value: '0', tag: 'Bản sao', label: 'dữ liệu của bạn được tạo ra' },
      { value: '4', tag: 'Ngôn ngữ', label: 'SQL, PromQL, TraceQL và LogQL' },
    ],
    capabilities: [
      {
        title: 'ClickHouse',
        body: 'Trace, metric và log bằng SQL, cũng là kho riêng của OpenLIT.',
      },
      {
        title: 'Tempo và Loki',
        body: 'Trace bằng TraceQL và log bằng LogQL, ngay tại chỗ.',
      },
      {
        title: 'Prometheus',
        body: 'Metric từ Prometheus, Mimir, Thanos và VictoriaMetrics.',
      },
      {
        title: 'Thêm trong Cloud',
        body: 'SigNoz, GreptimeDB và PostHog trong Cloud và Enterprise.',
      },
    ],
    library: {
      title: 'Từng kho và những gì nó chứa',
      groups: [
        { name: 'ClickHouse', items: ['Trace', 'Metric', 'Log', 'SQL'] },
        { name: 'Grafana Tempo', items: ['Trace', 'TraceQL'] },
        { name: 'Prometheus', items: ['Metric', 'PromQL', 'Mimir', 'Thanos', 'VictoriaMetrics'] },
        { name: 'Loki', items: ['Log', 'LogQL'] },
        {
          name: 'Cloud và Enterprise',
          items: [
            'SigNoz: trace, metric, log',
            'GreptimeDB: trace, metric, log',
            'PostHog: sự kiện AI',
          ],
        },
        {
          name: 'Mặc định an toàn',
          items: [
            'Chỉ quyền đọc',
            'Truy vấn nào cũng có phạm vi',
            'Mỗi kho một hàng đợi truy vấn',
            'Cache câu trả lời ngắn hạn',
          ],
        },
      ],
    },
    faqs: [
      {
        q: 'Tôi có dùng ClickHouse hoặc Prometheus sẵn có cho AI observability được không?',
        a: 'Có. Kết nối bằng một địa chỉ và một key chỉ đọc, OpenLIT sẽ truy vấn tại chỗ. Chi phí, ROI, dashboard và cảnh báo đều chạy được trên đó.',
      },
      {
        q: 'OpenLIT có làm quá tải kho của tôi không?',
        a: 'Không. OpenLIT tự xếp hàng các truy vấn, mặc định chạy tối đa 8 truy vấn cùng lúc trên một kho, giảm nhịp khi kho đang bận và cache câu trả lời trong thời gian ngắn.',
      },
      {
        q: 'OpenLIT có sao chép dữ liệu của tôi không?',
        a: 'Không. OpenLIT truy vấn kho của bạn ngay tại chỗ.',
      },
      {
        q: 'Nếu tôi không có kho nào thì sao?',
        a: 'OpenLIT giữ dữ liệu cho bạn trong ClickHouse riêng của mình.',
      },
      {
        q: 'Những kho nào được hỗ trợ?',
        a: 'ClickHouse, Grafana Tempo, Prometheus (cùng Mimir, Thanos và VictoriaMetrics) và Loki; SigNoz, GreptimeDB và PostHog trong Cloud và Enterprise.',
      },
      {
        q: 'Nếu một kho không trả lời được câu hỏi thì sao?',
        a: 'OpenLIT nói thẳng điều đó, không bao giờ lặng lẽ hỏi sang kho khác.',
      },
    ],
  },
}

export const FEATURES_INDEX: typeof En_FEATURES_INDEX = {
  title: 'Tính năng: chi phí, ROI và chất lượng AI một nơi',
  description:
    'Mọi phần của OpenLIT: gateway cho mọi model, chi phí và ROI từng agent, khoản tiết kiệm xếp theo số tiền, cảnh báo, dashboard, đánh giá và thử nghiệm.',
  hero: { line: 'Thấy AI tốn bao nhiêu.', pixel: 'Rồi cắt bớt' },
  sub: 'Mười ba công cụ tính giá mọi lượt gọi AI, cho thấy nó mang về gì và tìm ra chỗ cần cắt.',
  groups: {
    main: 'Bắt đầu ở đây',
    monitor: 'Giám sát',
    evaluate: 'Đánh giá',
    develop: 'Phát triển',
  },
}
