/** Words of components/features/scenes/improvements-game.tsx. */
const words = {
  name: 'OpenLIT Leak Patrol. Arrow keys move, Space hammers, Escape leaves.',
  fixed: 'leaks fixed',
  hint: 'Move the mouse and hold to hammer. Or arrow keys and Space',
  hintTouch: 'Drag to a leak and hold to hammer',
  goal: 'Every leak is waste. Patch the costliest first to build your multiplier. Don’t let the tank run dry.',
  over: 'The tank ran dry!',
  brag: (score: string) =>
    `I saved ${score} by hitting budget leaks with a hammer. Don’t tell the plumber.`,
  tank: 'BUDGET LEFT',
  next: 'COSTLIEST LEAK',
  undone: 'It came back!',
  costliest: 'The orange tag is the costliest leak. Keep patching that one for ×5',
  shaky: 'Some fixes don’t hold. Hit a shaking plate once more',
}

export default words
