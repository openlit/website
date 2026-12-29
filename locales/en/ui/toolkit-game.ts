/** Words of components/features/scenes/toolkit-game.tsx. */
const words = {
  name: 'OpenLIT Tool Toss. Up and down pick a shelf, Space throws, left swaps tools, right publishes, Escape leaves.',
  lives: 'lives',
  hint: 'Click a shelf to throw your tool, or use ↑ ↓ and Space',
  hintTouch: 'Tap a shelf to throw your tool',
  goal: 'Give each agent the tool it shows, before it reaches the bench. Tap the tools to swap.',
  over: 'The agents reached the bench!',
  brag: (score: string) => `I threw tools at AI agents and saved ${score}. They said thank you.`,
  hand: 'IN HAND',
  swap: '⇅ SWAP',
  publish: 'PUBLISH',
  published: (v: string) => `${v} is live for everyone!`,
  ready: 'Publish is ready: every agent gets its tools at once',
  four: 'A fourth tool: MCP servers',
  two: 'Big agents need two tools',
  fast: 'Some agents are in a hurry',
  reached: 'Too late!',
}

export default words
