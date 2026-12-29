import type en from '../../en/ui/cf-team'

/** Same shape as locales/en/ui/cf-team.ts. */
const words: typeof en = {
  cells: [
    {
      title: 'Chi phí mỗi lượt chạy',
      body: 'Mọi lượt gọi được tính giá đến từng cent, theo model, agent, nhóm và khách hàng.',
    },
    {
      title: 'Giá trị mỗi kết quả',
      body: 'Gắn mỗi lượt chạy với việc nó làm được: đóng một ticket, tiết kiệm một giờ, đẩy một thương vụ tiến lên.',
    },
    {
      title: 'ROI từng agent',
      body: 'Đặt chi tiêu cạnh giá trị của từng agent để biết agent nào sinh lời.',
    },
    {
      title: 'Trước và sau khi có AI',
      body: 'So chi phí của cùng một việc khi người làm và khi AI làm.',
    },
    {
      title: 'Tiết kiệm ở đâu',
      body: 'Model rẻ hơn mà câu trả lời như cũ, cache, vòng lặp mất kiểm soát: tìm ra và tính sẵn số tiền.',
    },
    {
      title: 'Ngân sách và cảnh báo',
      body: 'Ngân sách cho từng agent hoặc nhóm, và báo trước khi vượt mức.',
    },
    {
      title: 'Báo cáo tài chính tin được',
      body: 'ROI hằng tháng theo nhóm và agent, sẵn sàng cho buổi duyệt ngân sách.',
    },
    {
      title: 'Dữ liệu vẫn là của bạn',
      body: 'Tự host, hoặc đọc ngay tại nơi dữ liệu đang nằm. Không gì rời khỏi hạ tầng của bạn.',
    },
  ],
  steps: ['1. agent chạy', '2. tính giá lượt gọi', '3. gắn với kết quả', '4. ROI từng agent'],
  bring: 'Bạn chỉ cần có',
  data: 'Dữ liệu của bạn.',
  dataBody:
    'Lượt gọi AI đang được ghi ở đâu, OpenLIT đọc ở đó. Không phải chuyển, không phải viết lại:',
  sdk: 'Hoặc một dòng OpenLIT SDK',
}

export default words
