import { messages } from './config'

/** The waitlist form's words (components/shell/waitlist-dialog.tsx), in every language. */
export const WAITLIST = messages({
  en: {
    open: 'Join the waitlist',
    flow: 'Waitlist',
    title: 'Join the OpenLIT Cloud waitlist',
    body: 'One email at launch, with a small gift.',
    name: 'Name',
    namePlaceholder: 'Ada Lovelace',
    email: 'Email',
    emailPlaceholder: 'ada@example.com',
    company: 'Company',
    optional: '(optional)',
    needName: 'Enter your name.',
    needEmail: 'Enter your email.',
    badEmail: 'Enter an email like name@example.com.',
    submit: 'Join the waitlist',
    sending: 'Joining…',
    confirm: 'Send these details to join the OpenLIT Cloud waitlist',
    doneTitle: 'You’re on the list',
    doneBody: 'We’ll email you at launch, gift included.',
    failed: 'That didn’t go through. Try again, or email us at',
    close: 'Close',
  },
  zh: {
    open: '加入候补名单',
    flow: '候补名单',
    title: '加入 OpenLIT Cloud 候补名单',
    body: '上线时发邮件通知你，附小礼物。',
    name: '名字',
    namePlaceholder: '张三',
    email: '邮箱',
    emailPlaceholder: 'zhangsan@example.com',
    company: '公司',
    optional: '（选填）',
    needName: '请输入你的名字。',
    needEmail: '请输入你的邮箱。',
    badEmail: '请输入有效的邮箱，例如 name@example.com。',
    submit: '加入候补名单',
    sending: '提交中…',
    confirm: '发送这些信息，加入 OpenLIT Cloud 候补名单',
    doneTitle: '你已加入候补名单',
    doneBody: '上线时我们会发邮件给你，并附上小礼物。',
    failed: '提交没有成功。请重试，或发邮件给我们：',
    close: '关闭',
  },
})

/** Where sign-ups go, and the address people can write to if the form fails. */
export const WAITLIST_INBOX = 'contact@openlit.io'
