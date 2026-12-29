import type { PRIVACY as En_PRIVACY } from '@/data/privacy-policy'

const MAIL = { text: 'contact@openlit.io', href: 'mailto:contact@openlit.io' }

/** /vi/privacy-policy, a faithful translation. Same shape as data/privacy-policy.ts. */
export const PRIVACY: typeof En_PRIVACY = {
  title: 'Chính sách quyền riêng tư',
  description:
    'Chính sách quyền riêng tư của OpenLIT: cách chúng tôi thu thập, dùng và bảo vệ thông tin trên trang web. Bản OpenLIT tự host không gửi telemetry cho chúng tôi.',
  schemaDescription: 'Cách OpenLIT thu thập, sử dụng và bảo vệ thông tin trên openlit.io.',
  home: 'Trang chủ',
  notice:
    'Bản dịch tiếng Việt này chỉ để tham khảo. Nếu có khác biệt giữa bản tiếng Việt và bản tiếng Anh, bản tiếng Anh được ưu tiên áp dụng.',
  updated: 'Cập nhật lần cuối: ngày 9 tháng 3 năm 2025',
  sections: [
    {
      title: '1. Tổng quan',
      blocks: [
        {
          p: [
            'OpenLIT (“chúng tôi”) vận hành trang web ',
            { text: 'https://openlit.io', href: 'https://openlit.io' },
            '. Chính sách quyền riêng tư này giải thích cách chúng tôi xử lý thông tin khi bạn truy cập trang web hoặc sử dụng phần mềm được chúng tôi phát hành công khai theo giấy phép Apache 2.0.',
          ],
        },
      ],
    },
    {
      title: '2. Thông tin chúng tôi thu thập',
      blocks: [
        {
          p: [
            { strong: 'Phân tích trang web:' },
            ' Chúng tôi dùng Google Analytics (GA4) để thu thập dữ liệu sử dụng ẩn danh như trang đã xem, thời gian trên trang và khu vực địa lý. Dữ liệu này được tổng hợp và không xác định danh tính từng người dùng.',
          ],
        },
        {
          p: [
            { strong: 'Thông tin liên hệ:' },
            ' Nếu bạn liên hệ qua email ',
            MAIL,
            ', chúng tôi nhận và lưu địa chỉ email cùng nội dung thư để trả lời yêu cầu của bạn.',
          ],
        },
        {
          p: [
            { strong: 'Phần mềm tự host:' },
            ' OpenLIT là nền tảng phát hành công khai theo giấy phép Apache 2.0 mà bạn triển khai trên hạ tầng của mình. Chúng tôi không thu thập, truy cập hay lưu trữ bất kỳ dữ liệu telemetry nào do bản cài OpenLIT của bạn xử lý.',
          ],
        },
      ],
    },
    {
      title: '3. Cách chúng tôi sử dụng thông tin',
      blocks: [
        { p: ['Chúng tôi dùng thông tin thu thập được để:'] },
        {
          list: [
            ['Hiểu cách khách truy cập sử dụng trang web và cải thiện nội dung'],
            ['Trả lời câu hỏi và yêu cầu hỗ trợ'],
            ['Theo dõi hiệu năng và bảo mật của trang web'],
          ],
        },
      ],
    },
    {
      title: '4. Dịch vụ của bên thứ ba',
      blocks: [
        {
          p: [
            'Trang web của chúng tôi dùng các dịch vụ bên thứ ba sau, các dịch vụ này có thể thu thập dữ liệu theo chính sách quyền riêng tư riêng của họ:',
          ],
        },
        {
          list: [
            [{ strong: 'Google Analytics (GA4)' }, ': phân tích sử dụng ẩn danh'],
            [
              { strong: 'GitHub' },
              ': chúng tôi hiển thị số liệu công khai của repository qua GitHub API',
            ],
          ],
        },
      ],
    },
    {
      title: '5. Cookie',
      blocks: [
        {
          p: [
            'Trang web của chúng tôi dùng một cookie chức năng duy nhất (',
            { code: 'theme' },
            ') để ghi nhớ chế độ sáng hoặc tối bạn chọn. Google Analytics có thể đặt thêm cookie cho mục đích phân tích. Bạn có thể tắt cookie trong cài đặt trình duyệt.',
          ],
        },
      ],
    },
    {
      title: '6. Lưu giữ dữ liệu',
      blocks: [
        {
          p: [
            'Dữ liệu phân tích được lưu giữ theo thiết lập mặc định của Google Analytics (26 tháng). Thư từ qua email được lưu giữ trong thời gian cần thiết để giải quyết yêu cầu của bạn.',
          ],
        },
      ],
    },
    {
      title: '7. Quyền của bạn',
      blocks: [
        {
          p: [
            'Tùy nơi bạn sinh sống, bạn có thể có quyền truy cập, chỉnh sửa hoặc xóa dữ liệu cá nhân mà chúng tôi lưu giữ về bạn. Để thực hiện các quyền này, hãy liên hệ với chúng tôi tại ',
            MAIL,
            '.',
          ],
        },
      ],
    },
    {
      title: '8. Thay đổi chính sách',
      blocks: [
        {
          p: [
            'Chúng tôi có thể cập nhật Chính sách quyền riêng tư này theo thời gian. Mọi thay đổi sẽ được thể hiện qua ngày cập nhật ở đầu trang.',
          ],
        },
      ],
    },
    {
      title: '9. Liên hệ',
      blocks: [
        {
          p: ['Có câu hỏi về Chính sách quyền riêng tư này? Liên hệ với chúng tôi tại ', MAIL, '.'],
        },
      ],
    },
  ],
}
