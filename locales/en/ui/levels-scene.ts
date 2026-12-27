/** Words of components/pricing/levels-scene.tsx. */
const words = {
  levels: ['Self-hosted', 'Free', 'Pro', 'Max', 'Enterprise'],
  say: [
    'Self-hosted: free on my own servers.',
    (zero: string) => `Free: ${zero} to start.`,
    'Pro: more room to grow.',
    'Max: the most headroom.',
    'Enterprise: the whole company!',
  ],
  tracks: (n: string) => `${n} tokens/mo`,
  play: '▶ PLAY',
  playLabel: 'Play Plan Pinball, the pricing game',
}

export default words
