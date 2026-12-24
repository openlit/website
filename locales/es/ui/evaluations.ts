import type en from '../../en/ui/evaluations'

/** Same shape as locales/en/ui/evaluations.ts. */
const words: typeof en = {
  bars: ['Flexible', 'Justo', 'Estricto'],
  next: 'Siguiente respuesta',
  score: 'RELEVANCIA',
  passRate: 'APROBADAS',
  bar: 'MÍNIMO',
  pass: 'PASA',
  fail: 'NO PASA',
  answers: [
    'El reembolso tarda de 5 a 7 días.',
    'Cámbiala en Ajustes > Seguridad.',
    'La tienda abre a las 9.',
    '¿Creo que quizá es azul?',
    '¡Claro! Un poema sobre gatos.',
    'Tu pedido sale el lunes.',
    'Prueba a apagar y encender.',
    'El plan incluye 3 usuarios.',
    'Mira la documentación, supongo.',
    'Sí, funciona con Python 3.12.',
  ],
  stamped: (s: string, ok: boolean, bar: string) =>
    `Puntuación ${s}. ${ok ? 'Pasa' : 'No pasa'} con mínimo ${bar}.`,
  saved: (name: string, v: number, bar: string, p: number, n: number) =>
    `${name}: mínimo ${bar}. Guardado como relevance v${v}. Pasan ${p} de ${n} respuestas recientes.`,
  barSay: (name: string, bar: string) => `${name}: mínimo ${bar}`,
}

export default words
