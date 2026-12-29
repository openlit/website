/** Words of components/features/scenes/gateway-game.tsx. */
const words = {
  name: 'OpenLIT Budget Defender. Arrow keys move, Space shoots, Escape leaves.',
  tokens: 'tokens routed',
  overspent: 'Overspent',
  hint: 'Arrows to move, Space to shoot',
  hintTouch: 'Drag to move',
  goal: 'Shoot the falling calls to cut their cost. Any that land at full price eat your budget.',
  over: 'Over budget!',
  brag: (score: string) => `I shot ${score} off an AI bill with a blaster. The bill started it.`,
  huge: 'HUGE PROMPT',
  down: (p: string) => `${p} is down! Catch the fallback.`,
  up: (p: string) => `${p} is back up.`,
  hugeComes: 'Huge prompt incoming!',
  free: 'Free',
  blocked: 'Blocked',
  powers: {
    cache: 'Cache',
    fallback: 'Fallback',
    routing: 'Smart routing',
    cap: 'Budget cap',
  },
  got: {
    cache: 'Cache hit: repeats are free',
    fallback: 'Fallback: calls rerouted',
    routing: 'Smart routing: triple shot',
    cap: 'Budget cap: next 3 misses blocked',
  },
}

export default words
