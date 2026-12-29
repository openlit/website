/** Words of components/features/scenes/datasets-game.tsx. */
const words = {
  name: 'OpenLIT Pack It. Arrow keys choose and move, Space picks up and packs, Escape leaves.',
  lives: 'lives',
  hint: 'Drag examples off the belt and into the crate',
  hintTouch: 'Drag examples off the belt and into the crate',
  goal: 'Fill a row or a column to pack it. Don’t let a good example reach the bin.',
  over: 'No lives left!',
  brag: (score: string) =>
    `I saved ${score} by packing good examples into a crate. Movers, call me.`,
  version: (v: string) => `${v} saved`,
  broken: 'Cracked examples are bad data. Leave them for the bin',
  sly: 'Bad examples now look like good ones. Watch for the crack',
  spoiled: 'Bad data!',
  lost: 'Good one lost!',
}

export default words
