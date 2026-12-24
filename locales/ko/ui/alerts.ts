import type en from '../../en/ui/alerts'

/** Same shape as locales/en/ui/alerts.ts. */
const words: typeof en = {
  raise: '기준선 올리기',
  lower: '기준선 내리기',
  spike: '급증 일으키기',
  spikeSoon: '곧 지출이 급증합니다.',
  lineAt: (v: string) => `알림 기준선을 시간당 ${v}로 옮겼습니다.`,
  fired: (x: string) => `#ai-cost로 알림을 보냈습니다: checkout 지출이 평소의 ${x}배입니다.`,
  card: (x: string) => `checkout 지출, 평소의 ${x}배`,
  grouped: (v: string) => `기준선 초과 ${v}회, 메시지는 1개`,
  resolved: '해결됨: 지출이 기준선 아래로 내려왔습니다.',
  firing: '알림 발생',
  ok: '해결됨',
  now: '방금',
  app: '앱',
  spend: '지출',
  line: '기준선',
  alertAt: (v: string) => `알림 ${v}`,
  otterFire: '지출 급증! 메시지 1개 보냈어요.',
  otterCalm: '기준선 아래로 내려왔어요.',
}

export default words
