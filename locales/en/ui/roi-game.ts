/** Words of components/features/scenes/roi-game.tsx. */
const words = {
  name: 'OpenLIT Tipping Point. Left and right arrows run, Space kicks, Escape leaves.',
  budget: '% budget left',
  hint: 'Move the mouse or use ← → to run. Click or Space to kick',
  hintTouch: 'Drag to run, tap to kick',
  goal: 'Agents eat the budget, and the gems they earn fill it. Run opposite the weight to keep the beam level, or they slide off.',
  over: 'The budget ran out!',
  brag: (score: string) =>
    `I kicked overpaid AI agents off a seesaw and saved ${score}. HR has questions.`,
  lost: 'Agent lost!',
  paid: 'Paid back!',
  poor: 'Red agents cost more than they earn. Kick them off',
  big: 'Bigger agents cost more and earn more. Mind the lean',
}

export default words
