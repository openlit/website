import type { GUIDES as En_GUIDES } from '@/data/guides'

/** /es/guides and /es/guides/<slug>. Same shape as data/guides.ts. */
export const GUIDES: typeof En_GUIDES = {
  meta: {
    title: 'Guías de observabilidad de LLM y agentes (2026)',
    description:
      'Guías para elegir plataforma de observabilidad de LLM y agentes de IA en 2026: seguimiento de costos, evaluaciones, autoalojamiento, licencia y precio.',
    keywords: [
      'mejores herramientas de observabilidad de LLM',
      'plataformas de observabilidad de agentes',
      'comparativa de observabilidad de LLM',
      'observabilidad de LLM autoalojada',
    ],
  },
  crumbs: { home: 'Inicio', guides: 'Guías' },
  header: { eyebrow: 'Recursos', title: 'Guías', slugEyebrow: 'Guías' },
  index: {
    h1: 'Guías de compra de observabilidad de LLM y agentes',
    sub: 'Comparativas de plataformas de observabilidad de LLM y de agentes de IA según su licencia, autoalojamiento, seguimiento de costos y evaluaciones.',
    pixel: 'Elige bien',
    allGuides: 'Todas las guías',
    tools: (n: number) => `${n} herramientas comparadas`,
    updated: 'Actualizado',
    categories: {
      label: 'Filtrar por tipo',
      all: 'Todas las guías',
      buyer: 'Guías de compra',
      howto: 'Guías prácticas',
    },
    search: {
      label: 'Buscar en las guías',
      placeholder: 'Buscar guías',
      empty: 'Ninguna guía coincide. Prueba con menos palabras o con otras.',
      clear: 'Borrar la búsqueda',
    },
    howTo: 'Guías prácticas (en inglés)',
    howToLinks: [
      {
        href: '/blogs/monitor-claude-code-usage-and-cost',
        text: 'Cómo supervisar el uso y el costo de Claude Code',
        note: ' (también Codex, Cursor y OpenCode)',
      },
      {
        href: '/blogs/monitor-ollama-with-opentelemetry',
        text: 'Cómo supervisar Ollama',
        note: ' (tokens, latencia y métricas de GPU)',
      },
      {
        href: '/blogs/openlit-openwebui',
        text: 'Supervisión de Open WebUI: uso de tokens, costo y telemetría',
        note: '',
      },
      {
        href: '/blogs/protect-prompt-injection',
        text: 'Protege tus apps de LLM frente a la inyección de prompts',
        note: '',
      },
    ],
  },
  guide: {
    back: 'Volver a las guías',
    eyebrow: 'Guía de compra',
    updated: 'Última actualización',
    by: 'Por el equipo de OpenLIT',
    shortAnswer: 'Respuesta corta',
    glance: 'La lista de un vistazo',
    table: 'Tabla comparativa',
    cols: {
      tool: 'Herramienta',
      license: 'Licencia',
      selfHost: 'Autoalojable',
      pricing: 'Modelo de precios',
    },
    bestFor: 'Ideal para:',
    strengths: 'Puntos fuertes',
    limitations: 'Limitaciones',
    license: 'Licencia:',
    selfHost: 'Autoalojable:',
    website: 'Sitio web',
    vs: (name: string) => `OpenLIT vs ${name}`,
    howToChoose: 'Cómo elegir',
    need: 'Si necesitas',
    pick: 'Elige',
    criteria: 'Criterios de evaluación',
    methodology: (date: string) =>
      `Metodología: comparamos la documentación pública, las licencias y los repositorios de cada herramienta con fecha de ${date}. OpenLIT es nuestro producto. Los precios cambian a menudo, así que no los listamos; consulta el sitio de cada proveedor. ¿Ves un error? Escribe a contact@openlit.io.`,
    faq: 'Preguntas frecuentes',
    related: 'Guías relacionadas',
    allComparisons: 'Todas las comparativas',
  },
}
