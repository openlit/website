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
  /** Each game's name, on its score's card. */
  games: {
    about: 'Gone Fishing',
    alerts: 'Whack-a-Spike',
    bumper: 'Bumper Cars',
    'data-sources': 'Hook-Up',
    datasets: 'Pack It',
    evaluations: 'You Be the Judge',
    experiments: 'Model Race',
    gateway: 'Budget Defender',
    ghost: 'Ghost Hunt',
    improvements: 'Leak Patrol',
    pricing: 'Plan Pinball',
    river: 'River Run',
    roi: 'Tipping Point',
    toolkit: 'Tool Toss',
    topics: 'Topic Slash',
    wreck: 'Wrecking Bot',
  },
  /** What a player says of their score, by game. */
  brag: {
    about: (score: string) =>
      `I went fishing for wasted AI spend and reeled in ${score}. The surprise bill got away.`,
    alerts: (score: string) => `I whacked ${score} of AI spending spikes before finance noticed.`,
    bumper: (score: string) =>
      `I rammed ${score} of AI bills off the road. No insurance claims so far.`,
    'data-sources': (score: string) =>
      `I saved ${score} as an unlicensed data plumber. Mind the puddles.`,
    datasets: (score: string) =>
      `I saved ${score} by packing good examples into a crate. Movers, call me.`,
    evaluations: (score: string) =>
      `I judged AI answers against the clock and saved ${score}. The robots are appealing.`,
    experiments: (score: string) =>
      `I swapped AI models mid-race and saved ${score}. The pit crew wants a raise.`,
    gateway: (score: string) =>
      `I shot ${score} off an AI bill with a blaster. The bill started it.`,
    ghost: (score: string) =>
      `I hunted the ghosts haunting an AI budget and saved ${score}. I fear no invoice.`,
    improvements: (score: string) =>
      `I saved ${score} by hitting budget leaks with a hammer. Don’t tell the plumber.`,
    pricing: (score: string) => `I saved ${score} playing pinball and called it budget planning.`,
    river: (score: string) =>
      `An otter on rocket boosters and I measured ${score} AI tokens. The otter did most of the work.`,
    roi: (score: string) =>
      `I kicked overpaid AI agents off a seesaw and saved ${score}. HR has questions.`,
    toolkit: (score: string) =>
      `I threw tools at AI agents and saved ${score}. They said thank you.`,
    topics: (score: string) =>
      `I sliced AI questions like fruit and saved ${score}. Only the spam complained.`,
    wreck: (score: string) =>
      `I swung a wrecking ball at cost bugs and saved ${score}. They had it coming.`,
  },
  /** A shared score's link: its title, and the line under the score on its card. */
  title: (score: string, game: string) => `${score} in ${game}`,
  challenge: 'Can you beat it?',
  /** Asks for a GitHub star, then again once they've shared. */
  star: 'Star us',
  starNow: 'Now star us!',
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
