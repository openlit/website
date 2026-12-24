import type en from '../../en/ui/ai-assistant'
import type { Numbers } from 'lib/i18n/numbers'

/** Same shape as locales/en/ui/ai-assistant.ts. */
const words: typeof en = {
  title: 'ASISTENTE OPENLIT',
  hello: 'Pregúntame lo que sea. También lo hago.',
  approve: 'Aprobar',
  approved: 'APROBADO',
  asked: (q: string) => `Preguntaste: ${q}`,
  waiting: 'Nada cambia hasta que lo apruebes.',
  perAnswer: (c: string) => `${c} / RESPUESTA`,
  days: ['Lun', 'Mar', 'Mié', 'Jue'],
  qs: (n: Numbers) => [
    {
      ask: 'Pon un presupuesto a soporte',
      answer: 'support-agent es la mitad del gasto semanal.',
      propose: `¿Alertar si support-agent pasa de ${n.per(n.usd(50), 'day')}?`,
      done: `Alerta activa. Aviso al llegar a ${n.usd(50)}.`,
      made: `Aprobado. Una alerta de presupuesto de ${n.usd(50)} al día vigila ahora support-agent.`,
    },
    {
      ask: '¿Por qué subió el gasto?',
      answer: 'Martes: los reintentos de gpt-4o, x2 en tokens.',
      propose: '¿Añadir a Gasto un panel de reintentos por modelo?',
      done: 'Panel añadido a tu dashboard.',
      made: 'Aprobado. El dashboard Gasto ya tiene un panel de reintentos por modelo.',
    },
    {
      ask: 'Prueba un modelo más barato',
      answer: 'Lo breve de gpt-4o podría ir a gpt-4o-mini.',
      propose: `¿Guardar ${n.int(200)} respuestas y lanzar un experimento?`,
      done: 'Dataset guardado. Ahora, a probarlo.',
      made: `Aprobado. ${n.int(200)} respuestas cortas guardadas como dataset.`,
    },
  ],
}

export default words
