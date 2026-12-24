/** Words of components/features/scenes/alerts.tsx. */
const words = {
  raise: 'Raise line',
  lower: 'Lower line',
  spike: 'Cause a spike',
  spikeSoon: 'A spend spike is on its way.',
  lineAt: (v: string) => `Alert line moved to ${v} an hour.`,
  fired: (x: string) => `Alert sent to #ai-cost: checkout spend ${x}x normal.`,
  card: (x: string) => `checkout spend ${x}x normal`,
  grouped: (v: string) => `${v} checks over the line, 1 message`,
  resolved: 'Resolved: spend is back under the line.',
  firing: 'FIRING',
  ok: 'RESOLVED',
  now: 'now',
  app: 'APP',
  spend: 'SPEND',
  line: 'LINE',
  alertAt: (v: string) => `ALERT ${v}`,
  otterFire: 'Spend jumped. One message sent.',
  otterCalm: 'Back under the line.',
}

export default words
