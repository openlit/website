import type {
  CompareGroup,
  Plan,
  PlanColumn,
  PricingFaqItem,
  PRICING as En_PRICING,
  PRICING_SCHEMA as En_PRICING_SCHEMA,
  PRICING_SEO as En_PRICING_SEO,
} from '@/data/pricing'

/** /es/pricing. Same shapes, prices and links as data/pricing.ts. */

export const PRICING_SCHEMA: typeof En_PRICING_SCHEMA = {
  categories: {
    self: 'Software autoalojado',
    selfEnterprise: 'Software autoalojado con licencia',
    cloud: 'Software en la nube',
  },
  catalog: 'Precios de OpenLIT',
  freeOffer:
    'La edición autoalojada gratuita de OpenLIT, la plataforma de costo y ROI de la IA, en tus propios servidores.',
  selfService: {
    name: 'OpenLIT autoalojado',
    type: 'Plataforma autoalojada de costo y ROI de la IA',
    description: 'Usa OpenLIT gratis en tus propios servidores o con una licencia Enterprise.',
  },
  cloudService: {
    name: 'OpenLIT Cloud',
    type: 'Plataforma en la nube de costo y ROI de la IA',
    description:
      'OpenLIT alojado por OpenLIT: Free, Pro por $49 al mes, Max por $199 al mes y Enterprise. Próximamente.',
  },
}

export const PRICING_SEO: typeof En_PRICING_SEO = {
  title: 'Precios: autoalojado gratis, Cloud y Enterprise',
  description:
    'Usa OpenLIT gratis en tus servidores o únete a la lista de espera de OpenLIT Cloud: Free por $0, Pro por $49 al mes, Max por $199 al mes y Enterprise a medida.',
  keywords: [
    'precios de OpenLIT',
    'OpenLIT Cloud',
    'OpenLIT Enterprise',
    'precio plataforma de costos de IA',
    'precio plataforma de ROI de IA',
    'control de costos de IA autoalojado',
    'observabilidad de IA gratis autoalojada',
    'precio gateway de IA',
    'precio seguimiento de costos de LLM',
  ],
}

const T = true
const F = false

const NO_LIMIT = 'Sin límite'
const AGREED = 'A convenir'

export const PRICING: typeof En_PRICING = {
  crumbs: { home: 'Inicio', page: 'Precios' },
  title: 'Precios',
  hero: {
    line: 'Empieza gratis. Crece con tu IA.',
    pixel: 'Sube nivel',
    sub: 'Usa OpenLIT gratis en tus propios servidores o únete a la lista de espera de OpenLIT Cloud: planes Free, Pro y Max, y Enterprise para toda la empresa.',
    play: 'Sube por los planes',
  },
  switch: {
    label: 'Cómo usas OpenLIT',
    cloud: { name: 'Cloud', note: 'Lo alojamos' },
    self: { name: 'Autoalojado', note: 'Tus servidores' },
  },
  plansTitle: 'Elige tu plan',
  cloudNote:
    'OpenLIT Cloud aún no está abierto. Únete a la lista de espera y te avisaremos el día que abra. Cambia o cancela tu plan cuando quieras.',
  selfNote:
    'La edición autoalojada gratuita ya está disponible. Enterprise añade lo que necesita una empresa.',
  recommended: 'Recomendado',
  links: {},
  cloudPlans: [
    {
      id: 'free',
      name: 'Free',
      tag: 'LV 1',
      line: 'Alojado por nosotros, para que una persona empiece a medir.',
      price: 0,
      cta: { label: 'Únete a la lista', to: 'waitlist' },
      intro: 'Alojado por OpenLIT, con:',
      points: [
        'Gateway, Explorar, Dashboards, Evaluaciones, Experimentos, Datasets y Toolkit',
        'ROI para un máximo de 5 KPI',
        'Asistente de IA (1M de tokens al mes) y hallazgos de Mejoras',
        'Sigue hasta 50M de tokens al mes',
        'Datos conservados 7 días',
        'Soporte de la comunidad',
      ],
    },
    {
      id: 'pro',
      name: 'Pro',
      tag: 'LV 2',
      line: 'Para equipos con agentes en producción.',
      price: 49,
      per: '/mes',
      cta: { label: 'Únete a la lista', to: 'waitlist' },
      intro: 'Todo lo de Free, más:',
      points: [
        '5 usuarios y 10 proyectos',
        'Sigue hasta 200M de tokens al mes; después, $0.30 por cada 1M',
        'Datos conservados 14 días',
        'Piloto automático, Temas y KPI de ROI sin límite',
        'Inicio de sesión único (OIDC y SAML)',
        'Slack, Microsoft Teams, canales de alerta y la app de GitHub',
        'Soporte por correo',
      ],
      recommended: true,
    },
    {
      id: 'max',
      name: 'Max',
      tag: 'LV 3',
      line: 'Para empresas con muchos agentes.',
      price: 199,
      per: '/mes',
      cta: { label: 'Únete a la lista', to: 'waitlist' },
      intro: 'Todo lo de Pro, más:',
      points: [
        'Usuarios y proyectos sin límite',
        'Sigue hasta 1,000M de tokens al mes; después, $0.20 por cada 1M',
        'Datos conservados 30 días',
        'SCIM, roles personalizados y registro de auditoría',
        'Biblioteca de métricas de la organización, líneas base protegidas y revisión de versiones',
        'Soporte prioritario',
      ],
    },
    {
      id: 'enterprise',
      name: 'Enterprise',
      tag: 'BOSS',
      line: 'Para toda la empresa, en la nube o en tus servidores.',
      price: 'Contáctanos',
      cta: { label: 'Hablar con ventas', to: 'contact' },
      intro: 'Todo lo de Max, más:',
      points: [
        'Un despliegue dedicado o tus propios servidores con una clave de licencia',
        'Usuarios, datos y conservación acordados contigo',
        'Tu propia clave de cifrado (KMS) y un BAA de HIPAA',
        'Soporte dedicado con SLA',
      ],
    },
  ] satisfies Plan[] as Plan[],
  selfPlans: [
    {
      id: 'self',
      name: 'Autoalojado',
      tag: 'HOME',
      line: 'La edición autoalojada gratuita, en tus propios servidores.',
      price: 0,
      priceNote: 'Gratis en tus servidores, sin límites de uso.',
      cta: { label: 'Instalar desde GitHub', to: 'github' },
      intro: 'Todo lo que necesita un equipo:',
      points: [
        'Gateway, Explorar y Dashboards',
        'Evaluaciones, Experimentos, Datasets y Toolkit',
        'Inicio de sesión único (OIDC y SAML), SCIM, roles y registro de auditoría',
        'Tu telemetría se queda en tus propios almacenes',
        'Soporte de la comunidad en GitHub',
      ],
    },
    {
      id: 'self-enterprise',
      name: 'Enterprise',
      tag: 'BOSS',
      line: 'Las funciones de Cloud, en tus propios servidores.',
      price: 'Contáctanos',
      priceNote: 'Con licencia por contrato.',
      cta: { label: 'Hablar con ventas', to: 'contact' },
      intro: 'Todo lo de Autoalojado, más:',
      points: [
        'ROI, con pruebas de Salesforce, HubSpot, Zendesk, Snowflake y más',
        'Asistente de IA con tu propio proveedor de IA, en Slack y Microsoft Teams',
        'Temas, Mejoras, piloto automático y Alertas',
        'Biblioteca de métricas para toda la organización, ocultación de datos y revisión de versiones',
        'Soporte dedicado con SLA',
      ],
    },
  ] satisfies Plan[] as Plan[],
  compare: {
    title: 'Compara los planes',
    feature: 'Función',
    columns: {
      self: 'Autoalojado',
      free: 'Free',
      pro: 'Pro',
      max: 'Max',
      enterprise: 'Enterprise',
    } satisfies Record<PlanColumn, string>,
    yes: 'Incluido',
    no: 'No incluido',
    scroll: 'Desliza para ver más planes',
  },
  faqTitle: 'Preguntas',
  questions: '¿Preguntas? Escribe a',
}

export const PRICING_COMPARE: CompareGroup[] = [
  {
    group: 'Costo y valor',
    rows: [
      {
        name: 'Gateway: un solo endpoint, respaldo, presupuestos, caché y guardrails',
        feature: 'gateway',
        cells: [T, T, T, T, T],
      },
      { name: 'Caché semántica y enrutamiento automático', cells: [F, F, T, T, T] },
      {
        name: 'ROI por agente: costo, resultados que se mantienen y valor',
        feature: 'roi',
        cells: [F, '5 KPI', NO_LIMIT, NO_LIMIT, NO_LIMIT],
      },
      { name: 'ROI de todos los proyectos', cells: [F, F, T, T, T] },
      {
        name: 'Pruebas de sistemas de negocio (Salesforce, HubSpot, Zendesk, data warehouses)',
        cells: [F, F, T, T, T],
      },
      {
        name: 'Mejoras: ahorros ordenados, probados y verificados',
        feature: 'improvements',
        cells: [F, T, T, T, T],
      },
      {
        name: 'Investigaciones de Mejoras al mes',
        cells: [F, '5', '100', NO_LIMIT, NO_LIMIT],
      },
      {
        name: 'Temas: qué pregunta la gente y cuánto cuesta cada cosa',
        feature: 'topics',
        cells: [F, F, T, T, T],
      },
    ],
  },
  {
    group: 'Ver y explorar',
    rows: [
      {
        name: 'Explorar: sesiones, trazas, logs y métricas',
        feature: 'explore',
        cells: [T, T, T, T, T],
      },
      {
        name: 'Dashboards',
        feature: 'dashboards',
        cells: [NO_LIMIT, '5', NO_LIMIT, NO_LIMIT, NO_LIMIT],
      },
      {
        name: 'Alertas de costo, errores y calidad',
        feature: 'alerts',
        cells: [F, 'Solo correo', T, T, T],
      },
      {
        name: 'Alertas en Slack, Microsoft Teams, PagerDuty, webhooks y más',
        cells: [F, F, T, T, T],
      },
      {
        name: 'Almacén integrado, ClickHouse, Prometheus, Loki y Tempo',
        feature: 'data-sources',
        cells: [T, T, T, T, T],
      },
      { name: 'SigNoz, GreptimeDB y PostHog como almacenes', cells: [F, F, T, T, T] },
    ],
  },
  {
    group: 'Calidad',
    rows: [
      {
        name: 'Evaluaciones: comprobaciones, jueces LLM y puntuaciones de personas',
        feature: 'evaluations',
        cells: [T, T, T, T, T],
      },
      {
        name: 'Métricas en vivo sobre tráfico de producción',
        cells: [NO_LIMIT, '5', '20', NO_LIMIT, NO_LIMIT],
      },
      {
        name: 'Resultados evaluados al mes',
        cells: [NO_LIMIT, '10,000', '500,000', '5M', NO_LIMIT],
      },
      {
        name: 'Biblioteca de métricas de la organización, políticas y métricas protegidas',
        cells: [F, F, F, T, T],
      },
      {
        name: 'Experimentos con bloqueo en CI',
        feature: 'experiments',
        cells: [T, T, T, T, T],
      },
      {
        name: 'Ejecuciones de experimentos al mes',
        cells: [NO_LIMIT, '15', '500', NO_LIMIT, NO_LIMIT],
      },
      {
        name: 'Sandboxes para experimentos con agentes de programación (E2B, Vercel)',
        cells: [F, F, T, T, T],
      },
      { name: 'Líneas base protegidas', cells: [F, F, F, T, T] },
      {
        name: 'Datasets',
        feature: 'datasets',
        cells: [NO_LIMIT, '5', '100', NO_LIMIT, NO_LIMIT],
      },
      { name: 'Ocultación de datos personales, datasets protegidos', cells: [F, F, T, T, T] },
      {
        name: 'Toolkit: skills, prompts, reglas y servidores MCP',
        feature: 'toolkit',
        cells: [NO_LIMIT, '25', NO_LIMIT, NO_LIMIT, NO_LIMIT],
      },
      { name: 'Revisión de versiones de prompts', cells: [F, F, F, T, T] },
      {
        name: 'Piloto automático para datasets, evaluaciones y experimentos',
        cells: [F, F, T, T, T],
      },
    ],
  },
  {
    group: 'Asistente de IA',
    rows: [
      {
        name: 'Asistente de IA: responde con tus datos y solo hace cambios si los apruebas',
        feature: 'ai-assistant',
        cells: [F, '1M de tokens al mes', '20M de tokens al mes', NO_LIMIT, NO_LIMIT],
      },
      {
        name: 'Funciona con tu propio proveedor de IA (OpenAI, Anthropic y más)',
        cells: [F, T, T, T, T],
      },
      { name: 'En Slack y Microsoft Teams', cells: [F, F, T, T, T] },
      {
        name: 'GitHub: importa skills y datasets, abre pull requests con correcciones',
        cells: [F, F, T, T, T],
      },
    ],
  },
  {
    group: 'Seguridad y administración',
    rows: [
      { name: 'Roles y equipos', cells: [T, T, T, T, T] },
      { name: 'Roles personalizados', cells: [T, F, F, T, T] },
      { name: 'Inicio de sesión único (OIDC y SAML)', cells: [T, F, T, T, T] },
      { name: 'SCIM', cells: [T, F, F, T, T] },
      { name: 'Verificación en dos pasos y passkeys', cells: [T, T, T, T, T] },
      { name: 'Registro de auditoría', cells: [T, F, F, '30 días', T] },
      { name: 'Exportaciones de la organización', cells: [T, T, T, T, T] },
      { name: 'Tu propia clave de cifrado (KMS)', cells: [F, F, F, F, T] },
    ],
  },
  {
    group: 'Plan',
    rows: [
      {
        name: 'Dónde se ejecuta',
        cells: [
          'Tus servidores',
          'OpenLIT Cloud (EE. UU.)',
          'OpenLIT Cloud (EE. UU.)',
          'OpenLIT Cloud (EE. UU.)',
          'Cloud o los tuyos',
        ],
      },
      { name: 'Usuarios', cells: [NO_LIMIT, '1', '5', NO_LIMIT, AGREED] },
      { name: 'Proyectos', cells: [NO_LIMIT, '2', '10', NO_LIMIT, NO_LIMIT] },
      { name: 'Fuentes de datos', cells: [NO_LIMIT, '2', '10', NO_LIMIT, NO_LIMIT] },
      {
        name: 'Tokens seguidos al mes',
        cells: [
          NO_LIMIT,
          'Hasta 50M',
          'Hasta 200M; después, $0.30 por 1M',
          'Hasta 1,000M; después, $0.20 por 1M',
          AGREED,
        ],
      },
      {
        name: 'Conservación de datos',
        cells: ['Tú decides', '7 días', '14 días', '30 días', AGREED],
      },
      {
        name: 'Soporte',
        cells: ['Comunidad', 'Comunidad', 'Correo', 'Prioritario', 'Dedicado, con SLA'],
      },
    ],
  },
]

export const PRICING_FAQ: PricingFaqItem[] = [
  {
    q: '¿Cuánto cuesta OpenLIT?',
    a: 'La edición autoalojada es gratis en tus propios servidores. OpenLIT Cloud cuesta $0 en Free, $49 al mes en Pro y $199 al mes en Max. El precio de Enterprise se acuerda contigo, alojado por OpenLIT o en tus servidores.',
  },
  {
    q: '¿Qué diferencia hay entre Cloud y Autoalojado?',
    a: 'Autoalojado funciona en tus servidores y lo gestionas tú. Cloud lo gestiona OpenLIT y añade ROI, el Asistente de IA, Temas, Mejoras, Alertas y más. Enterprise lleva esas funciones a tus propios servidores con una clave de licencia.',
  },
  {
    q: '¿Tiene límites la edición autoalojada gratuita?',
    a: 'No es una versión de prueba y no tiene límites de uso. Incluye Gateway, Explorar, Dashboards, Evaluaciones, Experimentos, Datasets y Toolkit, además de inicio de sesión único, SCIM, roles y registro de auditoría.',
  },
  {
    q: '¿Qué funciones requieren Cloud o Enterprise?',
    a: 'ROI, el Asistente de IA, Temas, Mejoras, Alertas, la app de GitHub, los almacenes SigNoz, GreptimeDB y PostHog, y los controles de organización, como la biblioteca de métricas, la ocultación de datos, las líneas base protegidas y la revisión de versiones.',
  },
  {
    q: '¿En qué se diferencian Free, Pro y Max?',
    a: 'Free es para una sola persona: un usuario, hasta 50M de tokens seguidos al mes, datos conservados 7 días y límites pequeños. Pro sube a 5 usuarios, hasta 200M de tokens y datos conservados 14 días, y añade piloto automático, Temas, inicio de sesión único, Slack, Microsoft Teams y la app de GitHub. Max tiene usuarios sin límite, hasta 1,000M de tokens, datos conservados 30 días, SCIM, roles personalizados, registro de auditoría y los controles de organización. La tabla recoge todos los límites.',
  },
  {
    q: '¿Qué tokens cuentan?',
    a: 'Los tokens de entrada, de salida y de escritura en caché de cada llamada de IA de tus trazas, desde cualquier fuente de datos, estén en el almacén de OpenLIT o en el tuyo. Las lecturas de caché no cuentan. 50M de tokens al mes cubren el agente de programación de una persona usado tres horas al día.',
  },
  {
    q: '¿Qué pasa cuando llego a un límite?',
    a: 'En Free, tras un mes de aviso, OpenLIT deja de procesar a partir de 50M de tokens hasta el mes siguiente o hasta que cambies de plan; lo ya recopilado se puede seguir consultando. En Pro y Max, los tokens que superan los del plan se cobran a $0.30 o $0.20 por cada 1M, hasta un tope mensual que fijas tú: $150 en Pro por defecto, punto en el que Max cuesta lo mismo y te lo ofrecemos, y el doble del precio del plan en Max. Otros límites, como usuarios y proyectos, requieren un plan superior. Al pasar a un plan inferior se borran los datos más antiguos de lo que ese plan conserva.',
  },
  {
    q: '¿Cómo se mide el uso del Asistente de IA?',
    a: 'En tokens, así que una pregunta larga cuenta por lo que cuesta: 1M de tokens al mes en Free, 20M en Pro y sin límite en Max.',
  },
  {
    q: '¿Cuándo abre OpenLIT Cloud?',
    a: 'Pronto. Únete a la lista de espera y te avisaremos el día que abra.',
  },
  {
    q: '¿Necesito mi propio proveedor de IA para el asistente?',
    a: 'Sí. Tanto en Cloud como en tus servidores, el asistente funciona con el proveedor de IA que conectes, así que sus llamadas a modelos se cobran en tu propia cuenta. También puedes usar OpenLIT desde las herramientas de IA que ya utilizas, a través de su servidor MCP.',
  },
  {
    q: '¿Dónde se quedan mis datos?',
    a: 'OpenLIT lee tu telemetría donde la guardas, a través de sus fuentes de datos, y no la copia fuera. Por ahora, OpenLIT Cloud funciona en EE. UU. Si lo alojas tú, todo se queda en tus servidores.',
  },
  {
    q: '¿El inicio de sesión único se paga aparte?',
    a: 'En Cloud, el inicio de sesión único (OIDC y SAML) viene con Pro; SCIM, los roles personalizados y el registro de auditoría, con Max. La edición autoalojada gratuita los incluye todos.',
  },
]
