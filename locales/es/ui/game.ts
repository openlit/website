import type en from '../../en/ui/game'

/** Same shape as locales/en/ui/game.ts. */
const words: typeof en = {
  wave: 'Oleada',
  saved: 'ahorrados',
  record: '¡Nuevo récord!',
  best: 'Tu récord:',
  paused: 'En pausa',
  again: 'Jugar otra vez',
  resume: 'Seguir',
  exit: 'Salir del juego',
  share: {
    button: 'Compartir',
    menu: 'Comparte tu puntuación',
    copy: 'Copiar mensaje',
    more: 'Más apps',
    copied: 'Copiado',
    notCopied: 'No se pudo copiar',
    message: {
      x: (brag: string) => `${brag} Supera mi puntuación:`,
      linkedin: (brag: string) =>
        `Tengo novedades profesionales. ${brag}\n\nFue en un juego de navegador, pero va directo a mi CV. ¿Puedes superar mi puntuación?`,
      reddit: (brag: string) => `${brag} ¿Alguien supera mi puntuación en este juego de navegador?`,
      whatsapp: (brag: string) => `${brag} A que no superas mi puntuación 😏`,
      telegram: (brag: string) => `🕹️ ${brag} Te toca.`,
    },
  },
}

export default words
