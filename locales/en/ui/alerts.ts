/** Words of components/features/scenes/alerts.tsx. */
const words = {
  raise: 'Raise line',
  lower: 'Lower line',
  spike: 'Cause a spike',
  lineAt: (v: string) => `Alert line moved to ${v} an hour.`,
  fired: (name: string, x: string) => `Alert sent to #ai-cost: ${name} spend ${x}x normal.`,
  card: (x: string) => `${x}x normal`,
  firing: 'FIRING',
  alertAt: (v: string) => `ALERT ${v}`,
  otterFire: 'It crossed the line. One message sent.',
  otterDone: 'Spend is back to normal.',
  otterCalm: 'Spend is climbing.',
  play: '▶ PLAY',
  playLabel: 'Play Whack-a-Spike, the Alerts game',
}

export default words
