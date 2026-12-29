import type en from '../../en/ui/cf-team'

/** Same shape as locales/en/ui/cf-team.ts. */
const words: typeof en = {
  cells: [
    {
      title: 'Costo por ejecución',
      body: 'Cada llamada con su precio al centavo, por modelo, agente, equipo y cliente.',
    },
    {
      title: 'Valor por resultado',
      body: 'Vincula cada ejecución con lo que logró: un ticket cerrado, una hora ahorrada, una venta que avanza.',
    },
    {
      title: 'ROI por agente',
      body: 'Gasto frente a valor en cada agente, para saber cuáles son rentables.',
    },
    {
      title: 'Antes de la IA y con ella',
      body: 'Compara lo que costaba una tarea hecha por personas con lo que cuesta hecha con IA.',
    },
    {
      title: 'Dónde ahorrar',
      body: 'Modelos más baratos con las mismas respuestas, caché, bucles sin control: localizados y con su precio.',
    },
    {
      title: 'Presupuestos y alertas',
      body: 'Un presupuesto para cada agente o equipo, y un aviso antes de que se pase.',
    },
    {
      title: 'Informes fiables para finanzas',
      body: 'ROI mensual por equipo y agente, listo para revisar el presupuesto.',
    },
    {
      title: 'Tus datos siguen siendo tuyos',
      body: 'Alójalo en tus servidores o léelos donde ya están. Nada sale de tu infraestructura.',
    },
  ],
  steps: [
    '1. un agente se ejecuta',
    '2. ponemos precio',
    '3. lo unimos a un resultado',
    '4. ROI por agente',
  ],
  bring: 'Tú pones',
  data: 'Tus datos.',
  dataBody: 'Donde ya se guardan tus llamadas de IA. Sin mover ni reescribir nada:',
  sdk: 'O una línea del SDK de OpenLIT',
}

export default words
