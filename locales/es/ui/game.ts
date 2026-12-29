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
  games: {
    about: 'De pesca',
    alerts: 'Aplasta Picos',
    bumper: 'Autos de Choque',
    'data-sources': 'Conecta Tubos',
    datasets: 'A Empacar',
    evaluations: 'Tú Eres el Juez',
    experiments: 'Carrera de Modelos',
    gateway: 'Defensor del presupuesto',
    ghost: 'Caza Fantasmas',
    improvements: 'Patrulla de fugas',
    pricing: 'Pinball de planes',
    river: 'Juego del río',
    roi: 'Punto de equilibrio',
    toolkit: 'Lanza Herramientas',
    topics: 'Corta Temas',
    wreck: 'Robot Demoledor',
  },
  brag: {
    about: (score: string) =>
      `Salí a pescar gasto de IA desperdiciado y saqué ${score}. La factura sorpresa se me escapó.`,
    alerts: (score: string) =>
      `Aplasté ${score} en picos de gasto de IA antes de que finanzas se diera cuenta.`,
    bumper: (score: string) =>
      `Saqué ${score} en facturas de IA de la pista a topetazos. El seguro aún no ha llamado.`,
    'data-sources': (score: string) =>
      `Ahorré ${score} como plomero de datos sin licencia. Cuidado con los charcos.`,
    datasets: (score: string) =>
      `Ahorré ${score} empacando buenos ejemplos en una caja. Empresas de mudanzas, llámenme.`,
    evaluations: (score: string) =>
      `Juzgué respuestas de IA contrarreloj y ahorré ${score}. Los robots van a apelar.`,
    experiments: (score: string) =>
      `Cambié de modelo de IA en plena carrera y ahorré ${score}. Los mecánicos piden un aumento.`,
    gateway: (score: string) => `Le quité ${score} a una factura de IA a disparos. Empezó ella.`,
    ghost: (score: string) =>
      `Cacé a los fantasmas de un presupuesto de IA y ahorré ${score}. Ya no me asusta ninguna factura.`,
    improvements: (score: string) =>
      `Ahorré ${score} tapando fugas del presupuesto a martillazos. No se lo digan al plomero.`,
    pricing: (score: string) =>
      `Ahorré ${score} jugando al pinball y lo llamé planificar el presupuesto.`,
    river: (score: string) =>
      `Una nutria con cohetes y yo medimos ${score} tokens de IA. Casi todo lo hizo la nutria.`,
    roi: (score: string) =>
      `Tiré de un subibaja a agentes de IA que cobraban de más y ahorré ${score}. Recursos Humanos quiere hablar conmigo.`,
    toolkit: (score: string) =>
      `Les lancé herramientas a unos agentes de IA y ahorré ${score}. Me dieron las gracias.`,
    topics: (score: string) =>
      `Corté preguntas de IA como si fueran fruta y ahorré ${score}. Solo se quejó el spam.`,
    wreck: (score: string) =>
      `Ahorré ${score} lanzando una bola de demolición contra los bichos del gasto. Se lo buscaron.`,
  },
  title: (score: string, game: string) => `${score} en ${game}`,
  challenge: '¿Puedes superarlo?',
  star: 'Dar estrella',
  starNow: '¡Ahora, una estrella!',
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
