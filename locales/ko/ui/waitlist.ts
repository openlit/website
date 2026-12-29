import type en from '../../en/ui/waitlist'

/** Same shape as locales/en/ui/waitlist.ts. */
const words: typeof en = {
  open: '대기자 등록',
  flow: '대기자 명단',
  title: 'OpenLIT Cloud 대기자 등록',
  body: '출시 때 메일 한 통과 작은 선물을 드려요.',
  name: '이름',
  namePlaceholder: '홍길동',
  email: '이메일',
  emailPlaceholder: 'gildong@example.com',
  company: '회사',
  optional: '(선택)',
  needName: '이름을 입력해 주세요.',
  needEmail: '이메일을 입력해 주세요.',
  badEmail: 'name@example.com 형식으로 입력해 주세요.',
  submit: '대기자 등록',
  sending: '등록 중…',
  confirm: '이 정보를 보내 OpenLIT Cloud 대기자 명단에 등록',
  doneTitle: '등록이 완료됐어요',
  doneBody: '출시되면 선물과 함께 메일로 알려 드릴게요.',
  failed: '전송하지 못했습니다. 다시 시도하거나 다음 주소로 메일을 보내 주세요:',
  close: '닫기',
}

export default words
