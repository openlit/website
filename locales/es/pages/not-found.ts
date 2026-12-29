import type { NOT_FOUND as En_NOT_FOUND } from '@/data/not-found'
import { HOME_DEFINITION } from './home'

/** The 404 page under /es. Same shape as data/not-found.ts. */
export const NOT_FOUND: typeof En_NOT_FOUND = {
  metaTitle: 'Página no encontrada | OpenLIT',
  eyebrow: '404 · Página no encontrada',
  title: { before: 'Esta página ', marked: 'no existe' },
  body: {
    before: 'No encontramos ',
    fallback: 'esa página',
    after:
      '. Puede que se haya movido o que tenga otro nombre. Busca en el sitio o sigue por una de las páginas de abajo.',
  },
  search: 'Buscar en el sitio',
  home: 'Volver al inicio',
  popular: 'Páginas populares',
  site: {
    home: { label: 'Inicio', description: 'Qué es OpenLIT y cómo funciona' },
    pricing: { label: 'Precios', description: 'Autoalojado gratis, Enterprise y Cloud' },
    compare: { label: 'Comparar', description: 'OpenLIT vs Langfuse, LangSmith y otros' },
    blogs: { label: 'Blog', description: 'Guías y análisis a fondo (en inglés)' },
    videos: { label: 'Videos', description: 'Demos, charlas y Shorts (en inglés)' },
  },
  productTitle: 'Qué puedes hacer con OpenLIT',
  definition: HOME_DEFINITION,
  product: {
    observability: {
      label: 'Observabilidad de agentes',
      description:
        'Trazas con el costo de cada llamada a LLM, herramienta, llamada MCP y paso del agente',
    },
    evals: {
      label: 'Evaluaciones',
      description: 'Con un LLM como juez, por código y con opiniones de personas',
    },
    guardrails: {
      label: 'Guardrails',
      description: 'Detectan inyección de prompts y temas sensibles, y limitan los temas',
    },
    prompts: {
      label: 'Prompt Hub',
      description: 'Prompts versionados con variables, cargados en tiempo de ejecución',
    },
    vault: {
      label: 'Vault',
      description: 'Almacenamiento cifrado de claves de API de LLM y secretos',
    },
    gpu: {
      label: 'Supervisión de GPU',
      description: 'Métricas de GPU NVIDIA, AMD e Intel junto a tus llamadas de IA',
    },
  },
  start: {
    title: 'Empieza a trazar con dos líneas',
    body: 'Aloja OpenLIT con Docker y luego instrumenta tu app con el SDK.',
    quickstart: 'Inicio rápido',
  },
}
