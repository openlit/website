import type en from '../../en/ui/ai-assistant'
import type { Numbers } from 'lib/i18n/numbers'

/** Same shape as locales/en/ui/ai-assistant.ts. */
const words: typeof en = {
  play: '▶ JUGAR',
  playLabel: 'Jugar a Robot Demoledor, el juego del Asistente de IA',
  approve: 'Aprobar',
  approved: 'APROBADO',
  waiting: 'Nada cambia hasta que lo apruebes.',
  panels: {
    dashboard: 'DASHBOARD',
    budget: 'PRESUPUESTO',
    evaluation: 'EVALUACIÓN',
    alert: 'ALERTA',
    dataset: 'DATASET',
    experiment: 'EXPERIMENTO',
  },
  asks: (n: Numbers) => [
    {
      ask: '¿Por qué subió el gasto?',
      answer: 'Reintentos el martes. ¿Lo grafico?',
      done: 'Ahora sí lo veo.',
      made: 'Aprobado. El dashboard ya está en su sitio.',
    },
    {
      ask: 'Que soporte no se pase',
      answer: `¿Tope de ${n.per(n.usd(50), 'day')}?`,
      done: 'Se acabaron las sorpresas.',
      made: `Aprobado. El presupuesto de ${n.usd(50)} al día ya está en su sitio.`,
    },
    {
      ask: '¿Qué agente falla más?',
      answer: 'El de pagos. ¿Pongo una alerta?',
      done: 'Me enteraré primero.',
      made: 'Aprobado. La alerta ya está en su sitio.',
    },
    {
      ask: 'Prueba un modelo más barato',
      answer: '¿Un experimento primero?',
      done: 'Que decidan los números.',
      made: 'Aprobado. El experimento ya está en su sitio.',
    },
  ],
}

export default words
