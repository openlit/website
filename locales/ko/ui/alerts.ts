import type en from '../../en/ui/alerts'

/** Same shape as locales/en/ui/alerts.ts. */
const words: typeof en = {
  raise: '기준선 올리기',
  lower: '기준선 내리기',
  spike: '급증 일으키기',
  lineAt: (v: string) => `알림 기준선을 시간당 ${v}로 옮겼습니다.`,
  fired: (name: string, x: string) =>
    `#ai-cost로 알림을 보냈습니다: ${name} 지출이 평소의 ${x}배입니다.`,
  card: (x: string) => `평소의 ${x}배`,
  firing: '알림 발생',
  alertAt: (v: string) => `알림 ${v}`,
  otterFire: '기준선을 넘었어요. 메시지 1개 전송.',
  otterDone: '지출이 평소로 돌아왔어요.',
  otterCalm: '지출이 오르고 있어요.',
  play: '▶ 플레이',
  playLabel: '알림 페이지 게임, 급증 두더지 잡기 플레이하기',
}

export default words
