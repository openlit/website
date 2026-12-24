import type en from '../../en/ui/ui'

/** Same shape as locales/en/ui/ui.ts. */
const words: typeof en = {
  docs: 'Docs',
  howItWorks: 'Cómo funciona',
  atAGlance: 'De un vistazo',
  whatsInside: 'Qué incluye',
  questions: 'Preguntas',
  worksWellWith: 'Combina bien con',
  allFeatures: 'Todas las funciones',
  waitlistBlock: 'Únete a la lista de espera de OpenLIT Cloud',
  showAnswer: 'Mostrar respuesta',
  hideAnswer: 'Ocultar respuesta',
  answer: 'Respuesta',
  measures: 'Qué mide OpenLIT',
  playScene: 'Juega con la escena',
  agentConfirm: (what: string) => `Un agente de IA quiere: ${what}. ¿Lo permites?`,
}

export default words
