import { sentence, type Competitor, type CompetitorCopy } from '@/data/comparisons'

/**
 * The /compare pages in Spanish (/es/compare/<slug>), keyed by slug. Same
 * shape and same facts as data/comparisons.ts: every category and feature row
 * in the same order. Product and company names stay as they are.
 */

/** Rows several comparisons share. */
const ROWS = {
  license: 'Licencia',
  selfHost: 'Autoalojable',
  cloud: 'Nube gestionada',
  freeSelf: 'Edición autoalojada gratuita',
  tokens: 'Seguimiento del uso de tokens',
  cost: 'Costo por solicitud',
  runCost: 'Costo por ejecución de agente',
  roi: 'ROI por agente (costo frente al valor del resultado)',
  savings: 'Ahorros ordenados por importe',
  pricing: 'Precios de modelos personalizados',
  latency: 'Métricas de latencia / p95',
  logging: 'Registro de prompts y respuestas',
  sdk60:
    'Instrumentación automática con el SDK para más de 60 LLM, frameworks y bases de datos vectoriales',
  broad: 'Instrumentación automática de muchos LLM y frameworks',
  stores: 'Funciona con los almacenes que ya tienes (ClickHouse, Tempo, Prometheus, Loki)',
  gateway: 'Gateway con presupuestos, caché y proveedores de respaldo',
  prompts: 'Gestión de prompts (versionado)',
  evals: 'Evaluaciones',
  judge: 'Evaluaciones (LLM como juez)',
  agentView: 'Grafo del agente y vista de conversación',
  experiments: 'Experimentos y datasets',
  orgs: 'Gestión de organizaciones',
  grafana: 'Importación de dashboards de Grafana',
}

const PER_TRACE = 'Por traza'
const CLOUD_ENT = 'Cloud y Enterprise'
const WAITLIST = 'Lista de espera'
const PRESETS = '42 plantillas'
const PROPRIETARY = 'Propietaria'
const READ_STORES =
  'Quieres leer la telemetría que ya guardas en ClickHouse, Tempo, Prometheus o Loki'

export const COMPETITOR_WORDS: Record<string, CompetitorCopy> = {
  'openlit-vs-langfuse': {
    name: 'Langfuse',
    tagline: 'OpenLIT vs Langfuse',
    description:
      'OpenLIT vs Langfuse: ambos se autoalojan gratis. OpenLIT añade costo y ROI por agente, gateway, guardrails y experimentos. Compara y decide cuál elegir.',
    heroHeadline: 'OpenLIT vs Langfuse: una alternativa a Langfuse que muestra el ROI por agente',
    heroSubheadline:
      'Ambos trazan apps de LLM, ejecutan evaluaciones y se autoalojan gratis. Langfuse se centra en las trazas, los prompts y la anotación. OpenLIT pone precio a cada ejecución de agente, la vincula con el resultado que entregó y muestra el ROI por agente, con gateway, evaluaciones, experimentos y datasets incluidos. Aquí tienes una comparativa detallada.',
    features: [
      {
        category: 'Costo y ROI',
        features: [
          { name: ROWS.cost, openlit: true, competitor: true },
          { name: ROWS.runCost, openlit: true, competitor: PER_TRACE },
          { name: ROWS.roi, openlit: true, competitor: false },
          { name: ROWS.savings, openlit: CLOUD_ENT, competitor: false },
          { name: ROWS.pricing, openlit: true, competitor: false },
        ],
      },
      {
        category: 'Despliegue',
        features: [
          {
            name: ROWS.license,
            openlit: 'Apache 2.0',
            competitor: 'MIT (núcleo) + EE (enterprise)',
          },
          { name: ROWS.selfHost, openlit: true, competitor: true },
          { name: ROWS.cloud, openlit: WAITLIST, competitor: true },
          { name: ROWS.stores, openlit: true, competitor: false },
        ],
      },
      {
        category: 'Trazas',
        features: [
          { name: ROWS.tokens, openlit: true, competitor: true },
          { name: ROWS.latency, openlit: true, competitor: true },
          { name: ROWS.logging, openlit: true, competitor: true },
          { name: 'Compatible con streaming', openlit: true, competitor: true },
          {
            name: ROWS.sdk60,
            openlit: true,
            competitor: 'Depende de SDK de terceros o de instrumentación manual',
          },
        ],
      },
      {
        category: 'Gateway',
        features: [
          { name: ROWS.gateway, openlit: true, competitor: false },
          { name: 'Guardrails', openlit: 'En el Gateway', competitor: false },
        ],
      },
      {
        category: 'Calidad',
        features: [
          { name: ROWS.prompts, openlit: true, competitor: true },
          { name: ROWS.evals, openlit: PRESETS, competitor: true },
          { name: ROWS.experiments, openlit: true, competitor: true },
        ],
      },
      {
        category: 'Equipos',
        features: [
          { name: ROWS.orgs, openlit: true, competitor: true },
          { name: ROWS.grafana, openlit: true, competitor: false },
        ],
      },
    ],
    summary: {
      chooseOpenlit: [
        'Necesitas el costo de cada ejecución y el ROI de cada agente, no solo el costo por traza',
        'Quieres leer la telemetría donde ya está: ClickHouse, Tempo, Prometheus o Loki',
        'Quieres un gateway con presupuestos, caché, proveedores de respaldo y guardrails junto a tus trazas',
        'Quieres evaluaciones, experimentos y datasets en la edición autoalojada gratuita',
      ],
      chooseCompetitor: [
        'Quieres una nube gestionada en la que registrarte hoy (OpenLIT Cloud tiene lista de espera)',
        'Tu flujo de trabajo principal gira en torno a la anotación humana, el etiquetado y los ciclos de feedback',
      ],
    },
  },
  'openlit-vs-helicone': {
    name: 'Helicone',
    tagline: 'OpenLIT vs Helicone',
    description:
      'OpenLIT vs Helicone: una alternativa a Helicone con costo y ROI por agente, evaluaciones y experimentos. Con SDK, autoalojable gratis y sin proxy.',
    heroHeadline:
      'OpenLIT vs Helicone: una alternativa a Helicone que pone precio a cada ejecución de agente',
    heroSubheadline:
      'Helicone es un gateway que registra las solicitudes a su paso. OpenLIT pone precio a cada llamada y a cada ejecución de agente desde su SDK, su propio gateway o los almacenes que ya tienes, y vincula cada ejecución con su resultado para mostrar el ROI por agente. Aquí tienes una comparativa detallada.',
    features: [
      {
        category: 'Despliegue',
        features: [
          { name: ROWS.license, openlit: 'Apache 2.0', competitor: 'Apache 2.0' },
          { name: ROWS.selfHost, openlit: true, competitor: true },
          { name: 'Funciona sin proxy', openlit: true, competitor: false },
          { name: 'Instrumentación con SDK', openlit: true, competitor: false },
          { name: ROWS.stores, openlit: true, competitor: false },
        ],
      },
      {
        category: 'Costo y ROI',
        features: [
          { name: ROWS.cost, openlit: true, competitor: true },
          { name: ROWS.runCost, openlit: true, competitor: 'Por solicitud o sesión' },
          { name: ROWS.roi, openlit: true, competitor: false },
          { name: ROWS.savings, openlit: CLOUD_ENT, competitor: false },
          { name: ROWS.pricing, openlit: true, competitor: false },
        ],
      },
      {
        category: 'Trazas',
        features: [
          { name: ROWS.tokens, openlit: true, competitor: true },
          { name: ROWS.latency, openlit: true, competitor: true },
          { name: ROWS.logging, openlit: true, competitor: true },
          {
            name: ROWS.sdk60,
            openlit: true,
            competitor: 'Solo endpoints compatibles con OpenAI',
          },
        ],
      },
      {
        category: 'Gateway',
        features: [
          {
            name: 'Gateway compatible con OpenAI y Anthropic',
            openlit: true,
            competitor: true,
          },
          { name: 'Caché de solicitudes', openlit: true, competitor: true },
          { name: 'Límites de uso y gestión de claves', openlit: true, competitor: true },
        ],
      },
      {
        category: 'Calidad',
        features: [
          { name: ROWS.prompts, openlit: true, competitor: true },
          { name: ROWS.evals, openlit: PRESETS, competitor: 'Básicas' },
        ],
      },
      {
        category: 'Equipos',
        features: [
          { name: ROWS.orgs, openlit: true, competitor: true },
          { name: ROWS.grafana, openlit: true, competitor: false },
        ],
      },
    ],
    summary: {
      chooseOpenlit: [
        'Necesitas el costo por ejecución y el ROI por agente, no solo el costo por solicitud',
        'Quieres medir las llamadas sin pasarlas todas por un proxy',
        'Usas API que no son compatibles con OpenAI (SDK nativo de Anthropic, Bedrock, Vertex AI, etc.)',
        'Quieres evaluaciones, experimentos y datasets junto a tus datos de costo',
        READ_STORES,
      ],
      chooseCompetitor: [
        'Solo necesitas un gateway que registre solicitudes y se configure cambiando la URL base del proveedor',
        'Tu equipo ya envía su tráfico a través de Helicone',
        'Quieres un gateway alojado en lugar de gestionar uno propio',
      ],
    },
  },
  'openlit-vs-langsmith': {
    name: 'LangSmith',
    tagline: 'OpenLIT vs LangSmith',
    description:
      'OpenLIT vs LangSmith: una alternativa autoalojada con licencia Apache 2.0. Compara trazas, costo y ROI por agente, evaluaciones, prompts, precios y dependencia.',
    heroHeadline:
      'OpenLIT vs LangSmith: una alternativa autoalojada a LangSmith con ROI por agente',
    heroSubheadline:
      'LangSmith es la plataforma propietaria de trazas y evaluación de LangChain. OpenLIT funciona con cualquier framework o proveedor, se autoaloja gratis bajo Apache 2.0 y muestra lo que cuesta y lo que aporta cada ejecución de agente. Aquí tienes una comparativa detallada.',
    features: [
      {
        category: 'Despliegue',
        features: [
          { name: ROWS.license, openlit: 'Apache 2.0', competitor: PROPRIETARY },
          { name: ROWS.selfHost, openlit: true, competitor: 'Solo con el plan Enterprise' },
          {
            name: 'Independiente del framework',
            openlit: true,
            competitor: 'Nativo de LangChain; otros con SDK',
          },
          { name: ROWS.stores, openlit: true, competitor: false },
        ],
      },
      {
        category: 'Costo y ROI',
        features: [
          { name: ROWS.cost, openlit: true, competitor: true },
          { name: ROWS.runCost, openlit: true, competitor: PER_TRACE },
          { name: ROWS.roi, openlit: true, competitor: false },
          { name: ROWS.savings, openlit: CLOUD_ENT, competitor: false },
          { name: ROWS.pricing, openlit: true, competitor: false },
        ],
      },
      {
        category: 'Trazas',
        features: [
          { name: ROWS.tokens, openlit: true, competitor: true },
          { name: ROWS.latency, openlit: true, competitor: true },
          { name: ROWS.logging, openlit: true, competitor: true },
          {
            name: ROWS.sdk60,
            openlit: true,
            competitor: 'Sobre todo con wrappers de LangChain',
          },
        ],
      },
      {
        category: 'Calidad',
        features: [
          { name: ROWS.prompts, openlit: true, competitor: true },
          { name: ROWS.evals, openlit: PRESETS, competitor: true },
          {
            name: 'Playground de prompts',
            openlit: 'Hasta 4 modelos en paralelo',
            competitor: true,
          },
          { name: 'Gestión de datasets para evaluaciones', openlit: true, competitor: true },
          { name: ROWS.gateway, openlit: true, competitor: false },
        ],
      },
      {
        category: 'Precios',
        features: [
          {
            name: 'Nivel gratuito',
            openlit: 'Trazas sin límite (autoalojado)',
            competitor: '5,000 trazas al mes',
          },
          { name: 'Sin tarjeta de crédito para empezar', openlit: true, competitor: false },
          { name: ROWS.freeSelf, openlit: true, competitor: false },
          {
            name: 'Propiedad de los datos',
            openlit: 'Total (autoalojado)',
            competitor: 'Nube de LangChain',
          },
        ],
      },
    ],
    summary: {
      chooseOpenlit: [
        'No usas LangChain y quieres trazas que funcionen con cualquier framework o proveedor',
        'Necesitas autoalojar por privacidad, cumplimiento normativo o control de costos sin un plan Enterprise',
        'Necesitas el costo por ejecución y el ROI por agente para mostrar a finanzas lo que aporta tu IA',
        'Quieres trazas sin límite en tu propia infraestructura y sin costo de licencia',
        READ_STORES,
      ],
      chooseCompetitor: [
        'Tus agentes están hechos con LangChain o LangGraph y quieres trazas que el propio framework configure por ti',
        'Quieres el playground de prompts y los datasets de LangSmith para tus apps de LangChain',
        'Quieres un servicio gestionado en la nube en lugar de operar la plataforma tú mismo',
      ],
    },
  },
  'openlit-vs-datadog': {
    name: 'Datadog LLM Observability',
    tagline: 'OpenLIT vs Datadog LLM Observability',
    description:
      'OpenLIT vs Datadog LLM Observability: precio de cada ejecución, ROI por agente, evaluaciones y guardrails. Autoalojable gratis bajo Apache 2.0. Cuál elegir.',
    heroHeadline:
      'OpenLIT vs Datadog: una alternativa a Datadog LLM Observability con ROI por agente',
    heroSubheadline:
      'Datadog es una plataforma de observabilidad general; su supervisión de LLM es un complemento de pago que requiere tener Datadog. OpenLIT está hecho para el costo y el ROI de la IA: pone precio a cada ejecución de agente, muestra el ROI por agente y se autoaloja gratis. Aquí tienes una comparativa detallada.',
    features: [
      {
        category: 'Despliegue',
        features: [
          { name: ROWS.license, openlit: 'Apache 2.0', competitor: PROPRIETARY },
          { name: ROWS.selfHost, openlit: true, competitor: false },
          {
            name: 'Hecho específicamente para el costo y el ROI de la IA',
            openlit: true,
            competitor: false,
          },
          { name: ROWS.freeSelf, openlit: true, competitor: false },
          { name: ROWS.stores, openlit: true, competitor: false },
        ],
      },
      {
        category: 'Costo y ROI',
        features: [
          { name: ROWS.cost, openlit: true, competitor: true },
          { name: ROWS.runCost, openlit: true, competitor: PER_TRACE },
          { name: ROWS.roi, openlit: true, competitor: false },
          { name: ROWS.savings, openlit: CLOUD_ENT, competitor: false },
          { name: ROWS.pricing, openlit: true, competitor: false },
        ],
      },
      {
        category: 'Trazas',
        features: [
          { name: ROWS.tokens, openlit: true, competitor: true },
          { name: ROWS.latency, openlit: true, competitor: true },
          { name: ROWS.logging, openlit: true, competitor: true },
          {
            name: ROWS.sdk60,
            openlit: true,
            competitor: 'Compatibilidad nativa con pocos proveedores de LLM',
          },
        ],
      },
      {
        category: 'Calidad y control',
        features: [
          { name: ROWS.prompts, openlit: true, competitor: false },
          { name: ROWS.evals, openlit: PRESETS, competitor: 'Básicas (LLM como juez)' },
          { name: ROWS.gateway, openlit: true, competitor: false },
          {
            name: 'Dashboards de costo de IA listos para usar',
            openlit: true,
            competitor: 'Requiere configuración o un complemento',
          },
          {
            name: 'Observabilidad unificada de infraestructura + APM + LLM',
            openlit: false,
            competitor: true,
          },
        ],
      },
      {
        category: 'Precios',
        features: [
          { name: 'Gratis en tus servidores', openlit: true, competitor: false },
          { name: 'Sin tarifas de agente por host', openlit: true, competitor: false },
          { name: 'Sin cobro por uso (autoalojado)', openlit: true, competitor: false },
          {
            name: 'Costo de la observabilidad de LLM',
            openlit: '$0 (autoalojado)',
            competitor: 'Complemento de pago por uso, además de la suscripción a Datadog',
          },
        ],
      },
    ],
    summary: {
      chooseOpenlit: [
        'Quieres el costo y el ROI de la IA por agente sin pagar una plataforma de APM general',
        'Necesitas autoalojar por privacidad, cumplimiento normativo o para evitar tarifas por host y por uso',
        'Quieres prompts, evaluaciones, experimentos y un gateway en el mismo producto que tus datos de costo',
        'Quieres una plataforma Apache 2.0 que puedas operar y conservar sin contrato con un proveedor',
        READ_STORES,
      ],
      chooseCompetitor: [
        'Ya pagas Datadog y quieres las trazas de LLM en la misma cuenta que tu APM, tus logs y tu infraestructura',
        'Necesitas un proveedor en la nube con SOC 2, HIPAA y un contrato de soporte',
        'Quieres alertas unificadas de LLM, APM, infraestructura y logs en una plataforma que ya tienes',
      ],
    },
  },
  'openlit-vs-arize-phoenix': {
    name: 'Arize Phoenix',
    tagline: 'OpenLIT vs Arize Phoenix',
    description:
      'OpenLIT vs Arize Phoenix: una alternativa Apache 2.0 a Phoenix con trazas autoalojadas, costo y ROI por agente, evaluaciones, prompts, guardrails y gateway.',
    heroHeadline: 'OpenLIT vs Arize Phoenix: una alternativa a Phoenix con costo y ROI por agente',
    heroSubheadline:
      'Ambos trazan apps de LLM, ejecutan evaluaciones y se autoalojan. OpenLIT es Apache 2.0, pone precio a cada ejecución de agente, muestra el ROI por agente y añade gateway, experimentos y datasets. Phoenix se centra en las trazas de OpenInference y los flujos de evaluación bajo Elastic License 2.0. Aquí tienes una comparativa detallada.',
    features: [
      {
        category: 'Despliegue',
        features: [
          { name: ROWS.license, openlit: 'Apache 2.0', competitor: 'Elastic License 2.0' },
          { name: ROWS.selfHost, openlit: true, competitor: true },
          { name: ROWS.cloud, openlit: WAITLIST, competitor: true },
          { name: ROWS.stores, openlit: true, competitor: false },
        ],
      },
      {
        category: 'Costo y ROI',
        features: [
          { name: ROWS.cost, openlit: true, competitor: true },
          { name: ROWS.runCost, openlit: true, competitor: PER_TRACE },
          { name: ROWS.roi, openlit: true, competitor: false },
          { name: ROWS.savings, openlit: CLOUD_ENT, competitor: false },
        ],
      },
      {
        category: 'Trazas',
        features: [
          { name: ROWS.tokens, openlit: true, competitor: true },
          { name: ROWS.latency, openlit: true, competitor: true },
          { name: ROWS.logging, openlit: true, competitor: true },
          { name: ROWS.broad, openlit: true, competitor: true },
          { name: ROWS.agentView, openlit: true, competitor: 'A través de las trazas' },
        ],
      },
      {
        category: 'Calidad',
        features: [
          {
            name: ROWS.prompts,
            openlit: true,
            competitor: 'Orientada a evaluaciones y playground',
          },
          { name: ROWS.judge, openlit: true, competitor: true },
          { name: ROWS.experiments, openlit: true, competitor: true },
          { name: ROWS.gateway, openlit: true, competitor: false },
        ],
      },
    ],
    summary: {
      chooseOpenlit: [
        'Necesitas Apache 2.0 en lugar de Elastic License 2.0 por cumplimiento normativo o redistribución',
        'Necesitas el costo por ejecución y el ROI por agente, no solo trazas y puntuaciones',
        'Quieres un gateway con presupuestos, caché y guardrails en el mismo producto',
        READ_STORES,
      ],
      chooseCompetitor: [
        'Tu equipo legal acepta Elastic License 2.0 y quieres las herramientas de trazas y evaluación de Phoenix',
        'Tus flujos de trabajo giran en torno a OpenInference y los notebooks o experimentos de evaluación de Phoenix',
        'Ya usas Arize para supervisar modelos de ML',
      ],
    },
  },
  'openlit-vs-comet-opik': {
    name: 'Comet Opik',
    tagline: 'OpenLIT vs Comet Opik',
    description:
      'OpenLIT vs Comet Opik: dos plataformas de agentes Apache 2.0. OpenLIT añade costo y ROI por agente, y presupuestos, caché y guardrails en su gateway.',
    heroHeadline: 'OpenLIT vs Comet Opik: una alternativa a Opik con costo y ROI por agente',
    heroSubheadline:
      'Opik es un proyecto Apache 2.0 de trazas y evaluación de LLM creado por Comet, la empresa de seguimiento de experimentos de ML. OpenLIT también es Apache 2.0 y autoalojable, y se centra en el costo por ejecución y el ROI por agente, con un gateway que aplica presupuestos, caché y guardrails. Aquí tienes una comparativa detallada.',
    features: [
      {
        category: 'Despliegue',
        features: [
          { name: ROWS.license, openlit: 'Apache 2.0', competitor: 'Apache 2.0' },
          { name: ROWS.selfHost, openlit: true, competitor: true },
          { name: ROWS.cloud, openlit: WAITLIST, competitor: true },
          { name: ROWS.stores, openlit: true, competitor: false },
        ],
      },
      {
        category: 'Costo y ROI',
        features: [
          { name: ROWS.cost, openlit: true, competitor: true },
          { name: ROWS.runCost, openlit: true, competitor: PER_TRACE },
          { name: ROWS.roi, openlit: true, competitor: false },
          { name: ROWS.savings, openlit: CLOUD_ENT, competitor: false },
        ],
      },
      {
        category: 'Trazas',
        features: [
          { name: ROWS.tokens, openlit: true, competitor: true },
          { name: ROWS.latency, openlit: true, competitor: true },
          { name: ROWS.logging, openlit: true, competitor: true },
          { name: ROWS.broad, openlit: true, competitor: true },
          {
            name: ROWS.agentView,
            openlit: true,
            competitor: 'A través de trazas y experimentos',
          },
        ],
      },
      {
        category: 'Calidad',
        features: [
          { name: ROWS.prompts, openlit: true, competitor: true },
          { name: ROWS.judge, openlit: true, competitor: true },
          { name: ROWS.experiments, openlit: true, competitor: true },
        ],
      },
      {
        category: 'Equipos',
        features: [{ name: ROWS.grafana, openlit: true, competitor: false }],
      },
    ],
    summary: {
      chooseOpenlit: [
        'Necesitas el costo por ejecución y el ROI por agente junto a tus trazas y evaluaciones',
        'Quieres un gateway con presupuestos, caché, proveedores de respaldo y guardrails en el mismo producto',
        READ_STORES,
        'Quieres tus dashboards de Grafana junto a tus datos de costo de IA',
      ],
      chooseCompetitor: [
        'Ya usas Comet ML para el seguimiento de experimentos y quieres las evaluaciones de Opik en la misma cuenta',
        'Lo que más necesitas son trazas y evaluación, sin informes de costo y ROI',
      ],
    },
  },
  'openlit-vs-braintrust': {
    name: 'Braintrust',
    tagline: 'OpenLIT vs Braintrust',
    description:
      'OpenLIT vs Braintrust: una alternativa a Braintrust para evaluar agentes, experimentar y seguir costos, con ROI por agente. Apache 2.0 y autoalojable gratis.',
    heroHeadline:
      'OpenLIT vs Braintrust: una alternativa autoalojada a Braintrust con ROI por agente',
    heroSubheadline:
      'Braintrust es un producto gestionado para prompts, datasets y experimentos de evaluación. OpenLIT es una plataforma Apache 2.0 que autoalojas gratis, con evaluaciones, experimentos, datasets y prompts junto al costo de cada ejecución y el ROI de cada agente. Aquí tienes una comparativa detallada.',
    features: [
      {
        category: 'Despliegue',
        features: [
          {
            name: ROWS.license,
            openlit: 'Apache 2.0',
            competitor: 'Comercial / prioriza la nube',
          },
          { name: ROWS.selfHost, openlit: true, competitor: 'Limitado / comercial' },
          { name: ROWS.freeSelf, openlit: true, competitor: false },
          { name: ROWS.stores, openlit: true, competitor: false },
        ],
      },
      {
        category: 'Costo y ROI',
        features: [
          { name: ROWS.cost, openlit: true, competitor: true },
          { name: ROWS.runCost, openlit: true, competitor: PER_TRACE },
          { name: ROWS.roi, openlit: true, competitor: false },
          { name: ROWS.savings, openlit: CLOUD_ENT, competitor: false },
        ],
      },
      {
        category: 'Trazas',
        features: [
          { name: ROWS.tokens, openlit: true, competitor: true },
          { name: ROWS.latency, openlit: true, competitor: true },
          { name: ROWS.logging, openlit: true, competitor: true },
          { name: ROWS.broad, openlit: true, competitor: 'Con SDK / integraciones' },
        ],
      },
      {
        category: 'Calidad',
        features: [
          { name: ROWS.prompts, openlit: true, competitor: true },
          { name: ROWS.judge, openlit: true, competitor: true },
          { name: 'Datasets y experimentos', openlit: true, competitor: true },
        ],
      },
      {
        category: 'Precios y datos',
        features: [
          { name: 'Gratis en tus servidores', openlit: true, competitor: false },
          {
            name: 'Datos en tu propia infraestructura',
            openlit: 'Total (autoalojado)',
            competitor: 'En la nube por defecto',
          },
        ],
      },
    ],
    summary: {
      chooseOpenlit: [
        'Necesitas una solución Apache 2.0 autoalojada por cumplimiento normativo o control de costos',
        'Quieres evaluaciones y experimentos junto al costo de cada ejecución y el ROI de cada agente',
        'Quieres un gateway con presupuestos, caché y guardrails en el mismo producto',
        'Quieres uso autoalojado sin límite y sin precios SaaS por traza',
      ],
      chooseCompetitor: [
        'Quieres un producto gestionado en la nube para experimentos de evaluación y datasets',
        'El autoalojamiento y una licencia permisiva no son requisitos',
      ],
    },
  },
  'openlit-vs-openllmetry': {
    name: 'OpenLLMetry',
    tagline: 'OpenLIT vs OpenLLMetry',
    description:
      'OpenLIT vs OpenLLMetry: OpenLLMetry es una librería de instrumentación; OpenLIT, una plataforma autoalojada con costo y ROI por agente, trazas y evaluaciones.',
    heroHeadline:
      'OpenLIT vs OpenLLMetry: una plataforma completa, no solo una librería de instrumentación',
    heroSubheadline:
      'OpenLLMetry (de Traceloop) es una librería de instrumentación que envía trazas de LLM a un backend que operas tú. OpenLIT es una plataforma autoalojada completa: pone precio a cada ejecución de agente, muestra el ROI por agente e incluye interfaz, evaluaciones, experimentos, prompts y gateway. También recibe las trazas que envía OpenLLMetry. Aquí tienes una comparativa detallada.',
    features: [
      {
        category: 'Qué es',
        features: [
          {
            name: 'Categoría',
            openlit: 'Plataforma de costo y ROI de la IA + SDK',
            competitor: 'Librería de instrumentación',
          },
          { name: ROWS.license, openlit: 'Apache 2.0', competitor: 'Apache 2.0 (SDK)' },
          {
            name: 'Interfaz de producto autoalojada',
            openlit: true,
            competitor: false,
          },
          {
            name: 'Requiere un backend aparte',
            openlit: 'Opcional (incluye su propio almacén)',
            competitor: true,
          },
        ],
      },
      {
        category: 'Trazas',
        features: [
          {
            name: 'Instrumentación automática de llamadas a LLM',
            openlit: true,
            competitor: true,
          },
          { name: 'Atributos de tokens / costo en los spans', openlit: true, competitor: true },
          { name: 'Interfaz de trazas integrada', openlit: true, competitor: false },
          { name: 'Dashboards integrados', openlit: true, competitor: false },
        ],
      },
      {
        category: 'Funciones de la plataforma',
        features: [
          { name: ROWS.runCost, openlit: true, competitor: false },
          { name: ROWS.roi, openlit: true, competitor: false },
          { name: ROWS.judge, openlit: true, competitor: false },
          { name: ROWS.prompts, openlit: true, competitor: false },
          { name: ROWS.gateway, openlit: true, competitor: false },
        ],
      },
      {
        category: 'Interoperabilidad',
        features: [
          {
            name: 'Puede enviar trazas a OpenLIT',
            openlit: 'No aplica (es la plataforma)',
            competitor: true,
          },
          { name: ROWS.stores, openlit: true, competitor: 'Envía a tu backend' },
        ],
      },
    ],
    summary: {
      chooseOpenlit: [
        'Quieres una interfaz autoalojada para trazas, costos, evaluaciones y prompts, no solo un SDK',
        'Necesitas el costo por ejecución y el ROI por agente desde el primer momento',
        'Prefieres una sola plataforma Apache 2.0 que incluya la instrumentación y el backend',
        'Quieres llevar a OpenLIT las trazas de OpenLLMetry o de otra instrumentación',
      ],
      chooseCompetitor: [
        'Solo necesitas una librería de instrumentación y ya tienes un backend de trazas',
        'Quieres usar la instrumentación de Traceloop/OpenLLMetry como estándar en todos tus servicios',
        'No necesitas una interfaz para prompts, evaluaciones o costos',
      ],
    },
  },
}

/** The questions under a comparison. `license` is the comparison's license row. */
export function COMPARE_FAQ(
  c: Competitor,
  license?: Competitor['features'][number]['features'][number]
) {
  const name = c.name
  const text = (v: boolean | string) =>
    v === true ? 'licencia permisiva' : v === false ? 'propietaria' : v
  const faq = [
    {
      question: `¿Qué diferencia hay entre OpenLIT y ${name}?`,
      answer: c.heroSubheadline.replace(/\s*Aquí tienes una comparativa detallada\.?$/, '').trim(),
    },
    {
      question: `¿Cuándo conviene elegir OpenLIT en lugar de ${name}?`,
      answer: `Elige OpenLIT si: ${c.summary.chooseOpenlit.map(sentence).join('; ')}.`,
    },
    {
      question: `¿Cuándo conviene elegir ${name} en lugar de OpenLIT?`,
      answer: `Elige ${name} si: ${c.summary.chooseCompetitor.map(sentence).join('; ')}.`,
    },
  ]
  if (license) {
    faq.push({
      question: `¿Qué licencia usa ${name}?`,
      answer: `${name}: ${text(license.competitor)}. ${c.openSourceUrl ? `Código: ${c.openSourceUrl}. ` : ''}OpenLIT: ${text(license.openlit)}, autoalojable gratis. Código: https://github.com/openlit/openlit.`,
    })
  }
  return faq
}
