/** Words of components/features/scenes/experiments-game.tsx. */
const words = {
  name: 'OpenLIT Model Race. Left and right arrows change to a smaller or bigger model, Escape leaves.',
  hint: 'Move over the three models or use ← → to change',
  hintTouch: 'Tap a model to change to it',
  goal: 'Match the model to the road: small for easy, big for steep. Change right on the line for a boost, and stay ahead of the baseline.',
  over: 'The baseline got away!',
  brag: (score: string) =>
    `I swapped AI models mid-race and saved ${score}. The pit crew wants a raise.`,
  lead: 'lead',
  sizes: ['Small', 'Medium', 'Big'],
  baseline: 'baseline',
  perfect: 'Perfect!',
  tooSmall: 'Too small!',
  tooBig: 'Too big, too costly!',
  pass: 'CI passes!',
  fail: 'CI fails!',
  grey: 'Grey road: read the slope',
}

export default words
