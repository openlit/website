/** Words of components/features/scenes/topics-game.tsx. */
const words = {
  name: 'OpenLIT Topic Slash. The arrow keys move the blade, Escape leaves.',
  left: 'misses left',
  hint: 'Swipe the mouse through the questions, or use the arrow keys',
  hintTouch: 'Swipe through the questions',
  goal: 'Slash the questions before they fall. Three or more of one color in a row is a topic found.',
  over: 'Too many got away!',
  brag: (score: string) =>
    `I sliced AI questions like fruit and saved ${score}. Only the spam complained.`,
  spam: 'SPAM',
  spamCut: 'Spam! −2',
  tipSpam: 'Red ones are spam. Don’t cut them',
  tipHot: 'A hot topic! Cut it again and again',
}

export default words
