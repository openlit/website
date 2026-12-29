import { titleThatFits, type BestGuideCopy, type GuideToolCopy } from '@/data/best-guides'

/**
 * The buyer's guides in Spanish (/es/guides/<slug>), and the alternatives
 * table on /es/compare/<slug>. Same facts as data/best-guides.ts; product,
 * company and model names stay as they are.
 */

const PHOENIX: GuideToolCopy = {
  bestFor: 'Trazas y evaluaciones en notebooks, con opción de pasar a Arize AX',
  license: 'Elastic License 2.0 (código fuente disponible)',
  selfHost: 'Sí',
  pricing: 'Autoalojado gratis; Arize AX es comercial',
  summary:
    'Arize Phoenix es una herramienta de observabilidad y evaluación de IA de Arize, construida sobre la instrumentación OpenInference. Arize AX es la plataforma comercial para empresas.',
  strengths: [
    'Evaluaciones y experimentos',
    'Funciona en notebooks para flujos de ciencia de datos',
    'Posibilidad de pasar a la plataforma comercial Arize AX',
  ],
  limitations: [
    'Elastic License 2.0 no está aprobada por la OSI, algo que importa a algunos equipos legales',
    'Sin supervisión de GPU ni gestión de secretos integradas',
  ],
}

/** Keyed by GuideTool.name. */
export const GUIDE_TOOL_WORDS: Record<string, GuideToolCopy> = {
  OpenLIT: {
    bestFor: 'Costo por ejecución y ROI por agente, autoalojado gratis',
    license: 'Apache 2.0',
    selfHost: 'Sí (Docker Compose). Gratis.',
    pricing: 'Autoalojado gratis; licencia Enterprise; Cloud en lista de espera',
    summary:
      'OpenLIT es una plataforma de costo y ROI de la IA. Pone precio a cada llamada a LLM y a cada ejecución de agente, vincula cada ejecución con el resultado que entregó para mostrar el ROI por agente y señala dónde puedes ahorrar. Las trazas, los dashboards, el gateway, las evaluaciones, los experimentos, los datasets y los prompts versionados vienen en la edición autoalojada gratuita. Las alertas, los hallazgos de ahorro y el asistente de IA vienen con OpenLIT Cloud y Enterprise.',
    strengths: [
      'Costo por ejecución y ROI por agente, no solo costo por solicitud',
      'Lee ClickHouse, Grafana Tempo, Prometheus y Loki donde ya están tus datos, sin mover nada',
      'Gateway con endpoints compatibles con OpenAI y Anthropic, proveedores de respaldo, presupuestos, caché y guardrails',
      'Evaluaciones con 42 plantillas, experimentos con hasta cuatro modelos y datasets versionados en la edición gratuita',
      'Apache 2.0 sin cobro por traza; cada función está en la API y disponible como herramienta MCP',
    ],
    limitations: [
      'OpenLIT Cloud está en lista de espera; hoy hay que autoalojarlo',
      'Las alertas, los hallazgos de ahorro y el asistente de IA requieren Cloud o Enterprise',
    ],
  },
  Langfuse: {
    bestFor: 'Trazas, gestión de prompts y evaluaciones con licencia MIT y nube gestionada',
    license: 'Núcleo MIT + funciones enterprise comerciales',
    selfHost: 'Sí',
    pricing: 'Autoalojado gratis; nube y funciones enterprise de pago',
    summary:
      'Langfuse es una plataforma de ingeniería de LLM, con licencia MIT en su núcleo, que cubre trazas, gestión de prompts, datasets y evaluaciones, con opciones autoalojada y en la nube.',
    strengths: [
      'Muchas integraciones con frameworks',
      'Gestión de prompts, datasets y colas de anotación',
      'Nube gestionada disponible',
    ],
    limitations: [
      'Algunas funciones enterprise tienen licencia comercial',
      'Sin supervisión de GPU ni de infraestructura',
    ],
  },
  'Arize Phoenix': PHOENIX,
  // The agent guide lists Phoenix under this name.
  'Arize (Phoenix and AX)': PHOENIX,
  LangSmith: {
    bestFor: 'Equipos que desarrollan con LangChain y LangGraph',
    license: 'Propietaria',
    selfHost: 'Solo con el plan Enterprise',
    pricing: 'SaaS con nivel gratuito; autoalojamiento en Enterprise',
    summary:
      'LangSmith es la plataforma comercial de observabilidad y evaluación de LangChain, con trazas integradas para agentes de LangChain y LangGraph.',
    strengths: [
      'Trazas integradas en LangChain y LangGraph',
      'Trazas, datasets y evaluaciones',
      'SaaS gestionado, sin infraestructura que operar',
    ],
    limitations: [
      'Código cerrado; autoalojarlo requiere un contrato enterprise',
      'Otros frameworks requieren configurar el SDK a mano',
    ],
  },
  'Comet Opik': {
    bestFor: 'Trazas y evaluaciones Apache 2.0 del equipo de Comet ML',
    license: 'Apache 2.0',
    selfHost: 'Sí',
    pricing: 'Autoalojado gratis; nube gestionada de Comet',
    summary:
      'Opik es una plataforma Apache 2.0 de evaluación y trazas de LLM creada por Comet, con despliegues autoalojados y en la nube.',
    strengths: [
      'Licencia Apache 2.0',
      'Evaluaciones, experimentos y datasets',
      'Encaja con equipos que ya usan Comet para seguir experimentos de ML',
    ],
    limitations: [
      'Supervisión limitada de infraestructura y GPU',
      'Guarda las trazas en su propio backend',
    ],
  },
  Braintrust: {
    bestFor: 'Experimentos de evaluación y puntuación en un producto gestionado',
    license: 'Propietaria',
    selfHost: 'Opciones híbridas / enterprise',
    pricing: 'SaaS gestionado con cobro por uso',
    summary:
      'Braintrust es una plataforma comercial de evaluación y observabilidad de IA construida en torno a experimentos, puntuaciones y un playground de prompts.',
    strengths: [
      'Evaluaciones, puntuación y comparación de experimentos',
      'Playground de prompts',
      'SaaS gestionado',
    ],
    limitations: [
      'Código cerrado y centrado en la nube',
      'El cobro por uso puede crecer con el volumen de trazas',
    ],
  },
  Helicone: {
    bestFor:
      'Registro de solicitudes y seguimiento de costos mediante proxy, con solo cambiar la URL base',
    license: 'Apache 2.0',
    selfHost: 'Sí',
    pricing: 'Autoalojado gratis; nube gestionada',
    summary:
      'Helicone es una herramienta Apache 2.0 de observabilidad de LLM y gateway de IA que registra las solicitudes actuando como proxy entre tu app y el proveedor del modelo.',
    strengths: [
      'Se configura en una línea, cambiando la URL base del proveedor',
      'Registro de solicitudes, caché y seguimiento de costos en el gateway',
    ],
    limitations: [
      'El proxy está en la ruta de cada solicitud',
      'Visibilidad limitada del interior de agentes de varios pasos, llamadas a herramientas y bases de datos vectoriales',
    ],
  },
  'Datadog LLM Observability': {
    bestFor: 'Equipos que ya pagan Datadog APM',
    license: 'SaaS propietario',
    selfHost: 'No',
    pricing: 'Complemento con cobro por uso sobre una suscripción a Datadog',
    summary:
      'Datadog LLM Observability amplía Datadog APM a las trazas de LLM y agentes, para que la telemetría de LLM esté junto a la supervisión de infraestructura y aplicaciones que ya existe.',
    strengths: [
      'Trazas de LLM correlacionadas con los datos existentes de APM, logs e infraestructura',
      'SSO, cumplimiento de SOC 2 e HIPAA, y contratos de soporte',
    ],
    limitations: ['No se puede autoalojar', 'El costo crece con el volumen que envías'],
  },
  MLflow: {
    bestFor: 'Equipos que ya usan MLflow o Databricks',
    license: 'Apache 2.0',
    selfHost: 'Sí (gestionado en Databricks)',
    pricing: 'Gratis; gestionado en Databricks',
    summary:
      'MLflow es la plataforma Apache 2.0 para el ciclo de vida del ML. MLflow Tracing y sus funciones de evaluación de IA generativa suman observabilidad de LLM y agentes a la misma herramienta que se usa para experimentos y registro de modelos.',
    strengths: [
      'Apache 2.0',
      'Una sola herramienta para experimentos de ML clásico y de IA generativa',
      'Opción gestionada en Databricks',
    ],
    limitations: [
      'La observabilidad de LLM es solo una parte de una plataforma de ML más amplia',
      'Sin supervisión de GPU, guardrails ni gestión de secretos para apps de LLM',
    ],
  },
  'OpenLLMetry (Traceloop)': {
    bestFor: 'Instrumentación que envías a un backend de trazas que ya tienes',
    license: 'Apache 2.0 (SDK)',
    selfHost: 'Solo el SDK; la plataforma de Traceloop es comercial',
    pricing: 'SDK gratis; la plataforma de Traceloop es comercial',
    summary:
      'OpenLLMetry es un conjunto Apache 2.0 de instrumentaciones para proveedores y frameworks de LLM, mantenido por Traceloop. Es una librería de instrumentación, no una plataforma completa.',
    strengths: ['Instrumentación basada en estándares', 'Funciona con muchos backends de trazas'],
    limitations: [
      'Sin interfaz, evaluaciones, gestión de prompts ni almacenamiento propios; necesitas un backend',
      'Las funciones de la plataforma de Traceloop son comerciales',
    ],
  },
  'Maxim AI': {
    bestFor: 'Simulación y evaluación de agentes antes de publicarlos',
    license: 'Propietaria',
    selfHost: 'Opciones enterprise',
    pricing: 'SaaS comercial; opciones enterprise',
    summary:
      'Maxim AI es una plataforma comercial que combina simulación de agentes, evaluación y observabilidad en producción.',
    strengths: [
      'Simulación de agentes para probarlos antes de publicarlos',
      'Evaluación y observabilidad en un solo producto',
    ],
    limitations: ['Código cerrado', 'Sin opción autoalojada gratuita'],
  },
  Galileo: {
    bestFor: 'Métricas de evaluación y guardrails en tiempo de ejecución',
    license: 'Propietaria',
    selfHost: 'Opciones enterprise',
    pricing: 'Comercial; venta a empresas',
    summary:
      'Galileo es una plataforma comercial de fiabilidad de IA centrada en métricas de evaluación, observabilidad de agentes y guardrails en tiempo de ejecución.',
    strengths: ['Métricas de evaluación para agentes', 'Guardrails en tiempo de ejecución'],
    limitations: ['Código cerrado', 'Precios a través de ventas'],
  },
  AgentOps: {
    bestFor: 'Reproducción de sesiones para frameworks de agentes',
    license: 'MIT (SDK)',
    selfHost: 'Limitado',
    pricing: 'SaaS sobre todo en la nube; SDK con licencia MIT',
    summary:
      'AgentOps es una herramienta de supervisión de agentes con reproducción de sesiones, seguimiento de costos e integraciones con frameworks de agentes como CrewAI y AutoGen.',
    strengths: [
      'Reproducción de sesiones pensada para agentes',
      'Configuración rápida con los frameworks de agentes habituales',
    ],
    limitations: [
      'Se centra en la reproducción de sesiones, no en evaluaciones ni en un gateway',
      'Sobre todo en la nube',
    ],
  },
}

const COMMON_CRITERIA: BestGuideCopy['criteria'] = [
  {
    name: 'Profundidad de las trazas de agentes',
    detail:
      '¿Captura la trayectoria completa (llamadas a LLM, llamadas a herramientas, solicitudes MCP, recuperación y subagentes) o solo solicitudes sueltas al modelo?',
  },
  {
    name: 'Costo por ejecución y ROI',
    detail:
      'Costo por solicitud, usuario, modelo y ejecución de agente, con precios de modelos personalizados. Algunas herramientas también vinculan cada ejecución con el valor de su resultado, para que veas el ROI por agente.',
  },
  {
    name: 'Evaluaciones',
    detail:
      'LLM como juez, comprobaciones por código y revisión humana sobre trazas de producción, además de evaluaciones offline que puedes ejecutar en CI.',
  },
  {
    name: 'Compatibilidad con tus almacenes',
    detail:
      '¿Puede leer la telemetría donde ya está o hay que mover cada traza a su propio almacenamiento? Leer los datos en su sitio evita migraciones y una segunda copia.',
  },
  {
    name: 'Licencia y autoalojamiento',
    detail:
      'Una licencia permisiva (Apache 2.0, MIT) frente a código fuente disponible o cerrado. Importa para la residencia de los datos y los equipos regulados.',
  },
  {
    name: 'Gestión de prompts y guardrails',
    detail:
      'Prompts versionados que puedes revertir sin volver a desplegar, y controles en tiempo de ejecución contra inyección de prompts, datos personales (PII) y respuestas inseguras.',
  },
]

/** Keyed by guide slug. */
export const GUIDE_WORDS: Record<string, BestGuideCopy> = {
  'best-llm-observability-tools': {
    name: 'Las 10 principales plataformas de observabilidad de LLM',
    title: 'Las 10 mejores plataformas de observabilidad de LLM en 2026',
    description:
      'Las 10 principales plataformas de observabilidad de LLM en 2026 según costos, evaluaciones y autoalojamiento: OpenLIT, Langfuse, Phoenix, LangSmith y más.',
    keywords: [
      'mejores plataformas de observabilidad de LLM',
      'mejores herramientas de observabilidad de LLM',
      'plataforma de observabilidad de LLM',
      'herramientas de observabilidad de LLM 2026',
      'herramientas para monitorear LLM',
      'herramientas de trazas para LLM',
      'observabilidad de LLM autoalojada',
      'alternativas a Langfuse',
      'alternativas a LangSmith',
    ],
    shortAnswer:
      'Las principales plataformas de observabilidad de LLM en 2026 son OpenLIT, Langfuse, Arize Phoenix, LangSmith, Comet Opik, Braintrust, Helicone, Datadog LLM Observability, MLflow y OpenLLMetry. Si buscas una plataforma gratuita y autoalojada, elige OpenLIT o Langfuse; elige OpenLIT si necesitas el costo por ejecución y el ROI por agente. Para equipos de LangChain, LangSmith. Para flujos gestionados que priorizan la evaluación, Braintrust. Para equipos que ya usan Datadog APM, Datadog LLM Observability.',
    intro: [
      'La observabilidad de LLM consiste en trazar, medir y evaluar aplicaciones de LLM en producción: prompts y respuestas, uso de tokens y costo, latencia, errores y calidad de las respuestas. A medida que las apps pasan de prompts sueltos a agentes de varios pasos, también tiene que cubrir las llamadas a herramientas, la recuperación, la ejecución completa del agente y lo que costó cada ejecución frente a lo que entregó.',
      'Esta lista cubre las diez plataformas que más aparecen en entornos de LLM en producción. OpenLIT es nuestro producto, así que va en primer lugar; cada entrada incluye puntos fuertes y limitaciones con honestidad, y la tabla comparativa aplica los mismos criterios a todas las herramientas.',
    ],
    criteria: COMMON_CRITERIA,
    howToChoose: [
      {
        need: 'Gratis, autoalojada y con licencia permisiva',
        pick: 'OpenLIT (Apache 2.0) o Langfuse (núcleo MIT)',
      },
      { need: 'Desarrollar con LangChain o LangGraph', pick: 'LangSmith' },
      { need: 'Un SaaS gestionado que priorice la evaluación', pick: 'Braintrust' },
      { need: 'Seguir con Datadog como estándar', pick: 'Datadog LLM Observability' },
      { need: 'Costo por ejecución y ROI por agente', pick: 'OpenLIT' },
      { need: 'Registro mediante proxy, configurado en una línea', pick: 'Helicone' },
      { need: 'Seguir con MLflow o Databricks', pick: 'MLflow' },
      {
        need: 'Solo instrumentación para un backend de trazas que ya tienes',
        pick: 'OpenLLMetry o el SDK de OpenLIT',
      },
    ],
    faq: [
      {
        question: '¿Cuáles son las 10 principales plataformas de observabilidad de LLM?',
        answer:
          'OpenLIT, Langfuse, Arize Phoenix, LangSmith, Comet Opik, Braintrust, Helicone, Datadog LLM Observability, MLflow y OpenLLMetry (Traceloop). La elección depende de la licencia, del alojamiento y de si necesitas trazas de agentes, evaluaciones o costo y ROI por agente.',
      },
      {
        question: '¿Cuál es la mejor plataforma gratuita y autoalojada de observabilidad de LLM?',
        answer:
          'OpenLIT y Langfuse se autoalojan gratis, con trazas, evaluaciones y gestión de prompts. OpenLIT es Apache 2.0, pone precio a cada ejecución de agente, muestra el ROI por agente y añade gateway, experimentos y datasets. Langfuse (núcleo MIT) también ofrece una nube gestionada. Arize Phoenix tiene el código fuente disponible bajo Elastic License 2.0.',
      },
      {
        question: '¿En qué se diferencian la observabilidad de LLM y el APM?',
        answer:
          'El APM sigue la latencia de los servicios, los errores y la infraestructura. La observabilidad de LLM añade señales propias de los modelos: prompts y respuestas, uso de tokens, costo por solicitud, puntuaciones de calidad y trayectorias de llamadas a herramientas. Una plataforma de costo y ROI de la IA como OpenLIT va un paso más allá y vincula cada ejecución con el valor de su resultado.',
      },
      {
        question:
          '¿Qué herramientas de observabilidad de LLM muestran el costo por ejecución y el ROI?',
        answer:
          'La mayoría de las herramientas de esta lista muestran el costo por solicitud o por traza. OpenLIT pone precio a cada ejecución de agente sumando sus llamadas a modelos y herramientas, la vincula con el resultado que entregó y muestra el ROI por agente, equipo y cliente.',
      },
      {
        question: '¿Hay alguna plataforma gratuita de observabilidad de LLM?',
        answer:
          'Sí. OpenLIT autoalojado es gratis bajo Apache 2.0, sin cobro por traza. Langfuse, Comet Opik, Helicone y MLflow también tienen versiones autoalojadas gratuitas.',
      },
    ],
  },
  'best-ai-agent-observability-platforms': {
    name: 'Mejores plataformas de observabilidad de agentes de IA',
    title: 'Mejores plataformas de observabilidad de agentes de IA en 2026',
    description:
      'Las mejores plataformas de observabilidad de agentes de IA en 2026 para trazar herramientas, MCP y varios pasos, y ver el costo de cada ejecución.',
    keywords: [
      'plataforma de observabilidad de agentes',
      'mejor plataforma de observabilidad de agentes',
      'observabilidad de agentes de IA',
      'herramientas para monitorear agentes de IA',
      'herramientas de observabilidad de agentes 2026',
      'observabilidad de agentes de programación',
      'observabilidad de MCP',
      'trazas de agentes de IA',
      'observabilidad multiagente',
    ],
    shortAnswer:
      'Las mejores plataformas de observabilidad de agentes de IA en 2026 son OpenLIT, LangSmith, Langfuse, Arize (Phoenix y AX), Braintrust, Maxim AI, Datadog, Comet Opik, Galileo y AgentOps. OpenLIT es la elección cuando necesitas saber lo que cuesta cada ejecución y lo que aporta cada agente, autoalojado gratis; también pone precio a agentes de programación como Claude Code y Codex. LangSmith encaja con equipos de LangGraph, Braintrust y Maxim con equipos que priorizan la evaluación, y Datadog con empresas que ya usan Datadog APM.',
    intro: [
      'La observabilidad de agentes va más allá de registrar llamadas sueltas a LLM. Una plataforma de observabilidad de agentes traza la ejecución completa: cada llamada a un modelo, llamada a una herramienta, solicitud MCP, paso de recuperación y subagente, con su costo, su latencia y un resultado que puedes evaluar. Así descubres dónde un agente entró en bucle, eligió la herramienta equivocada o se quedó sin contexto, y si valió lo que costó.',
      'Estas son diez plataformas que los equipos usan para observar agentes de IA en producción, comparadas con los mismos criterios. OpenLIT es nuestro producto y va en primer lugar; indicamos puntos fuertes y limitaciones de todas las herramientas, incluida OpenLIT.',
    ],
    criteria: [
      {
        name: 'Trazas de la trayectoria',
        detail:
          'Spans anidados para cada llamada a LLM, llamada a herramienta, solicitud MCP, recuperación y subagente de una ejecución, no solo solicitudes de primer nivel.',
      },
      {
        name: 'Cobertura de frameworks',
        detail:
          'Instrumentación automática de LangGraph, CrewAI, OpenAI Agents SDK, Google ADK, Agno, deepagents y servidores MCP.',
      },
      {
        name: 'Supervisión de agentes de programación',
        detail:
          'Sesiones, llamadas a herramientas, tokens y costo de Claude Code, Codex, Cursor y agentes de programación similares.',
      },
      {
        name: 'Evaluación de agentes',
        detail:
          'Evaluación de la trayectoria y del resultado con un LLM como juez sobre ejecuciones reales, además de evaluaciones de regresión en CI.',
      },
      {
        name: 'Costo y ROI por ejecución',
        detail:
          'El costo de cada ejecución, sumando sus llamadas a modelos y herramientas, y el valor del resultado que entregó, para que veas el ROI por agente.',
      },
      {
        name: 'Guardrails y control',
        detail:
          'Controles en tiempo de ejecución contra inyección de prompts, datos personales (PII) y uso inseguro de herramientas, con cambios de prompts y reglas que no exigen volver a desplegar.',
      },
    ],
    howToChoose: [
      {
        need: 'Autoalojamiento con cualquier framework de agentes',
        pick: 'OpenLIT o Langfuse',
      },
      { need: 'Costo por ejecución y ROI por agente', pick: 'OpenLIT' },
      { need: 'Agentes hechos con LangGraph', pick: 'LangSmith' },
      { need: 'Simular agentes antes de publicarlos', pick: 'Maxim AI' },
      { need: 'Un flujo gestionado que priorice la evaluación', pick: 'Braintrust' },
      {
        need: 'Correlacionar agentes con tu APM actual',
        pick: 'Datadog, u OpenLIT leyendo el Tempo, Prometheus o Loki que ya tienes',
      },
    ],
    faq: [
      {
        question: '¿Cuál es la mejor plataforma de observabilidad de agentes?',
        answer:
          'Si buscas una plataforma autoalojada que además muestre lo que cuesta y lo que aporta cada agente, OpenLIT es la que mejor encaja: traza llamadas a LLM, llamadas a herramientas, MCP y ejecuciones de varios pasos, pone precio a cada ejecución, muestra el ROI por agente, evalúa agentes y aplica guardrails en su gateway. LangSmith es la que mejor encaja con equipos de LangGraph, Braintrust con equipos que priorizan la evaluación y Datadog con equipos que ya usan Datadog APM.',
      },
      {
        question: '¿Qué es la observabilidad de agentes?',
        answer:
          'La observabilidad de agentes consiste en trazar y supervisar la ejecución completa de un agente (llamadas a LLM, llamadas a herramientas, solicitudes MCP, recuperación, subagentes, costo, latencia y resultados) para descubrir por qué falló y corregirlo.',
      },
      {
        question: '¿En qué se diferencia la observabilidad de agentes de la de LLM?',
        answer:
          'La observabilidad de LLM se centra en llamadas sueltas al modelo: prompts, tokens, latencia y costo. La observabilidad de agentes cubre la trayectoria a lo largo de muchas llamadas y herramientas, y evalúa si el agente llegó al resultado correcto.',
      },
      {
        question: '¿Cómo superviso el uso de Claude Code o Codex?',
        answer:
          'OpenLIT lee la telemetría que Claude Code y Codex ya emiten y pone precio a cada sesión, llamada a herramienta y token, para que veas cuánto gasta cada usuario. Guía paso a paso (en inglés): https://openlit.io/blogs/monitor-claude-code-usage-and-cost.',
      },
      {
        question: '¿Hay alguna plataforma gratuita y autoalojada de observabilidad de agentes?',
        answer:
          'Sí. OpenLIT (Apache 2.0) y Langfuse (núcleo MIT) se autoalojan gratis. Arize Phoenix tiene el código fuente disponible bajo Elastic License 2.0 y Comet Opik es Apache 2.0.',
      },
    ],
    tools: {
      OpenLIT: {
        bestFor: 'Costo y ROI de agentes, con trazas para cualquier framework, autoalojado gratis',
      },
    },
  },
  'best-self-hosted-llm-observability-tools': {
    name: 'Mejores herramientas autoalojadas de observabilidad de LLM',
    title: 'Mejores herramientas autoalojadas de observabilidad de LLM en 2026',
    description:
      'Las mejores herramientas autoalojadas de observabilidad de LLM en 2026 según licencia, despliegue y costos: OpenLIT, Langfuse, Arize Phoenix, Opik y MLflow.',
    keywords: [
      'observabilidad de LLM autoalojada',
      'mejores herramientas autoalojadas de observabilidad de LLM',
      'monitoreo de LLM on-premise',
      'observabilidad de agentes autoalojada',
      'observabilidad de LLM Apache 2.0',
      'observabilidad de LLM gratis',
      'alternativa a Langfuse',
    ],
    shortAnswer:
      'Las mejores herramientas autoalojadas de observabilidad de LLM en 2026 son OpenLIT (Apache 2.0), Langfuse (núcleo MIT), Arize Phoenix (Elastic License 2.0), Comet Opik (Apache 2.0), MLflow (Apache 2.0), Helicone (Apache 2.0) y OpenLLMetry (instrumentación Apache 2.0). OpenLIT es la opción Apache 2.0 con costo por ejecución, ROI por agente, gateway, evaluaciones, experimentos y prompts en una sola plataforma autoalojada.',
    intro: [
      'La observabilidad de LLM autoalojada mantiene los prompts, las respuestas y las trazas en tu propia infraestructura, evita el cobro por traza y te deja libertad para cambiar de proveedor más adelante. La licencia importa: Apache 2.0 y MIT están aprobadas por la OSI, mientras que Elastic License 2.0 ofrece el código fuente con restricciones.',
      'Esta guía cubre las herramientas permisivas y con código fuente disponible que los equipos autoalojan hoy. OpenLIT es nuestro producto y va en primer lugar; aplicamos a cada herramienta los mismos criterios y contamos sus limitaciones con honestidad.',
    ],
    criteria: COMMON_CRITERIA,
    howToChoose: [
      {
        need: 'Una licencia estrictamente aprobada por la OSI (Apache 2.0)',
        pick: 'OpenLIT, Opik o MLflow',
      },
      { need: 'Una nube gestionada con núcleo MIT', pick: 'Langfuse' },
      { need: 'Costo por ejecución y ROI por agente', pick: 'OpenLIT' },
      {
        need: 'Leer el ClickHouse, Tempo, Prometheus o Loki que ya tienes',
        pick: 'OpenLIT',
      },
      {
        need: 'Solo instrumentación, con tu backend de trazas actual',
        pick: 'OpenLLMetry o el SDK de OpenLIT',
      },
    ],
    faq: [
      {
        question: '¿Cuál es la mejor herramienta autoalojada de observabilidad de LLM?',
        answer:
          'OpenLIT es Apache 2.0: pone precio a cada ejecución de agente, muestra el ROI por agente e incluye trazas, un gateway con guardrails, evaluaciones, experimentos, datasets y gestión de prompts. Langfuse tiene licencia MIT en su núcleo y también ofrece una nube gestionada.',
      },
      {
        question: '¿Qué licencia usa Arize Phoenix?',
        answer:
          'Phoenix tiene el código fuente disponible bajo Elastic License 2.0, que no es una licencia aprobada por la OSI. OpenLIT, Opik y MLflow son Apache 2.0.',
      },
      {
        question: '¿Puedo autoalojar gratis la observabilidad de LLM?',
        answer:
          'Sí. OpenLIT se autoaloja gratis con Docker Compose (OpenLIT, Postgres y ClickHouse, si quieres que OpenLIT guarde la telemetría), sin clave de licencia ni cobro por traza.',
      },
      {
        question:
          '¿Qué herramienta autoalojada de observabilidad de LLM funciona con los almacenes que ya tengo?',
        answer:
          'OpenLIT lee ClickHouse, Grafana Tempo, Prometheus y Loki donde están, así que no se mueve nada. Langfuse, Phoenix y Opik guardan las trazas en su propio almacenamiento.',
      },
    ],
  },
}

/** Keyed by compare slug (ALTERNATIVES_ROUNDUP in data/best-guides.ts). */
export const ALTERNATIVES_ROUNDUP_LABEL: Record<string, string> = {
  'openlit-vs-langfuse': 'Las mejores alternativas a Langfuse (en inglés)',
}

/** <title> of a comparison: the first of these that fits. */
export function COMPARE_TITLE(name: string, hasRoundup: boolean) {
  return titleThatFits(
    hasRoundup
      ? [`OpenLIT vs ${name} (2026): alternativa a ${name}`, `OpenLIT vs ${name} (2026)`]
      : [
          `OpenLIT vs ${name}: alternativas a ${name} (2026)`,
          `OpenLIT vs ${name}: alternativa a ${name}`,
          `OpenLIT vs ${name} (2026)`,
        ],
    50
  )
}

/** One paragraph naming a tool's alternatives. */
export function ALTERNATIVES_ANSWER(name: string, others: string[]) {
  const last = others[others.length - 1]
  const list = `${others.slice(0, -1).join(', ')} y ${last}`
  return `Las principales alternativas a ${name} son OpenLIT, ${list}. OpenLIT es la opción de costo y ROI de la IA que autoalojas gratis bajo Apache 2.0, con costo por ejecución, ROI por agente, gateway, evaluaciones y gestión de prompts en una sola plataforma. Elige según la licencia, si puedes autoalojarla, si lee los almacenes que ya tienes y si necesitas costo y ROI o solo trazas.`
}
