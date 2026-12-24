import type { TERMS as En_TERMS } from '@/data/terms'

/** /vi/terms, a faithful translation. Same shape as data/terms.ts. */
export const TERMS: typeof En_TERMS = {
  title: 'Điều khoản dịch vụ',
  description:
    'Điều khoản dịch vụ của OpenLIT: điều khoản sử dụng trang web và phần mềm OpenLIT, phần mềm bạn có thể tự host miễn phí theo giấy phép Apache 2.0.',
  schemaDescription: 'Điều khoản sử dụng trang web và phần mềm OpenLIT.',
  home: 'Trang chủ',
  notice:
    'Bản dịch tiếng Việt này chỉ để tham khảo. Nếu có khác biệt giữa bản tiếng Việt và bản tiếng Anh, bản tiếng Anh được ưu tiên áp dụng.',
  updated: 'Cập nhật lần cuối: ngày 9 tháng 3 năm 2025',
  sections: [
    {
      title: '1. Chấp nhận điều khoản',
      blocks: [
        {
          p: [
            'Khi truy cập hoặc sử dụng trang web OpenLIT tại ',
            { text: 'https://openlit.io', href: 'https://openlit.io' },
            ' (“Trang web”), bạn đồng ý chịu ràng buộc bởi Điều khoản dịch vụ này. Nếu không đồng ý, vui lòng không sử dụng Trang web.',
          ],
        },
      ],
    },
    {
      title: '2. Phần mềm phát hành công khai theo giấy phép Apache 2.0',
      blocks: [
        {
          p: [
            'Mã nguồn phần mềm OpenLIT được phát hành công khai và cấp phép theo Giấy phép Apache 2.0. Việc sử dụng phần mềm tuân theo giấy phép đó, xem tại ',
            {
              text: 'github.com/openlit/openlit/blob/main/LICENSE',
              href: 'https://github.com/openlit/openlit/blob/main/LICENSE',
              newTab: true,
            },
            '. Điều khoản dịch vụ này chỉ áp dụng cho việc bạn sử dụng trang web này, không áp dụng cho việc bạn sử dụng bản thân phần mềm.',
          ],
        },
      ],
    },
    {
      title: '3. Sử dụng trang web',
      blocks: [
        { p: ['Bạn đồng ý không:'] },
        {
          list: [
            ['Sử dụng Trang web cho bất kỳ mục đích trái pháp luật nào'],
            ['Tìm cách truy cập trái phép vào bất kỳ phần nào của Trang web'],
            [
              'Thu thập, quét hoặc lập chỉ mục Trang web theo cách gây tải quá mức cho máy chủ của chúng tôi',
            ],
            ['Mạo danh OpenLIT hoặc trình bày sai về mối quan hệ của bạn với OpenLIT'],
          ],
        },
      ],
    },
    {
      title: '4. Sở hữu trí tuệ',
      blocks: [
        {
          p: [
            'Toàn bộ nội dung trên Trang web, bao gồm văn bản, đồ họa, logo và tài liệu, thuộc sở hữu của OpenLIT hoặc được cấp phép cho OpenLIT. Tên và logo OpenLIT là nhãn hiệu của OpenLIT. Không nội dung nào trên Trang web cấp cho bạn quyền sử dụng nhãn hiệu của chúng tôi.',
          ],
        },
      ],
    },
    {
      title: '5. Từ chối bảo đảm',
      blocks: [
        {
          p: [
            'Trang web được cung cấp “nguyên trạng”, không kèm bất kỳ bảo đảm nào, dù rõ ràng hay ngụ ý. Chúng tôi không bảo đảm Trang web sẽ hoạt động liên tục, không có lỗi hoặc không chứa thành phần gây hại.',
          ],
        },
      ],
    },
    {
      title: '6. Giới hạn trách nhiệm',
      blocks: [
        {
          p: [
            'Trong phạm vi tối đa pháp luật cho phép, OpenLIT không chịu trách nhiệm về bất kỳ thiệt hại gián tiếp, ngẫu nhiên, đặc biệt hoặc mang tính hệ quả nào phát sinh từ việc bạn sử dụng Trang web.',
          ],
        },
      ],
    },
    {
      title: '7. Liên kết của bên thứ ba',
      blocks: [
        {
          p: [
            'Trang web có thể chứa liên kết tới trang web của bên thứ ba. Chúng tôi không chịu trách nhiệm về nội dung hoặc cách xử lý quyền riêng tư của các trang đó.',
          ],
        },
      ],
    },
    {
      title: '8. Thay đổi điều khoản',
      blocks: [
        {
          p: [
            'Chúng tôi có thể cập nhật Điều khoản này theo thời gian. Việc bạn tiếp tục sử dụng Trang web sau khi có thay đổi đồng nghĩa với việc chấp nhận Điều khoản đã cập nhật.',
          ],
        },
      ],
    },
    {
      title: '9. Liên hệ',
      blocks: [
        {
          p: [
            'Có câu hỏi về Điều khoản này? Liên hệ với chúng tôi tại ',
            { text: 'contact@openlit.io', href: 'mailto:contact@openlit.io' },
            '.',
          ],
        },
      ],
    },
  ],
}
