/** Words of components/features/scenes/gateway.tsx. */
const words = {
  send: 'Send a call',
  again: 'Ask it again',
  takeDown: (p: string) => `Take ${p} down`,
  bringBack: (p: string) => `Bring ${p} back`,
  isDown: (p: string) => `${p} is down.`,
  isUp: (p: string) => `${p} is back up.`,
  spend: 'SPEND',
  saved: 'SAVED',
  cache: 'CACHE',
  cached: (v: string) => `CACHED ${v}`,
  cacheHit: 'Cache hit. Free answer!',
  refused: 'Budget reached. Call refused.',
  reset: 'A new month: the budget resets.',
  allDown: 'Every provider is down!',
  fellBack: (from: string, to: string) => `${from} down. Fell back to ${to}.`,
  another: 'Another call...',
  play: '▶ PLAY',
  playLabel: 'Play Budget Defender',
}

export default words
