import type {
  HOME_CTA as EnCta,
  HOME_FAQ as EnFaq,
  HOME_HERO as EnHero,
  HOME_PILLARS as EnPillars,
  HOME_SCHEMA as EnSchema,
  HOME_SECTIONS as EnSections,
  HOME_STATS as EnStats,
} from '@/data/home'

/**
 * The home page's words in Spanish (/es). Same shape as data/home.ts;
 * neutral Spanish for Latin America and Spain, not word for word.
 */

export const HOME_TITLE: string = 'Costo y ROI de cada agente de IA'

export const HOME_DESCRIPTION: string =
  'OpenLIT mide el costo y el ROI de la IA por ejecución, resultado y agente, para que recortes el gasto inútil y demuestres a finanzas lo que vale.'

export const HOME_DEFINITION: string =
  'OpenLIT es una plataforma de costo y ROI de la IA. Pone precio a cada ejecución de un agente de IA, la vincula con el resultado que produjo y muestra el ROI por agente, para que los equipos recorten el gasto inútil en IA y demuestren el valor de la IA que conservan.'

export const HOME_KEYWORDS: string[] = [
  'costo y ROI de la IA',
  'ROI de la inteligencia artificial',
  'cómo medir el ROI de la IA',
  'retorno de inversión en IA',
  'costos de inteligencia artificial',
  'gestión de costos de IA',
  'optimizar costos de IA',
  'reducir gasto en IA',
  'costo por ejecución de agentes de IA',
  'ROI de agentes de IA',
  'presupuesto de IA',
  'FinOps para IA',
  'costo de LLM',
]

export const HOME_APP_CATEGORY: string = 'Plataforma de costo y ROI para agentes de IA'

/** data/home.ts HOME_FEATURE_LIST, in the same order. */
export const HOME_FEATURE_LIST: string[] = [
  'Costo, valor y ROI de cada agente de IA',
  'Gateway de IA con caché, presupuestos y proveedores de respaldo',
  'Asistente de IA que depura ejecuciones y crea dashboards, evaluaciones y alertas',
  'Explorador de ejecuciones de agentes con el costo de cada llamada a modelos y herramientas',
  'Dashboards de costo de IA por agente, modelo, equipo y cliente',
  'Temas: qué preguntan los usuarios a tu IA y cuánto cuesta cada tema',
  'Ahorros ordenados por importe y probados antes de publicarse',
  'Alertas de costo de IA en Slack, Teams, PagerDuty y correo',
  'Evaluaciones de LLM con 42 plantillas',
  'Experimentos que comparan calidad y costo con una línea base',
  'Datasets de prueba a partir del tráfico de producción',
  'Skills, prompts y servidores MCP compartidos por todos los agentes',
  'Lee ClickHouse, Grafana Tempo, Prometheus y Loki sin mover los datos',
]

/** data/home.ts HOME_SCHEMA: the site-wide JSON-LD on /es pages. */
export const HOME_SCHEMA: typeof EnSchema = {
  knowsAbout: [
    'Costo y ROI de la IA',
    'Medición del ROI de la IA',
    'Gestión de costos de IA',
    'Optimización del gasto en IA',
    'FinOps para IA',
    'Seguimiento de costos de agentes de IA',
    'Seguimiento de costos de LLM',
    'Gateways de IA',
    'Observabilidad de agentes de IA',
    'Observabilidad de LLM',
    'Evaluación de LLM',
    'Gestión de prompts',
  ],
  alternateName: [
    'OpenLIT, plataforma de costo y ROI de la IA',
    'OpenLIT, gateway de IA',
    'OpenLIT, plataforma de observabilidad de agentes de IA',
    'OpenLIT, plataforma de observabilidad de LLM',
  ],
  docsName: 'Documentación de OpenLIT',
  founderTitle: 'Fundador',
}

export const HOME_HERO: typeof EnHero = {
  line: 'Mismo agente. Menos factura.',
  pixel: 'Mejor ROI',
}

export const HOME_SECTIONS: typeof EnSections = {
  monitor: { title: 'Costo y valor, por ejecución' },
  stats: { title: 'Lo que ven los equipos' },
  why: { title: 'Por qué OpenLIT' },
  team: {
    title: 'Para todos los equipos',
    sub: 'De una startup de dos personas a una empresa global.',
  },
  faq: { title: 'Preguntas' },
}

export const HOME_STATS: typeof EnStats = [
  {
    value: '47%',
    tag: 'ROI',
    meter: 47,
    label: 'más ROI por agente de IA cuando cada ejecución se vincula con un resultado',
  },
  {
    value: '24%',
    tag: 'Costo',
    meter: 24,
    label: 'menos costo por ejecución de agente tras la primera ronda de recortes',
  },
  {
    value: '86%',
    tag: 'Derroche',
    meter: 86,
    label: 'menos gasto de IA perdido en ejecuciones que no aportan nada',
  },
]

export const HOME_PILLARS: typeof EnPillars = [
  {
    title: 'Trae tus datos',
    body: '¿Ya registras tus llamadas de IA? Conecta el almacén que tienes. No hay que mover ni reescribir nada.',
  },
  {
    title: 'O instrumenta en minutos',
    body: 'Una línea de SDK, o envía las llamadas por el Gateway. Cada llamada tiene precio desde el primer día.',
  },
  {
    title: 'Nosotros medimos el valor',
    body: 'Lo que cuesta cada agente, lo que aporta y dónde recortar el gasto en IA, ya calculado para ti.',
  },
]

export const HOME_FAQ: typeof EnFaq = [
  {
    q: '¿Cómo se mide el ROI de la IA?',
    a: 'Mide el ROI de la IA por agente: suma lo que costó cada ejecución y asígnale el resultado que produjo, como un ticket cerrado, una hora ahorrada o un lead calificado. OpenLIT pone precio a cada ejecución con las tarifas que pagas, te deja dar un valor a cada resultado y divide el valor entre el costo por agente, equipo y cliente. Así el ROI es una cifra que puedes comprobar, no una estimación.',
  },
  {
    q: '¿Cómo calcula OpenLIT el costo de una ejecución de agente?',
    a: 'Cada llamada a un modelo, cada llamada a una herramienta y cada reintento se valora según sus tokens y las tarifas del proveedor, con tus descuentos incluidos, y todo se suma en un único costo por ejecución. OpenLIT lee las llamadas que tu IA ya registra, en ClickHouse, Grafana o Prometheus, o las recibe con una línea del SDK de OpenLIT.',
  },
  {
    q: '¿Cómo podemos reducir el gasto en IA sin perder calidad?',
    a: 'Busca las ejecuciones en las que un modelo más barato da las mismas respuestas, las llamadas que podrían ir a caché y los bucles sin control. OpenLIT señala cada caso y le pone precio, así que ves cuánto ahorraría un cambio al mes antes de hacerlo. Después, el ROI por agente muestra si la calidad se mantuvo.',
  },
  {
    q: '¿Tenemos que mover nuestros datos para medir el costo de la IA?',
    a: 'No. OpenLIT lee las llamadas de IA donde ya se guardan, así que no hay nada que migrar ni reescribir. Conecta el almacén que usas hoy o, si aún nada registra tus llamadas, añade una línea del SDK de OpenLIT. El historial que ya tienes guardado cuenta para el costo y el ROI desde el principio.',
  },
  {
    q: '¿Cómo mantenemos los agentes de IA dentro del presupuesto?',
    a: 'Asigna a cada agente, equipo o cliente un presupuesto mensual de IA y OpenLIT seguirá el gasto ejecución por ejecución. Te avisa antes de que se agote, no cuando llega la factura, y muestra qué agente y qué modelo impulsan el gasto, para que puedas ponerle un tope, pasarlo a un modelo más barato o corregir el bucle que lo causa.',
  },
  {
    q: '¿Cuánto cuesta OpenLIT?',
    a: 'Alojar OpenLIT en tus servidores es gratis, sin límites de usuarios ni de uso. La edición Enterprise añade controles como RBAC y registros de auditoría para organizaciones más grandes. OpenLIT Cloud, la versión totalmente gestionada, llegará pronto: únete a la lista de espera para saber qué día abre y ver sus precios.',
  },
]

export const HOME_CTA: typeof EnCta = {
  title: 'Descubre cuánto vale tu IA',
  body: 'OpenLIT Cloud llegará pronto. Únete a la lista de espera y te avisaremos el día que abra.',
  waitlist: 'Únete a la lista',
  strip: [
    'Costo por ejecución, al centavo',
    'Valor por resultado',
    'ROI por agente',
    'Antes de la IA y con ella',
    'Dónde recortar el gasto en IA',
    'Presupuestos de IA bajo control',
    'Informes de ROI fiables para finanzas',
  ],
}
