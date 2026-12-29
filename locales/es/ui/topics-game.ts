import type en from '../../en/ui/topics-game'

/** Same shape as locales/en/ui/topics-game.ts. */
const words: typeof en = {
  name: 'Corta Temas de OpenLIT. Las flechas mueven la hoja, Escape para salir.',
  left: 'fallos restantes',
  hint: 'Pasa el ratón por las preguntas o usa las flechas',
  hintTouch: 'Desliza sobre las preguntas',
  goal: 'Corta las preguntas antes de que caigan. Tres o más del mismo color seguidas y encuentras un tema.',
  over: '¡Se escaparon demasiadas!',
  brag: (score: string) =>
    `Corté preguntas de IA como si fueran fruta y ahorré ${score}. Solo se quejó el spam.`,
  spam: 'SPAM',
  spamCut: '¡Spam! −2',
  tipSpam: 'Las rojas son spam. No las cortes',
  tipHot: '¡Un tema caliente! Córtalo una y otra vez',
}

export default words
