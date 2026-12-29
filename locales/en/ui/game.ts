/** Words every hero game shares: its scoreboard, and its pause and end screens. */
const words = {
  wave: 'Wave',
  saved: 'saved',
  record: 'New best!',
  best: 'Your best',
  paused: 'Paused',
  again: 'Play again',
  resume: 'Keep going',
  exit: 'Leave the game',
  share: {
    button: 'Share',
    menu: 'Share your score',
    copy: 'Copy message',
    more: 'More apps',
    copied: 'Copied',
    notCopied: 'Couldn’t copy',
    /** The message for each place, round the game's own `brag`. */
    message: {
      x: (brag: string) => `${brag} Beat my score:`,
      linkedin: (brag: string) =>
        `Some professional news. ${brag}\n\nIt was a browser game, but it’s going on my CV. Can you beat my score?`,
      reddit: (brag: string) => `${brag} Can anyone beat my score in this browser game?`,
      whatsapp: (brag: string) => `${brag} Bet you can’t beat my score 😏`,
      telegram: (brag: string) => `🕹️ ${brag} Your turn.`,
    },
  },
}

export default words
