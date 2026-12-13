import { messages } from './config'

/** The waitlist form's words (components/shell/waitlist-dialog.tsx), in every language. */
export const WAITLIST = messages({
  en: {
    open: 'Join the waitlist',
    title: 'Join the OpenLIT Cloud waitlist',
    body: 'Leave your name and email. We’ll write once, the day OpenLIT Cloud opens.',
    name: 'Name',
    namePlaceholder: 'Ada Lovelace',
    email: 'Work email',
    emailPlaceholder: 'ada@company.com',
    needName: 'Enter your name.',
    needEmail: 'Enter your email.',
    badEmail: 'Enter an email like name@company.com.',
    submit: 'Join the waitlist',
    sending: 'Joining…',
    confirm: 'Send this name and email to join the OpenLIT Cloud waitlist',
    doneTitle: 'You’re on the list',
    doneBody: (email: string) => `We’ll email ${email} the day OpenLIT Cloud opens.`,
    failed: 'That didn’t go through. Try again, or email us at',
    close: 'Close',
  },
  zh: {
    open: '加入候补名单',
    title: '加入 OpenLIT Cloud 候补名单',
    body: '留下你的名字和邮箱。OpenLIT Cloud 开放当天，我们只发一封邮件通知你。',
    name: '名字',
    namePlaceholder: '张三',
    email: '工作邮箱',
    emailPlaceholder: 'zhangsan@company.com',
    needName: '请输入你的名字。',
    needEmail: '请输入你的邮箱。',
    badEmail: '请输入有效的邮箱，例如 name@company.com。',
    submit: '加入候补名单',
    sending: '提交中…',
    confirm: '发送这个名字和邮箱，加入 OpenLIT Cloud 候补名单',
    doneTitle: '你已加入候补名单',
    doneBody: (email: string) => `OpenLIT Cloud 开放当天，我们会发邮件到 ${email}。`,
    failed: '提交没有成功。请重试，或发邮件给我们：',
    close: '关闭',
  },
})

/** Where sign-ups go, and the address people can write to if the form fails. */
export const WAITLIST_INBOX = 'contact@openlit.io'
