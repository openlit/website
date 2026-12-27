import type en from '../../en/ui/toolkit'

/** Same shape as locales/en/ui/toolkit.ts. */
const words: typeof en = {
  give: ['Repartir skill', 'Repartir prompt', 'Repartir reglas', 'Repartir servidor MCP'],
  spoken: ['La skill', 'El prompt', 'Las reglas', 'La lista de servidores MCP'],
  same: [
    'La misma skill para cada agente.',
    'El mismo prompt para cada agente.',
    'Las mismas reglas para cada agente.',
    'Los mismos servidores MCP para todos.',
  ],
  publish: (v: number) => `Publicar v${v}`,
  handed: (what: string, v: number) => `${what}, v${v}, por MCP a todos los agentes.`,
  published: (v: number) => `v${v} en producción. Agentes al día.`,
  publishedStatus: (v: number) =>
    `v${v} publicada con la etiqueta production. Todos los agentes usan ahora la v${v}.`,
  play: '▶ JUGAR',
  playLabel: 'Jugar a Lanza Herramientas, el juego de Toolkit',
}

export default words
