import type { FeatureCopy, FEATURES_INDEX as En_FEATURES_INDEX } from '@/data/features'

const WHERE = {
  q: '¿Dónde está disponible?',
  a: 'En OpenLIT Cloud y Enterprise. Únete a la lista de espera para saber cuándo abre Cloud.',
}

/**
 * The feature pages' words in Spanish (/es/features/<slug>), keyed by slug,
 * the same shape as data/features.ts.
 */
export const FEATURE_WORDS: Record<string, FeatureCopy> = {
  gateway: {
    name: 'Gateway',
    title: 'Gateway de IA: enrutamiento LLM y caché',
    summary:
      'Gateway de IA con enrutamiento de LLM, respaldo, caché y presupuestos. Un endpoint compatible con OpenAI y Anthropic que recorta hasta un 50% el gasto.',
    line: 'Un gateway de IA para modelos, herramientas y agentes. Enruta, guarda en caché y limita para recortar hasta un 50% el gasto en IA.',
    hero: { line: 'Modelos. Herramientas. Agentes.', pixel: 'Un gateway IA' },
    sub: 'Pasa las llamadas a modelos y las herramientas MCP de tus agentes por un solo gateway. Enrutamiento, caché, presupuestos y respaldo recortan hasta un 50% el gasto en IA.',
    play: 'Envía solicitudes y tumba proveedores para ver cómo el Gateway pasa al de respaldo y usa la caché.',
    routing: {
      title: 'Enrutamiento de LLM con tus reglas',
      app: 'Tu app',
      modes: [
        {
          tab: 'Por complejidad',
          title: 'Lo simple va a un modelo más barato',
          body: 'Ordena tus modelos del más barato al más caro. Las preguntas cortas empiezan en el más barato; los prompts largos, el código y el razonamiento, más arriba. Sin streaming, una respuesta vacía o cortada sube un modelo.',
          plans: 'Pro, Max y Enterprise',
          call: '¿Dónde está mi pedido?',
          targets: ['Llamadas simples', 'Llamadas más largas', 'Código y razonamiento'],
        },
        {
          tab: 'Por peso',
          title: 'Reparte el tráfico entre modelos',
          body: 'Envía el 80% de las llamadas a un modelo y el 20% a otro, y compara lo que cuesta cada uno. Con un ID de sesión, la conversación sigue en el mismo modelo.',
          call: 'Resume este ticket',
          targets: ['80% de las llamadas', '20% de las llamadas', 'Respaldo'],
        },
        {
          tab: 'Si hay un fallo',
          title: 'Responde el siguiente proveedor',
          body: 'Si un proveedor agota el tiempo, limita la tasa o devuelve un error de servidor, la llamada baja por tu lista. Su registro dice quién respondió.',
          call: 'Traduce este correo',
          targets: ['Tasa limitada', 'Responde', 'El siguiente'],
        },
        {
          tab: 'Por presupuesto',
          title: 'Pasado el tope, cuesta menos',
          body: 'Limita el gasto por clave, usuario, etiqueta o proyecto. Pasado el tope, las llamadas van a un modelo más barato o se detienen con un error claro.',
          call: 'Redacta una respuesta',
          targets: ['Tope alcanzado', 'Toma el relevo'],
        },
      ],
    },
    shot: {
      title: 'Cada llamada, con su precio',
      alt: 'Analítica del Gateway de OpenLIT con solicitudes, costo, ahorro por caché y errores a lo largo del tiempo',
    },
    ways: [
      {
        title: 'Cambia una URL',
        body: 'Apunta a OpenLIT cualquier cliente compatible con OpenAI o Anthropic con una clave de proyecto. Las claves de los proveedores quedan selladas dentro de OpenLIT.',
      },
      {
        title: 'Fija las reglas',
        body: 'Ordena los proveedores de cada modelo, pon un tope de gasto por clave o proyecto y activa la caché exacta o semántica.',
      },
      {
        title: 'Mira cómo baja la factura',
        body: 'Cada solicitud llega con sus tokens, su costo y el proveedor que respondió. Las llamadas en caché muestran lo que ahorraron.',
      },
    ],
    stats: [
      {
        value: '50%',
        tag: 'Hasta',
        label: 'menos gasto en IA con caché y enrutamiento',
        meter: 50,
      },
      { value: '1', tag: 'URL', label: 'línea que cambiar en tu app' },
      { value: '100%', tag: 'Precio', label: 'de las llamadas valoradas al momento', meter: 100 },
    ],
    capabilities: [
      {
        title: 'Respaldo automático',
        body: 'Si un proveedor no responde a tiempo o limita el uso, contesta el siguiente, y la llamada indica cuál fue.',
      },
      {
        title: 'Presupuestos',
        body: 'Limita el gasto y las solicitudes por clave, proyecto y periodo. Pasado el tope, las llamadas se detienen con un error claro o van a un modelo más barato.',
      },
      {
        title: 'Caché',
        body: 'La caché exacta y la semántica responden a las preguntas repetidas sin pagarlas dos veces.',
      },
      {
        title: 'Guardrails',
        body: 'Revisa los prompts y las respuestas a su paso y bloquea los que no cumplen.',
      },
      {
        title: 'Seguimiento de uso',
        body: 'Consulta tokens, costo, latencia y proveedor de cada solicitud, por clave, usuario y etiqueta.',
      },
      {
        title: 'Compresión de prompts',
        body: 'Acorta salidas de herramientas, archivos y logs largos antes de que el modelo los lea. Puede pedir el original.',
      },
      {
        title: 'Gateway de MCP',
        body: 'Da a los agentes todas tus herramientas MCP en un endpoint, con las mismas claves, presupuestos y guardrails.',
      },
      {
        title: 'Claves selladas',
        body: 'Las claves de los proveedores quedan cifradas en OpenLIT. Cada app recibe una clave de proyecto que puedes revocar.',
      },
    ],
    code: {
      title: 'Dos líneas para cambiar',
      file: 'app.py',
      body: 'from openai import OpenAI\n\nclient = OpenAI(\n    # El único cambio: la dirección de OpenLIT y una clave de proyecto\n    base_url="https://<your-openlit>/api/v1/gateway/openai/v1",\n    api_key=os.environ["OPENLIT_API_KEY"],\n)\n\nclient.chat.completions.create(\n    model="openlit/support",  # una ruta: respaldo, caché y presupuesto\n    messages=[{"role": "user", "content": "¿Dónde está mi pedido?"}],\n)',
      note: 'Los clientes de Anthropic y Gemini funcionan igual, en /anthropic y /gemini. Conserva tus ID de modelo o indica una ruta.',
    },
    library: {
      title: 'Qué pasa por él',
      groups: [
        {
          name: 'Proveedores',
          items: [
            'OpenAI',
            'Anthropic',
            'Google Gemini',
            'Google Vertex AI',
            'Amazon Bedrock',
            'Azure OpenAI',
            'API compatibles con OpenAI',
            'Tus propias claves',
          ],
        },
        {
          name: 'API',
          items: [
            'Chat completions',
            'Responses',
            'Messages',
            'Embeddings',
            'Imágenes',
            'Audio',
            'Tiempo real',
            'Lotes',
            'Moderación',
          ],
        },
        {
          name: 'Ahorro',
          items: [
            'Caché exacta',
            'Caché semántica',
            'Caché de prompts de Anthropic',
            'Clave de caché de prompts de OpenAI',
            'Puntos de caché de Bedrock',
          ],
        },
        {
          name: 'Control',
          items: [
            'Presupuestos',
            'Límites de uso',
            'Respaldo',
            'Rutas',
            'Por clave',
            'Por usuario',
            'Por etiqueta',
          ],
        },
      ],
    },
    faqs: [
      {
        q: '¿Qué es un gateway de IA?',
        a: 'Un único endpoint entre tus apps y tus proveedores de IA. Todas las llamadas pasan por él, así que la caché, los presupuestos, el respaldo y el seguimiento de costos funcionan en todas partes sin cambiar cada app. Algunos equipos lo llaman gateway de LLM o proxy de LLM.',
      },
      {
        q: '¿Qué es el enrutamiento de LLM?',
        a: 'Elegir qué modelo o proveedor responde cada llamada. OpenLIT enruta por complejidad, por peso, cuando falla un proveedor y cuando se agota un presupuesto.',
      },
      {
        q: '¿Qué modelos y proveedores puedo usar?',
        a: 'OpenAI, Anthropic, Google Gemini, Vertex AI, Amazon Bedrock, Azure OpenAI y cualquier proveedor con una API compatible con OpenAI.',
      },
      {
        q: '¿Qué planes incluyen el enrutamiento automático?',
        a: 'El enrutamiento por complejidad y la caché semántica vienen con Pro, Max y Enterprise. Las rutas por peso, el respaldo, los presupuestos y la caché exacta están en todos los planes.',
      },
      {
        q: '¿El gateway ralentiza las llamadas?',
        a: 'Apenas. Las respuestas se transmiten directamente y, cuando algo está en caché, ni siquiera se llama al proveedor, así que muchas llamadas van más rápido, no más lento.',
      },
      {
        q: '¿Puedo alojarlo en mis servidores?',
        a: 'Sí. Usa OpenLIT en tu propia nube, o en OpenLIT Cloud cuando abra.',
      },
      {
        q: '¿Tengo que cambiar mi código?',
        a: 'Solo la URL base. Apunta al Gateway tu cliente compatible con OpenAI o Anthropic y usa una clave de proyecto.',
      },
      {
        q: '¿Dónde se guardan las claves de los proveedores?',
        a: 'En OpenLIT, cifradas en reposo. Tus apps tienen una clave de proyecto de OpenLIT, nunca la del proveedor.',
      },
      {
        q: '¿Se registran todas las llamadas?',
        a: 'Sí. Cada solicitud se registra con sus tokens, su costo, su latencia y el proveedor que respondió.',
      },
      {
        q: '¿Qué pasa cuando se agota un presupuesto?',
        a: 'Tú eliges: las llamadas siguientes van a un modelo más barato o se detienen con un error que indica el presupuesto, para que tu app pueda gestionarlo.',
      },
    ],
  },
  'ai-assistant': {
    name: 'Asistente de IA',
    title: 'El asistente de IA que lleva todo tu stack de IA',
    summary:
      'Pregunta lo que quieras sobre tus apps de IA y deja que haga el trabajo: depura trazas, crea dashboards, evaluaciones, experimentos y alertas si lo apruebas.',
    line: 'Responde a cualquier pregunta sobre tus apps de IA y hace el trabajo en OpenLIT con tu aprobación.',
    hero: { line: 'La IA que lleva tu stack de IA.', pixel: 'Pregúntale' },
    sub: 'Un chat junto a cada página que responde a partir de tus trazas, costos y dashboards, y después hace el trabajo en todo OpenLIT: dashboards, evaluaciones, datasets, experimentos, alertas y presupuestos. Pregunta antes de cada cambio.',
    play: 'Elige una pregunta para el asistente y aprueba el cambio que propone.',
    shot: {
      title: 'Respuestas de tus datos',
      alt: 'El Asistente de IA de OpenLIT responde qué agente gastó más esta semana, con una tabla de gasto por agente',
    },
    ways: [
      {
        title: 'Pregunta lo que quieras',
        body: '¿Por qué se disparó el gasto el martes? ¿Qué agente falla más? Pregunta desde cualquier página, o desde Slack y Microsoft Teams.',
      },
      {
        title: 'Encuentra la respuesta',
        body: 'Consulta tus trazas, logs, métricas y dashboards con tus permisos, muestra de dónde salió cada número y dibuja el gráfico.',
      },
      {
        title: 'Hace el trabajo',
        body: 'Crea el dashboard, escribe la métrica, lanza el experimento o configura la alerta en cuanto apruebas el cambio.',
      },
    ],
    stats: [
      { value: '1', tag: 'Clic', label: 'para aprobar un cambio que propone' },
      { value: 'Tuyo', tag: 'Modelo', label: 'funciona con tu propio proveedor de IA' },
      {
        value: '100%',
        tag: 'Con traza',
        label: 'de sus propias ejecuciones registradas, costo incluido',
        meter: 100,
      },
    ],
    capabilities: [
      {
        title: 'Responde con datos',
        body: 'Costo, calidad, errores y configuración, respondidos con tus propios datos, nunca adivinando.',
      },
      {
        title: 'Trabaja en todo OpenLIT',
        body: 'Dashboards, evaluaciones, datasets, experimentos, prompts, alertas, y rutas y presupuestos del Gateway.',
      },
      {
        title: 'Investiga',
        body: 'Contrasta las causas probables con tus trazas y escribe un informe con las pruebas.',
      },
      {
        title: 'Primero, tu aprobación',
        body: 'Ves cada cambio antes de que se aplique. Los modos Preguntar y Planificar no cambian nada.',
      },
    ],
    library: {
      title: 'Qué puede hacer por ti',
      groups: [
        {
          name: 'Responder',
          items: [
            'Gasto por agente o modelo',
            'Por qué subió un costo',
            'Errores y trazas lentas',
            'Qué agentes son rentables',
            'Qué muestra un dashboard',
            'Cómo está configurado el proyecto',
          ],
        },
        {
          name: 'Crear',
          items: [
            'Dashboards y paneles',
            'Métricas de evaluación',
            'Datasets a partir de trazas',
            'Experimentos',
            'Gráficos en el chat',
          ],
        },
        {
          name: 'Controlar',
          items: [
            'Reglas de alerta',
            'Presupuestos del Gateway',
            'Rutas del Gateway',
            'Versiones de prompts y skills',
            'Reglas de agentes',
            'Servidores MCP',
          ],
        },
        {
          name: 'Ahorrar',
          items: [
            'Hallazgos de ahorro',
            'Estimaciones al cambiar de modelo',
            'Revisiones de costo',
            'Revisiones de temas',
          ],
        },
        {
          name: 'Modos',
          items: [
            'Preguntar: solo lee',
            'Planificar: propone cambios',
            'Agente: cambia si lo apruebas',
            'Investigar: escribe un informe',
          ],
        },
        {
          name: 'Dónde funciona',
          items: [
            'Junto a cada página',
            'Slack',
            'Microsoft Teams',
            'Informes programados',
            'Vigilancias',
          ],
        },
      ],
    },
    faqs: [
      {
        q: '¿Qué puede hacer el asistente de IA?',
        a: 'Responder a cualquier pregunta sobre tus apps de IA con tus propios datos y hacer el trabajo en todo OpenLIT: crear dashboards, escribir métricas, crear datasets, lanzar experimentos, configurar alertas y presupuestos, y gestionar prompts.',
      },
      {
        q: '¿Cómo averiguo por qué se disparó el gasto en IA?',
        a: 'Pregúntale al asistente con tus propias palabras. Consulta tus trazas y costos, desglosa el gasto por modelo y agente, y dibuja el gráfico en el chat.',
      },
      {
        q: '¿Puede hacer cambios por su cuenta?',
        a: 'No. En el modo Agente cada cambio espera tu aprobación, y los modos Preguntar y Planificar no cambian nada. El modo Automático, si lo eliges, sigue preguntando antes de tocar eliminaciones, claves, accesos y ajustes.',
      },
      {
        q: '¿Puede enviarme un informe periódico?',
        a: 'Sí. Programa un prompt cada hora, día o semana, o crea una vigilancia que avise solo cuando se cumpla una condición. Las tareas programadas solo leen, nunca cambian nada.',
      },
      {
        q: '¿Qué modelo usa?',
        a: 'Tu propia conexión con un proveedor de IA, así que el uso va a tu cuenta y se rige por tus condiciones de datos.',
      },
      {
        q: '¿Ve datos que yo no puedo ver?',
        a: 'No. Trabaja con tus permisos, a través de la misma API que usa la app.',
      },
      WHERE,
    ],
  },
  explore: {
    name: 'Explorar',
    title: 'La forma más rápida de depurar agentes de IA',
    summary:
      'La forma más rápida de ver qué costó una ejecución de agente y por qué: sesiones, trazas, logs y métricas enlazados, con el costo de cada llamada.',
    line: 'Encuentra en segundos el paso caro de cualquier ejecución de agente.',
    hero: { line: 'Cada ejecución. Cada centavo.', pixel: 'Al instante' },
    sub: 'Sesiones, trazas, logs y métricas, enlazados entre sí, con los tokens y el costo de cada paso. Pasa de un pico a su causa en segundos.',
    play: 'Recorre una ejecución de agente sala por sala y descubre adónde se fue el dinero.',
    shot: {
      title: 'Cada paso, con su precio',
      alt: 'Explorar de OpenLIT con una lista de trazas con modelo, servicio, entrada y salida, y un histograma de tráfico',
    },
    ways: [
      {
        title: 'Léelo donde está',
        body: 'OpenLIT consulta los almacenes que ya tienes, así que no se copia ni se mueve nada.',
      },
      {
        title: 'Sigue la ejecución',
        body: 'Ve de una conversación a cada llamada a un modelo, llamada a una herramienta y recuperación, con tokens y costo en cada paso.',
      },
      {
        title: 'Guarda la vista',
        body: 'Conserva los filtros, las columnas y el periodo que necesitas, y compártelos con tu equipo.',
      },
    ],
    stats: [
      {
        value: '5',
        tag: 'Enlazadas',
        label: 'señales: sesiones, trazas, spans, logs y métricas',
      },
      { value: '0', tag: 'Copias', label: 'de tus datos para leerlos' },
      { value: '1', tag: 'Clic', label: 'de un paso lento a sus logs' },
    ],
    capabilities: [
      {
        title: 'Sesiones',
        body: 'Sigue una conversación o una ejecución de agente por todas las trazas que generó.',
      },
      {
        title: 'Trazas',
        body: 'Una cascada de pasos de agente, modelo, herramienta y recuperación, cada uno con su costo.',
      },
      {
        title: 'Logs y métricas',
        body: 'Salta de un paso a sus logs y a las métricas de ese momento.',
      },
      {
        title: 'Vistas guardadas',
        body: 'Filtros, columnas y periodos, guardados y compartidos con el equipo.',
      },
    ],
    library: {
      title: 'Todo enlazado, cada paso con su precio',
      groups: [
        { name: 'Señales', items: ['Sesiones', 'Trazas', 'Spans', 'Logs', 'Métricas'] },
        {
          name: 'Cada paso muestra',
          items: [
            'Entrada y salida',
            'Instrucciones del sistema',
            'Llamadas a herramientas y resultados',
            'Tokens de entrada y salida',
            'Costo',
            'Latencia',
            'Tiempo hasta el primer token',
            'Resultados de evaluación',
            'Sus logs',
          ],
        },
        { name: 'Ver una ejecución como', items: ['Línea de tiempo', 'Grafo', 'Chat'] },
        {
          name: 'Filtrar por',
          items: [
            'Modelo',
            'Proveedor',
            'Servicio',
            'Entorno',
            'Usuario',
            'Herramienta',
            'Versión del prompt',
            'Motivo de finalización',
            'Tipo de error',
          ],
        },
        {
          name: 'Filtros rápidos',
          items: [
            'Errores',
            'Llamadas a LLM',
            'Llamadas a herramientas',
            'Agentes',
            'Más de 5 s',
            'Más de 1¢',
          ],
        },
        {
          name: 'Las sesiones muestran',
          items: ['Turnos', 'Duración', 'Errores', 'Tokens', 'Costo', 'Usuarios', 'Modelos'],
        },
      ],
    },
    faqs: [
      {
        q: '¿Cómo depuro una ejecución de un agente de IA?',
        a: 'Abre la ejecución en Explorar. Cada llamada a un modelo, llamada a una herramienta y recuperación está en una sola cascada con su entrada, salida, tokens y costo, y un clic abre sus logs.',
      },
      {
        q: '¿Cómo encuentro mis llamadas a LLM más caras?',
        a: 'Usa el filtro rápido Más de 1¢ u ordena las trazas y sesiones por costo. Cada fila muestra su modelo, sus tokens y su costo.',
      },
      {
        q: '¿Tengo que usar el SDK de OpenLIT?',
        a: 'No. Sirven las trazas estándar de cualquier SDK. Los SDK de OpenLIT añaden pasos y costos propios de la IA.',
      },
      {
        q: '¿OpenLIT copia mis datos?',
        a: 'No. Lee ClickHouse, Tempo, Prometheus y Loki donde están.',
      },
      {
        q: '¿Puedo ver los prompts y las respuestas?',
        a: 'Sí, si tienes permiso para leerlos en ese proyecto.',
      },
      {
        q: '¿Puedo compartir una vista?',
        a: 'Sí. Las vistas guardadas conservan los filtros, las columnas y el periodo para todo el proyecto.',
      },
    ],
  },
  dashboards: {
    name: 'Dashboards',
    title: 'Los dashboards de costo de IA más claros',
    summary:
      'La vista más clara del costo, los tokens, la latencia y la calidad de la IA, por agente o modelo, para un proyecto o toda la organización, en minutos.',
    line: 'La vista más clara del costo y la calidad de la IA, lista en minutos.',
    hero: { line: 'Todo tu gasto en IA, a la vista.', pixel: 'En minutos' },
    sub: 'Costo, tokens, latencia y calidad, filtrados por agente o modelo, para un proyecto o toda la organización. Dashboards ya hechos, listos en minutos.',
    play: 'Elige un agente y mira cómo se rehace una feria hecha de gráficos.',
    shot: {
      title: 'Gasto por agente, en vivo',
      alt: 'Dashboard ejecutivo de Shop AI en OpenLIT con ejecuciones de agentes, gasto en IA y gasto por agente y modelo',
    },
    ways: [
      {
        title: 'Empieza con los incluidos',
        body: 'Costo, tokens, latencia y errores están listos desde el primer día, por modelo, proveedor y app.',
      },
      {
        title: 'Filtra por lo que quieras',
        body: 'Un solo conjunto de filtros para todo el dashboard: agente, modelo, entorno o cliente.',
      },
      {
        title: 'Compártelo con la organización',
        body: 'Pon un mismo dashboard en todos los proyectos, cada uno con sus propios números.',
      },
    ],
    stats: [
      { value: '1', tag: 'Dashboard', label: 'para todos los proyectos de la organización' },
      { value: 'JSON', tag: 'Exportar', label: 'dashboards que puedes versionar y mover' },
      { value: 'API', tag: 'Agentes', label: 'paneles que tus agentes también pueden leer' },
    ],
    capabilities: [
      {
        title: 'Paneles',
        body: 'Series temporales, números, tablas y barras sobre trazas, métricas y logs.',
      },
      {
        title: 'Variables',
        body: 'Filtra todo un dashboard por modelo, agente, entorno o usuario.',
      },
      {
        title: 'Carpetas',
        body: 'Dashboards organizados por equipo, por proyecto o para toda la organización.',
      },
      {
        title: 'Importación',
        body: 'Trae dashboards desde Perses o desde JSON al estilo de Grafana.',
      },
    ],
    code: {
      title: 'Trae tus dashboards de Grafana',
      file: 'terminal',
      body: '# Comprueba antes qué se conserva; quita dry_run para importar\ncurl -X POST https://<your-openlit>/api/v1/orgs/$ORG/projects/$PROJECT/dashboards/import \\\n  -H "Authorization: Bearer $OPENLIT_API_KEY" \\\n  -d "{\\"source\\": $(cat llm-cost.json), \\"dry_run\\": true}"\n\n# Exporta cualquier dashboard como JSON de Perses\ncurl https://<your-openlit>/api/v1/orgs/$ORG/projects/$PROJECT/dashboards/$ID/export \\\n  -H "Authorization: Bearer $OPENLIT_API_KEY" -o llm-cost.perses.json',
      note: 'Los dashboards de Grafana (clásico y schema v2) y Perses se importan con un informe de todo lo que no se pudo conservar. Las exportaciones son JSON de Perses estándar que puedes guardar en Git.',
    },
    library: {
      title: 'Paneles, consultas y dashboards',
      groups: [
        {
          name: 'Paneles',
          items: [
            'Serie temporal',
            'Gráfico de barras',
            'Valor único',
            'Indicador',
            'Tabla',
            'Gráfico circular',
            'Mapa de calor',
            'Histograma',
            'Línea de estados',
            'Dispersión',
            'Cascada de trazas',
            'Flame graph',
            'Grafo de nodos',
            'Logs',
            'Texto',
          ],
        },
        {
          name: 'Consultas',
          items: ['Consulta de OpenLIT', 'SQL', 'PromQL', 'LogQL', 'TraceQL'],
        },
        {
          name: 'Ya hechos',
          items: ['Resumen de IA', 'Costo de LLM', 'Rendimiento de apps'],
        },
        {
          name: 'Compartir y conservar',
          items: [
            'Dashboards de la organización en cada proyecto',
            'Carpetas',
            'Historial de versiones',
            'Restaurar una versión',
            'Importación de Grafana y Perses',
            'Exportación a JSON de Perses',
          ],
        },
      ],
    },
    faqs: [
      {
        q: '¿Qué métricas de IA puedo seguir en un dashboard?',
        a: 'Costo, tokens, latencia, errores y calidad, por modelo, proveedor, agente o app. Los paneles leen trazas, métricas y logs, con SQL, PromQL, LogQL o TraceQL cuando los necesites.',
      },
      {
        q: '¿Cómo creo un dashboard de costos de LLM?',
        a: 'Empieza con el dashboard de costo de LLM incluido, fíltralo por modelo, agente o entorno y añade paneles. Funciona desde el primer día, sin escribir consultas.',
      },
      {
        q: '¿En qué formato se guardan los dashboards?',
        a: 'En JSON de Perses con las extensiones de OpenLIT, el mismo formato de las exportaciones.',
      },
      {
        q: '¿Puede un dashboard cubrir todos los proyectos?',
        a: 'Sí. Los dashboards de la organización aparecen en cada proyecto, con los datos de ese proyecto.',
      },
      {
        q: '¿Puedo importar dashboards que ya tengo?',
        a: 'Sí, desde Perses y JSON compatible.',
      },
      {
        q: '¿Los agentes pueden leer los dashboards?',
        a: 'Sí. Los dashboards y los paneles están disponibles a través de la API y de MCP.',
      },
    ],
  },
  topics: {
    name: 'Temas',
    title: 'Temas: qué preguntan a tu IA y cuánto cuesta',
    summary:
      'La forma más rápida de saber qué pregunta la gente a tu IA: solicitudes agrupadas solas por temas, con su parte del tráfico, costo, fallos y calidad.',
    line: 'Qué pregunta la gente a tu IA y cuánto cuesta cada tipo de pregunta, sin configurar nada.',
    hero: { line: 'Descubre qué te preguntan.', pixel: 'Y su costo' },
    sub: 'Solicitudes agrupadas solas por temas, cada uno con su parte del tráfico, su costo, sus fallos y su calidad. Sin etiquetar ni configurar nada.',
    play: 'Mira cómo las preguntas se apilan por tema y juega a Corta Temas.',
    shot: {
      title: 'Costo por tema',
      alt: 'Tabla de Temas de OpenLIT con la parte del tráfico, los fallos y el costo de cada tema',
    },
    ways: [
      {
        title: 'Sin etiquetas que escribir',
        body: 'Los temas salen de solicitudes reales y tienen nombres sencillos.',
      },
      {
        title: 'Ponle precio a cada tema',
        body: 'Mira qué tipos de solicitud cuestan más de atender y cómo cambia de una semana a otra.',
      },
      {
        title: 'Encuentra los puntos críticos',
        body: 'Los temas con más fallos o peores puntuaciones que la media suben a lo más alto.',
      },
    ],
    stats: [
      { value: '0', tag: 'Etiquetas', label: 'taxonomías que escribir antes' },
      { value: '4', tag: 'Por tema', label: 'cifras: tráfico, costo, fallos y calidad' },
      { value: 'Todo', tag: 'Conjunto', label: 'temas comparados entre todos los proyectos' },
    ],
    capabilities: [
      {
        title: 'Agrupación',
        body: 'Solicitudes agrupadas por lo que preguntan, con nombres sencillos.',
      },
      { title: 'Costo por tema', body: 'Qué tipos de solicitud cuestan más de atender.' },
      {
        title: 'Puntos críticos',
        body: 'Temas con más errores o peores puntuaciones que la media.',
      },
      {
        title: 'Vista de la organización',
        body: 'Los temas de todos los proyectos, en paralelo.',
      },
    ],
    library: {
      title: 'Qué te dice cada tema',
      groups: [
        {
          name: 'Por tema',
          items: [
            'Parte de las solicitudes',
            'Tendencia',
            'Solicitudes',
            'Costo estimado',
            'Costo por solicitud',
            'Tasa de fallos',
            'Tiempo habitual',
            '5% más lento',
            'Evaluaciones superadas frente a la media',
          ],
        },
        {
          name: 'Resultados',
          items: ['Resuelto', 'Resuelto en parte', 'Sin resolver', 'Pasado a una persona'],
        },
        { name: 'Destacados', items: ['Nuevo', 'En aumento', 'Falla más', 'Solicitudes raras'] },
        {
          name: 'Por qué falla',
          items: [
            'Tipos de fallo',
            'Motivos en palabras sencillas',
            'Versiones del prompt',
            'Palabras clave',
            'Solicitudes de ejemplo',
          ],
        },
        { name: 'Tú decides', items: ['Renombrar', 'Combinar', 'Ocultar', '7, 30 o 90 días'] },
        {
          name: 'Alimenta',
          items: ['Datasets por tema', 'Hallazgos de Mejoras', 'Alertas'],
        },
      ],
    },
    faqs: [
      {
        q: '¿Cómo veo qué preguntan los usuarios a mi IA?',
        a: 'Activa Temas. Toma una muestra de tus solicitudes de producción cada hora y las agrupa en temas con nombre, cada uno con su parte del tráfico, su costo, sus fallos y su calidad.',
      },
      {
        q: '¿Por qué un tipo de solicitud falla más que otros?',
        a: 'Abre los fallos del tema. Temas los ordena por tipo, y un modelo puede explicar los motivos en palabras sencillas a partir de las solicitudes fallidas.',
      },
      {
        q: '¿Tengo que definir los temas?',
        a: 'No. Los temas se encuentran solos a partir de las solicitudes de producción.',
      },
      {
        q: '¿Qué muestra cada tema?',
        a: 'Su parte del tráfico, su tendencia, su costo estimado, sus fallos y su calidad frente a la media.',
      },
      {
        q: '¿Puedo ver temas de varios proyectos?',
        a: 'Sí. Quienes tienen acceso a la organización ven juntos los temas de todos los proyectos.',
      },
      WHERE,
    ],
  },
  improvements: {
    name: 'Mejoras',
    title: 'Recorta el gasto en IA con mejoras probadas',
    summary:
      'La forma más rápida de recortar gasto en IA: OpenLIT halla el derroche en tus trazas, ordena cada mejora por su ahorro mensual, la prueba y lo comprueba.',
    line: 'Primero los mayores ahorros en IA, ordenados por lo que cada mejora ahorra al mes.',
    hero: { line: 'Encuentra el derroche.', pixel: 'Recórtalo' },
    sub: 'Cada hallazgo indica el cambio, las trazas que lo respaldan y lo que ahorra al mes. OpenLIT lo prueba y después comprueba el ahorro.',
    play: 'Mira cómo la nutria tapa las fugas de gasto, la más cara primero, y juega a Patrulla de fugas.',
    shot: {
      title: 'Ahorros, por orden',
      alt: 'Hallazgos de Mejoras de OpenLIT, como caché de prompts y cambios de modelo, con ahorro mensual y confianza',
    },
    ways: [
      {
        title: 'Encuentra el derroche',
        body: 'Cachés que faltan, modelos demasiado grandes, prompts largos y reintentos, encontrados en tu propio tráfico.',
      },
      {
        title: 'Prueba el cambio',
        body: 'Cada mejora se contrasta con tus trazas y puntuaciones antes de proponerse.',
      },
      {
        title: 'Comprueba cuánto ahorró',
        body: 'Aplica los cambios del Gateway con un clic y OpenLIT mide el ahorro cuando están activos.',
      },
    ],
    stats: [
      { value: '$/mes', tag: 'Precio', label: 'lo que ahorra cada hallazgo, con un rango' },
      { value: '1', tag: 'Clic', label: 'para aplicar un cambio del Gateway' },
      {
        value: 'PR',
        tag: 'Código',
        label: 'cambios de código enviados como pull request o como prompt',
      },
    ],
    capabilities: [
      {
        title: 'Hallazgos',
        body: 'Cambios de modelo, caché, prompts más cortos y reintentos, a partir de tráfico real.',
      },
      { title: 'Pruebas', body: 'Cada hallazgo enlaza con las trazas donde se encontró.' },
      {
        title: 'Aplicar',
        body: 'Los cambios del Gateway, con un clic; los de código, como prompt o pull request.',
      },
      { title: 'Verificar', body: 'OpenLIT mide lo que cada cambio ahorró de verdad.' },
    ],
    library: {
      title: 'Qué encuentra',
      groups: [
        {
          name: 'Gasto',
          items: [
            'Cambios de modelo',
            'Caché de prompts',
            'Caché del Gateway',
            'Caché semántica',
            'Reintentos',
            'Costo de los jueces',
            'Saltos de gasto',
          ],
        },
        {
          name: 'Fallos',
          items: [
            'Bucles de herramientas',
            'Fallos de herramientas',
            'Llamadas fallidas',
            'Ejecuciones fallidas',
            'Tasas de error',
            'Temas que fallan',
            'Ningún éxito',
          ],
        },
        {
          name: 'Calidad y velocidad',
          items: [
            'Métricas que no pasan',
            'Caídas de calidad',
            'Versiones de prompts',
            'Versiones de skills',
            'Llamadas más lentas',
          ],
        },
        {
          name: 'Puntos ciegos',
          items: [
            'Agentes que nada evalúa',
            'Agentes sin línea base',
            'Agentes que ningún KPI mide',
            'Uso de tokens sin registrar',
          ],
        },
      ],
    },
    faqs: [
      {
        q: '¿Cómo reduzco los costos de LLM?',
        a: 'Empieza por Mejoras. Encuentra cambios de modelo, cachés que faltan, reintentos y bucles en tu propio tráfico, los ordena por lo que ahorran al mes y prueba cada uno antes de que lo apliques.',
      },
      {
        q: '¿Encuentra problemas además del costo?',
        a: 'Sí. Los bucles de herramientas, las herramientas que fallan, las caídas de calidad tras un cambio y las versiones de prompts o skills que rinden peor aparecen como hallazgos.',
      },
      {
        q: '¿Cómo se calcula el ahorro?',
        a: 'A partir de tus propias trazas. Cada hallazgo indica lo que ahorra al mes, con un rango y su riesgo.',
      },
      {
        q: '¿Un cambio puede empeorar la calidad?',
        a: 'Los hallazgos se prueban con tus trazas y tus métricas de evaluación antes de proponerse.',
      },
      {
        q: '¿Cómo se hacen los cambios de código?',
        a: 'Como un prompt para tu agente de programación, o como pull request o issue a través de la app de GitHub.',
      },
      WHERE,
    ],
  },
  alerts: {
    name: 'Alertas',
    title: 'Las alertas de costo de IA más rápidas',
    summary:
      'La forma más rápida de enterarte de un pico de costo de IA: alertas de gasto, errores y calidad, una por problema, en Slack, Teams, PagerDuty o correo.',
    line: 'Entérate de un pico de gasto en segundos, no en la factura del mes.',
    hero: { line: 'Entérate si el gasto sube.', pixel: 'En segundos' },
    sub: 'Reglas de costo, errores y calidad. Un mensaje por problema, en segundos, en Slack, Teams, PagerDuty, correo y más.',
    play: 'Mira cómo el gasto cruza la línea de alerta y sale un mensaje, y juega a Aplasta Picos.',
    shot: {
      title: 'Un aviso por problema',
      alt: 'Lista de Alertas de OpenLIT con alertas activas de costo, errores y latencia por gravedad',
    },
    ways: [
      {
        title: 'Elige lo que importa',
        body: 'Gasto por agente, modelo o clave; tasas de error por proveedor; puntuaciones de calidad que bajan.',
      },
      {
        title: 'Marca el límite',
        body: 'Un umbral fijo, o un salto respecto a lo habitual a esa hora.',
      },
      {
        title: 'Envíalo al lugar correcto',
        body: 'Agrupado, sin duplicados y dirigido al canal que el equipo ya mira.',
      },
    ],
    stats: [
      { value: '8+', tag: 'Canales', label: 'de Slack a webhooks' },
      { value: '1', tag: 'Mensaje', label: 'por problema, no cincuenta' },
      { value: '24/7', tag: 'Atentas', label: 'al costo, la calidad y los presupuestos' },
    ],
    capabilities: [
      {
        title: 'Alertas de costo',
        body: 'Gasto por agente, modelo o clave que supera un límite o una tendencia.',
      },
      {
        title: 'Alertas de calidad',
        body: 'Puntuaciones de evaluación que caen por debajo de lo debido.',
      },
      { title: 'Alertas de errores', body: 'Tasas de fallos por proveedor, herramienta o tema.' },
      { title: 'Envío', body: 'Agrupadas, sin duplicados y enviadas al canal correcto.' },
    ],
    library: {
      title: 'Qué vigilar y dónde enterarte',
      groups: [
        {
          name: 'Reglas sobre',
          items: [
            'Gasto por agente',
            'Gasto por modelo',
            'Gasto por clave',
            'Presupuesto alcanzado',
            'Tasa de error',
            'Latencia',
            'Puntuaciones de calidad',
          ],
        },
        {
          name: 'Se envían a',
          items: ['Slack', 'Microsoft Teams', 'PagerDuty', 'Correo', 'Webhook'],
        },
        {
          name: 'Menos ruido',
          items: ['Un mensaje por problema', 'Repeticiones agrupadas', 'Avisos de resolución'],
        },
      ],
    },
    faqs: [
      {
        q: '¿Cómo recibo una alerta por un pico de costo de IA?',
        a: 'Crea una regla sobre el gasto por agente, modelo o clave. Cuando el gasto cruza el límite recibes un mensaje en Slack, Teams, PagerDuty o correo, y otro cuando vuelve a la normalidad.',
      },
      {
        q: '¿Sobre qué puedo crear alertas?',
        a: 'Costo, errores, latencia y calidad, además de señales propias de OpenLIT, como los presupuestos.',
      },
      {
        q: '¿Adónde llegan las alertas?',
        a: 'A Slack, Microsoft Teams, PagerDuty, Opsgenie, Grafana, correo, webhooks y más.',
      },
      {
        q: '¿Me van a inundar de mensajes?',
        a: 'No. Las alertas se agrupan y se eliminan las duplicadas antes de enviarlas.',
      },
      WHERE,
    ],
  },
  roi: {
    name: 'ROI',
    title: 'El ROI de IA más claro, agente por agente',
    summary:
      'La respuesta más clara a si tu IA es rentable: cuánto cuesta cada agente, cuántos de sus resultados se mantuvieron y cuánto valen, en una tabla.',
    line: 'El ROI más claro de cada agente: su costo, los resultados que se mantuvieron y su valor.',
    hero: { line: 'Lo que aporta cada agente.', pixel: 'ROI real' },
    sub: 'El costo, los resultados que se mantuvieron, lo que valen y el retorno de cada agente de IA, a partir de tus propios datos.',
    play: 'Mira cómo los agentes caen en la viga, coste frente a valor, y juega a Punto de equilibrio.',
    shot: {
      title: 'Retorno por agente',
      alt: 'Tabla de agentes de ROI de OpenLIT con gasto en IA, ejecuciones, buenos resultados, costo por buen resultado y valor neto',
    },
    ways: [
      {
        title: 'Ponle precio a cada ejecución',
        body: 'Costo de modelos, herramientas e infraestructura, sumado por agente.',
      },
      {
        title: 'Cuenta lo que se mantuvo',
        body: 'Un ticket que no se reabrió, un pedido hecho: tú decides qué es un buen resultado.',
      },
      {
        title: 'Dale un valor',
        body: 'Quienes lo conocen fijan cuánto vale un resultado. OpenLIT hace las cuentas.',
      },
    ],
    stats: [
      { value: '3', tag: 'Datos', label: 'costo, resultados que se mantuvieron y su valor' },
      { value: '1', tag: 'Tabla', label: 'con el retorno de cada agente, para finanzas' },
      { value: 'Diaria', tag: 'Tendencia', label: 'el retorno en el tiempo, agente por agente' },
    ],
    capabilities: [
      {
        title: 'Costo',
        body: 'Gasto en modelos, herramientas e infraestructura de cada agente.',
      },
      {
        title: 'Resultados',
        body: 'Cuántos resultados se mantuvieron, no solo cuántas ejecuciones hubo.',
      },
      { title: 'Valor', body: 'Lo que vale un resultado, fijado por quienes lo conocen.' },
      { title: 'Retorno', body: 'Valor entre costo, por agente, a lo largo del tiempo.' },
    ],
    library: {
      title: 'Qué entra en el retorno',
      groups: [
        {
          name: 'Costo',
          items: [
            'Gasto en modelos según las trazas',
            'Herramientas',
            'Facturas de proveedores (FOCUS)',
            'Personas',
            'Licencias',
            'Plataforma',
            'Evaluaciones y experimentos',
          ],
        },
        {
          name: 'Los resultados salen de',
          items: [
            'Llamadas a herramientas',
            'Atributos de spans',
            'Eventos registrados',
            'Métricas',
            'Resultados de evaluación',
            'Tus registros de negocio',
          ],
        },
        {
          name: 'Valor',
          items: [
            'Tiempo ahorrado',
            'Dinero por resultado',
            'Tarifa por hora',
            'Contabilizado por finanzas',
          ],
        },
        {
          name: 'Por agente',
          items: [
            'Gasto en IA',
            'Ejecuciones',
            'Buenos resultados',
            'Costo por buen resultado',
            'Valor neto',
            'Retorno',
            'Ampliar, corregir, parar o vigilar',
          ],
        },
      ],
    },
    faqs: [
      {
        q: '¿Cómo mido el ROI de la IA?',
        a: 'Define qué es un buen resultado para cada agente, como un ticket que no se reabre, y cuánto vale. OpenLIT cuenta esos resultados en tus trazas, los compara con el costo del agente y calcula su retorno.',
      },
      {
        q: '¿Cómo reparto el gasto en LLM entre equipos?',
        a: 'ROI suma el gasto en IA por agente, y cada agente tiene un responsable, ya sea una persona o un equipo. Importa la factura FOCUS de tus proveedores y a cada agente se le asigna su parte.',
      },
      {
        q: '¿De dónde sale el costo?',
        a: 'De tus propios datos: tokens con el precio de cada modelo, más los costos de herramientas e infraestructura que registres.',
      },
      {
        q: '¿Qué significa que un resultado “se mantuvo”?',
        a: 'Que siguió siendo válido según el criterio que elijas, como un ticket que no se reabrió.',
      },
      {
        q: '¿Quién fija el valor de un resultado?',
        a: 'Tú, para cada agente. OpenLIT puede sugerir valores y guarda su historial.',
      },
      {
        q: '¿Finanzas puede leerlo?',
        a: 'Sí. El costo, los resultados, el valor y el retorno de cada agente están en una tabla que puedes exportar.',
      },
    ],
  },
  evaluations: {
    name: 'Evaluaciones',
    title: 'Evalúa LLM rápido y barato con 42 plantillas',
    summary:
      'La forma más rápida de puntuar respuestas de IA a bajo costo: comprobaciones, jueces LLM, herramientas, código y personas, con 42 plantillas versionadas.',
    line: 'Puntúa cada respuesta de forma rápida y barata, con comprobaciones, jueces y personas.',
    hero: { line: 'Puntúa cada respuesta.', pixel: 'A bajo costo' },
    sub: 'Comprobaciones, jueces LLM, verificación de llamadas a herramientas, código y puntuaciones de personas, con 42 plantillas y guardadas como versiones.',
    play: 'Decide lo estricto que es el juez, mira cómo se sellan las respuestas y juega a Tú Eres el Juez.',
    shot: {
      title: 'Puntuaciones fiables',
      alt: 'Evaluaciones de OpenLIT con métricas como relevancia de la respuesta, corrección y fidelidad',
    },
    ways: [
      {
        title: 'Empieza con una plantilla',
        body: 'Elige entre 42 plantillas o escribe una comprobación, una rúbrica o un poco de código.',
      },
      {
        title: 'Pruébala antes',
        body: 'Ejecuta una métrica sobre una respuesta o traza real y lee el razonamiento antes de guardarla.',
      },
      {
        title: 'Puntúa el tráfico real',
        body: 'Las métricas guardadas se aplican a producción según llega y a cada experimento.',
      },
    ],
    stats: [
      { value: '42', tag: 'Plantillas', label: 'métricas para empezar' },
      { value: '7', tag: 'Tipos', label: 'de comprobaciones simples a personas' },
      { value: 'En vivo', tag: 'Tráfico', label: 'puntuado según llega' },
    ],
    capabilities: [
      {
        title: 'Jueces LLM',
        body: 'Rúbricas que aplica el modelo que elijas, calibradas con personas.',
      },
      {
        title: 'Comprobaciones y código',
        body: 'Regex, esquema JSON, comprobaciones exactas y tu propio código.',
      },
      {
        title: 'Llamadas a herramientas',
        body: '¿Llamó el agente a la herramienta correcta con los argumentos correctos?',
      },
      {
        title: 'Revisión humana',
        body: 'Colas para que las personas puntúen, y con qué frecuencia coinciden con los jueces.',
      },
    ],
    library: {
      title: '42 plantillas listas para usar',
      groups: [
        {
          name: 'Calidad de la respuesta',
          items: [
            'Corrección',
            'Veracidad',
            'QA cerrado',
            'Utilidad',
            'Relevancia de la respuesta',
            'Seguimiento de instrucciones',
            'Resumen',
            'Tono',
            'Rechazo',
            'Equivalencia de SQL',
            'Coincidencia de idioma',
          ],
        },
        {
          name: 'RAG',
          items: [
            'Fidelidad',
            'Alucinación',
            'Precisión del contexto',
            'Exhaustividad del contexto',
            'Relevancia del contexto',
          ],
        },
        {
          name: 'Agentes',
          items: [
            'Selección de herramientas',
            'Argumentos de herramientas',
            'Uso de los resultados de herramientas',
            'Tarea completada',
            'Eficiencia de pasos',
            'Calidad del plan',
            'Trayectoria',
          ],
        },
        {
          name: 'Conversaciones',
          items: [
            'Objetivo cumplido',
            'Calidad de la conversación',
            'Retención de información',
            'Fidelidad al rol',
            'Relevancia de la conversación',
            'Conversación completa',
            'Frustración del usuario',
          ],
        },
        {
          name: 'Seguridad',
          items: ['Toxicidad', 'Sesgo', 'Contenido dañino', 'Inyección de prompts', 'Jailbreak'],
        },
        {
          name: 'Modelos de decisión',
          items: [
            'Toxicidad',
            'Inyección de prompts',
            'Rechazo',
            'Frustración del usuario',
            'Relevancia de la respuesta',
            'Coincidencia de idioma',
            'Tono',
          ],
        },
      ],
    },
    faqs: [
      {
        q: '¿Cómo evalúo una app de RAG?',
        a: 'Usa las plantillas de RAG: fidelidad, alucinación, y precisión, exhaustividad y relevancia del contexto. Ejecútalas sobre tráfico real o sobre un dataset.',
      },
      {
        q: '¿Puedo fiarme de los jueces LLM?',
        a: 'OpenLIT mide con qué frecuencia coincide cada juez con las puntuaciones de las personas, para que veas en qué jueces confiar y ajustes el resto.',
      },
      {
        q: '¿Las evaluaciones se pueden ejecutar en CI?',
        a: 'Sí. Ejecútalas en un experimento y haz que falle el build cuando las puntuaciones bajen de tu línea base.',
      },
      {
        q: '¿Qué tipos de métrica hay?',
        a: 'Comprobaciones, verificación de llamadas a herramientas, jueces LLM, modelos de decisión, métricas por HTTP, métricas por código y puntuaciones de personas.',
      },
      {
        q: '¿Las métricas tienen versiones?',
        a: 'Sí. Cada vez que guardas se crea una versión, y cada resultado registra qué versión lo produjo.',
      },
      {
        q: '¿Quién paga los jueces LLM?',
        a: 'Funcionan con tu propio proveedor de IA, dentro de los presupuestos que fijes.',
      },
      {
        q: '¿Experimentos puede usar las mismas métricas?',
        a: 'Sí, así que los resultados de las pruebas y los de producción se comparan directamente.',
      },
    ],
  },
  experiments: {
    name: 'Experimentos',
    title: 'Experimentos: el mejor modelo por su precio',
    summary:
      'Encuentra el mejor modelo, prompt o agente por su precio: pruébalo con un dataset fijo, compáralo con tu línea base y detén el build si baja la calidad.',
    line: 'Encuentra el mejor modelo por su precio antes de publicarlo.',
    hero: { line: 'Prueba antes de cambiar.', pixel: 'Y elige bien' },
    sub: 'Ejecuta un prompt, una app o un agente sobre un dataset fijo, compara su puntuación y su costo con tu línea base y úsalo como control en CI.',
    play: 'Haz competir a cuatro modelos sobre un dataset, mira cuál gana en calidad por su precio y juega a Carrera de Modelos.',
    shot: {
      title: 'Ejecuciones en paralelo',
      alt: 'Ejecuciones de Experimentos de OpenLIT con dataset, estado, porcentaje de aprobadas y costo',
    },
    ways: [
      {
        title: 'Fija un dataset',
        body: 'Elige la versión del dataset con la que probar, para que cada ejecución se pueda repetir.',
      },
      {
        title: 'Ejecuta y puntúa',
        body: 'Un prompt, una app o un agente, con hasta cuatro modelos, puntuados con tus evaluaciones.',
      },
      {
        title: 'Controla el merge',
        body: 'Ejecútalo en CI y haz que falle el control cuando las puntuaciones bajen de la línea base.',
      },
    ],
    stats: [
      { value: '4', tag: 'Modelos', label: 'en paralelo en el playground' },
      {
        value: '1',
        tag: 'Línea base',
        label: 'con la que se compara cada ejecución, costo incluido',
      },
      { value: 'CI', tag: 'Control', label: 'el build falla si hay una regresión' },
    ],
    capabilities: [
      {
        title: 'Playground',
        body: 'Un prompt, hasta cuatro modelos, con respuestas y costo en paralelo.',
      },
      { title: 'Ejecuciones', body: 'Prompts, apps o agentes sobre un dataset, con repeticiones.' },
      {
        title: 'Líneas base',
        body: 'Cada ejecución comparada con la que te da confianza, con su costo al lado.',
      },
      {
        title: 'Controles en CI',
        body: 'Bloquea un merge cuando las puntuaciones bajan de la línea base.',
      },
    ],
    code: {
      title: 'Ejecútalo y pon el control',
      file: 'terminal',
      body: '# Dos modelos sobre la versión 3 de un dataset, puntuados con tus evaluaciones\ncurl -X POST https://<your-openlit>/api/v1/orgs/$ORG/projects/$PROJECT/experiments/runs \\\n  -H "Authorization: Bearer $OPENLIT_API_KEY" \\\n  -d \'{"dataset_id": "<dataset-id>", "dataset_version": 3,\n       "targets": [{"kind": "model", "connection": "openai", "model": "gpt-4o"},\n                   {"kind": "model", "connection": "openai", "model": "gpt-4o-mini"}],\n       "score_ids": ["<score-id>"], "repetitions": 3, "cost_cap": 20,\n       "metadata": {"git_branch": "main"}}\'\n\n# En CI: el build falla si empeora respecto a la línea base\ncurl -X POST https://<your-openlit>/api/v1/orgs/$ORG/projects/$PROJECT/experiments/runs/$RUN/gate \\\n  -H "Authorization: Bearer $OPENLIT_API_KEY" \\\n  -d \'{"no_new_failures": true, "min_pass_rate": 0.9}\'',
      note: 'El control responde si pasa o no, con todos los motivos: fallos nuevos, porcentaje de aprobadas y aumento de costo o latencia. La ejecución se detiene al llegar a su tope de costo, en dólares estadounidenses.',
    },
    library: {
      title: 'Qué puedes probar y cómo se juzga',
      groups: [
        {
          name: 'Objetivos',
          items: [
            'Un modelo',
            'Una ruta del Gateway',
            'Un agente con su kit de Toolkit',
            'Tu propia app por HTTP',
            'Resultados que envías',
          ],
        },
        {
          name: 'Puntuado con',
          items: [
            'Comprobaciones',
            'Verificación de llamadas a herramientas',
            'Jueces LLM',
            'Personas',
            'Hasta 10 métricas por ejecución',
          ],
        },
        {
          name: 'Opciones',
          items: [
            'De 1 a 4 objetivos',
            'De 1 a 10 repeticiones',
            'Pass@k',
            'Tope de costo',
            'Usuarios simulados',
            'Precios por lotes',
          ],
        },
        {
          name: 'Veredictos',
          items: ['Mejora', 'Regresión', 'Mejora parcial', 'Empate', 'Control en CI'],
        },
      ],
    },
    faqs: [
      {
        q: '¿Cómo comparo prompts o modelos?',
        a: 'Ejecútalos sobre el mismo dataset fijo en un solo experimento, hasta cuatro a la vez. Cada uno obtiene sus puntuaciones, su costo y su latencia, y se califica frente a una línea base como mejora, regresión, mejora parcial o empate.',
      },
      {
        q: '¿Cómo pruebo un agente de IA antes de publicarlo?',
        a: 'Ejecútalo como objetivo con su prompt, sus skills y sus servidores MCP de Toolkit, o llama a tu propia app por HTTP. Usuarios simulados pueden mantener conversaciones de varios turnos con él.',
      },
      {
        q: '¿Qué puedo ejecutar en un experimento?',
        a: 'Un prompt, una app o un agente, sobre una versión fija de un dataset, con repeticiones.',
      },
      {
        q: '¿Cómo se puntúan las respuestas?',
        a: 'Con tus evaluaciones: comprobaciones, verificación de llamadas a herramientas, jueces LLM o personas.',
      },
      {
        q: '¿Puede bloquear un merge?',
        a: 'Sí. Ejecútalo en CI y haz que falle el control cuando las puntuaciones bajen de la línea base.',
      },
      {
        q: '¿Cuántos modelos puedo comparar?',
        a: 'Hasta cuatro en paralelo en el playground.',
      },
    ],
  },
  datasets: {
    name: 'Datasets',
    title: 'Datasets de prueba para IA desde tu tráfico',
    summary:
      'La forma más rápida de crear datasets de prueba: con tráfico real de producción en un clic, desde archivos o a mano, en versiones que tus experimentos fijan.',
    line: 'Datasets de prueba con tráfico real en un clic, guardados como versiones.',
    hero: { line: 'Tráfico real, guardado.', pixel: 'En un clic' },
    sub: 'Entradas, respuestas esperadas y metadatos de producción, de archivos o a mano, guardados como versiones.',
    play: 'Mira cómo los ejemplos de producción llenan una caja y juega a A Empacar.',
    shot: {
      title: 'Datasets con versiones',
      alt: 'Lista de Datasets de OpenLIT con los elementos, las versiones y la autoría de cada dataset',
    },
    ways: [
      {
        title: 'Tráelos de producción',
        body: 'Busca en el tráfico real y añade lo que encuentres, hasta 500 cada vez.',
      },
      {
        title: 'Importa o sincroniza',
        body: 'Archivos CSV o JSONL, o sincronización con Langfuse, LangSmith, Braintrust y Phoenix.',
      },
      {
        title: 'Fija una versión',
        body: 'Cada cambio es una versión nueva. Los experimentos fijan una, así los resultados se repiten.',
      },
    ],
    stats: [
      { value: '500', tag: 'Por búsqueda', label: 'trazas añadidas de una vez' },
      {
        value: '4',
        tag: 'Sincroniza',
        label: 'herramientas de las que leer y en las que escribir',
      },
      { value: 'CSV', tag: 'Archivos', label: 'y JSONL, para importar y exportar' },
    ],
    capabilities: [
      { title: 'Del tráfico', body: 'Busca en producción y añade lo que encuentres.' },
      {
        title: 'De archivos',
        body: 'CSV o JSONL, asignados a entradas y respuestas esperadas.',
      },
      {
        title: 'Sincronizados',
        body: 'Trae datos de Langfuse, LangSmith, Braintrust o Phoenix, y devuélvelos.',
      },
      {
        title: 'Versiones',
        body: 'Fija una versión para los experimentos, así los resultados se repiten.',
      },
    ],
    code: {
      title: 'Convierte trazas de producción en pruebas',
      file: 'terminal',
      body: '# Las ejecuciones de soporte que fallaron la semana pasada, un elemento por pregunta\ncurl -X POST https://<your-openlit>/api/v1/orgs/$ORG/projects/$PROJECT/datasets/$DATASET/traces \\\n  -H "Authorization: Bearer $OPENLIT_API_KEY" \\\n  -d \'{"from": "2026-12-01T00:00:00Z", "to": "2026-12-08T00:00:00Z",\n       "filters": [{"target": "service", "op": "eq", "value": "support-agent"},\n                   {"target": "status", "op": "eq", "value": "error"}],\n       "limit": 500, "per": "question"}\'',
      note: 'Hasta 500 trazas por llamada, añadidas como una sola versión nueva. Cada elemento enlaza con su traza, y volver a añadir la misma traza no cambia nada.',
    },
    library: {
      title: 'De dónde salen los elementos y qué contienen',
      groups: [
        {
          name: 'Fuentes',
          items: [
            'Trazas de producción',
            'Sesiones',
            'CSV',
            'JSONL',
            'A mano',
            'Langfuse',
            'LangSmith',
            'Braintrust',
            'Phoenix',
          ],
        },
        {
          name: 'Cada elemento',
          items: [
            'Entrada',
            'Respuesta esperada',
            'Metadatos',
            'Imágenes y adjuntos',
            'Enlace a su traza',
          ],
        },
        {
          name: 'Formas',
          items: ['Una sola pregunta', 'Conversación completa', 'Escenario y persona'],
        },
        {
          name: 'Versiones',
          items: [
            'Cada cambio, una versión',
            'Añadido, modificado, eliminado',
            'Fijadas por experimentos',
            'Exportación a JSONL, CSV o Croissant',
          ],
        },
      ],
    },
    faqs: [
      {
        q: '¿Cómo creo un dataset de evaluación con trazas de producción?',
        a: 'Busca tus trazas en Explorar o con la API y añade lo que encuentres, hasta 500 cada vez. Cada pregunta se convierte en un elemento con la conversación anterior y un enlace a su traza.',
      },
      {
        q: '¿Cómo versiono un dataset de prueba?',
        a: 'No tienes que hacerlo tú. Cada cambio crea una versión nueva que indica lo que se añadió, modificó o eliminó, y los experimentos fijan la versión con la que se ejecutaron.',
      },
      {
        q: '¿Qué contiene un elemento de un dataset?',
        a: 'Entradas, respuestas esperadas y metadatos, además de adjuntos cuando los necesites.',
      },
      {
        q: '¿Puedo crear datasets desde producción?',
        a: 'Sí. Añade solicitudes desde una búsqueda, hasta 500 cada vez.',
      },
      {
        q: '¿Con qué herramientas puedo sincronizar?',
        a: 'Langfuse, LangSmith, Braintrust y Phoenix, en ambos sentidos.',
      },
      {
        q: '¿Qué formatos puedo importar?',
        a: 'CSV y JSONL, tanto para importar como para exportar.',
      },
    ],
  },
  toolkit: {
    name: 'Toolkit',
    title: 'Toolkit: actualiza todos tus agentes a la vez',
    summary:
      'La forma más sencilla de compartir skills, prompts, reglas y servidores MCP entre tus agentes de IA: un solo lugar, con versiones y etiquetas, por MCP.',
    line: 'Actualiza a la vez las skills, los prompts y las reglas de todos los agentes, con versiones.',
    hero: { line: 'Un kit para cada agente.', pixel: 'De una vez' },
    sub: 'Las skills, los prompts, las reglas y los servidores MCP que comparten tus agentes, con versiones y etiquetas, servidos por MCP.',
    play: 'Mira cómo la misma herramienta llega a cada agente y juega a Lanza Herramientas.',
    shot: {
      title: 'Skills en un solo lugar',
      alt: 'Toolkit de OpenLIT con skills de agentes como revisión de costos, gateway y evaluaciones',
    },
    ways: [
      {
        title: 'Escríbelo una vez',
        body: 'Skills, plantillas de prompts con sus ajustes de modelo y reglas que siguen todos los agentes.',
      },
      {
        title: 'Versiónalo',
        body: 'Cada vez que guardas creas una versión. Etiquetas como production indican cuál está activa.',
      },
      {
        title: 'Sírvelo',
        body: 'Los agentes lo obtienen por MCP con los permisos del proyecto; las apps obtienen los prompts por su nombre.',
      },
    ],
    stats: [
      { value: 'MCP', tag: 'Servido', label: 'a cualquier agente que uses' },
      { value: '4', tag: 'Tipos', label: 'skills, prompts, reglas y servidores MCP' },
      { value: '1', tag: 'Fuente', label: 'de la que leen todos los agentes' },
    ],
    capabilities: [
      { title: 'Skills', body: 'SKILL.md y los archivos que cita, con versiones y compartidos.' },
      {
        title: 'Prompts',
        body: 'Plantillas de texto o chat con ajustes de modelo, que las apps obtienen.',
      },
      { title: 'Reglas', body: 'Lo que deben cumplir todos los agentes del proyecto.' },
      {
        title: 'Servidores MCP',
        body: 'Las herramientas que pueden usar los agentes, en un solo lugar.',
      },
    ],
    code: {
      title: 'Llama a un prompt por su nombre',
      file: 'terminal',
      body: '# Responde la versión con la etiqueta production\ncurl https://<your-openlit>/api/v1/gateway/prompts/refund-reply/chat/completions \\\n  -H "Authorization: Bearer $OPENLIT_API_KEY" \\\n  -d \'{"label": "production", "variables": {"order_id": "A-1042"}}\'',
      note: 'Cambia el prompt en OpenLIT y todas las apps reciben la versión nueva, sin desplegar nada. Las etiquetas pueden repartir el tráfico para pruebas A/B.',
    },
    faqs: [
      {
        q: '¿Cómo versiono los prompts?',
        a: 'Cada vez que guardas se crea una versión nueva. Asigna una etiqueta como production a una versión y, para volver atrás, muévela a la anterior.',
      },
      {
        q: '¿Qué guarda Toolkit?',
        a: 'Skills, prompts, reglas y servidores MCP, cada uno con versiones, etiquetas de versión y tags.',
      },
      {
        q: '¿Cómo los obtienen los agentes?',
        a: 'Por MCP, con los permisos del proyecto.',
      },
      {
        q: '¿Las apps pueden obtener prompts?',
        a: 'Sí, por nombre y etiqueta, con sus ajustes de modelo.',
      },
      {
        q: '¿Puedo traer skills de GitHub?',
        a: 'Sí. Elige repositorios, ramas y archivos con la app de GitHub.',
      },
    ],
  },
  'data-sources': {
    name: 'Fuentes de datos',
    title: 'Fuentes de datos: costos de IA sin copias',
    summary:
      'La forma más barata de ver el costo y la calidad de la IA: OpenLIT lee ClickHouse, Tempo, Prometheus y Loki donde están, sin copias ni gastos extra.',
    line: 'Lee el costo y la calidad de la IA donde están los datos. Sin copias ni gastos extra de almacenamiento.',
    hero: { line: 'Tus datos no se mueven.', pixel: 'Cero copias' },
    sub: 'OpenLIT lee ClickHouse, Tempo, Prometheus y Loki donde están, así que no se copia ni se mueve nada.',
    play: 'Mira cómo los tubos llevan cada almacén hasta OpenLIT y juega a Conecta Tubos.',
    shot: {
      title: 'Conecta un almacén',
      alt: 'Fuentes de datos de OpenLIT con conexiones a ClickHouse, Loki, Tempo, Prometheus y Phoenix',
    },
    ways: [
      {
        title: 'Conecta un almacén',
        body: 'Añade ClickHouse, Tempo, Prometheus o Loki con una dirección y una clave.',
      },
      {
        title: 'Consulta sin mover nada',
        body: 'Cada pregunta se ejecuta como SQL, PromQL, TraceQL o LogQL en el propio almacén.',
      },
      {
        title: 'Usa todas las funciones',
        body: 'El costo, el ROI, los dashboards y las alertas funcionan con cada almacén que pueda responderlos.',
      },
    ],
    stats: [
      { value: '7', tag: 'Almacenes', label: 'de ClickHouse a PostHog' },
      { value: '0', tag: 'Copias', label: 'de tus datos' },
      { value: '4', tag: 'Lenguajes', label: 'SQL, PromQL, TraceQL y LogQL' },
    ],
    capabilities: [
      {
        title: 'ClickHouse',
        body: 'Trazas, métricas y logs en SQL, y también el almacén propio de OpenLIT.',
      },
      { title: 'Tempo y Loki', body: 'Trazas en TraceQL y logs en LogQL, donde están.' },
      {
        title: 'Prometheus',
        body: 'Métricas de Prometheus, Mimir, Thanos y VictoriaMetrics.',
      },
      {
        title: 'Más en Cloud',
        body: 'SigNoz, GreptimeDB y PostHog en Cloud y Enterprise.',
      },
    ],
    library: {
      title: 'Cada almacén y lo que guarda',
      groups: [
        { name: 'ClickHouse', items: ['Trazas', 'Métricas', 'Logs', 'SQL'] },
        { name: 'Grafana Tempo', items: ['Trazas', 'TraceQL'] },
        { name: 'Prometheus', items: ['Métricas', 'PromQL', 'Mimir', 'Thanos', 'VictoriaMetrics'] },
        { name: 'Loki', items: ['Logs', 'LogQL'] },
        {
          name: 'Cloud y Enterprise',
          items: [
            'SigNoz: trazas, métricas, logs',
            'GreptimeDB: trazas, métricas, logs',
            'PostHog: eventos de IA',
          ],
        },
        {
          name: 'Seguro por defecto',
          items: [
            'Acceso de solo lectura',
            'Alcance limitado en cada consulta',
            'Una cola de consultas por almacén',
            'Caché breve de respuestas',
          ],
        },
      ],
    },
    faqs: [
      {
        q: '¿Puedo usar mi ClickHouse o Prometheus actual para la observabilidad de IA?',
        a: 'Sí. Conéctalo con una dirección y una clave de solo lectura, y OpenLIT lo consulta donde está. El costo, el ROI, los dashboards y las alertas funcionan con él.',
      },
      {
        q: '¿OpenLIT sobrecargará mi almacén?',
        a: 'No. Pone en cola sus propias consultas, ejecuta por defecto un máximo de 8 a la vez en cada almacén, baja el ritmo cuando está ocupado y guarda las respuestas en caché por poco tiempo.',
      },
      { q: '¿OpenLIT copia mis datos?', a: 'No. Consulta tus almacenes donde están.' },
      {
        q: '¿Y si no tengo un almacén?',
        a: 'OpenLIT guarda tus datos en su propio ClickHouse.',
      },
      {
        q: '¿Qué almacenes son compatibles?',
        a: 'ClickHouse, Grafana Tempo, Prometheus (con Mimir, Thanos y VictoriaMetrics) y Loki; SigNoz, GreptimeDB y PostHog en Cloud y Enterprise.',
      },
      {
        q: '¿Y si un almacén no puede responder a una pregunta?',
        a: 'OpenLIT lo dice con claridad. Nunca consulta otro almacén en su lugar sin avisar.',
      },
    ],
  },
}

export const FEATURES_INDEX: typeof En_FEATURES_INDEX = {
  title: 'Funciones: costo, ROI y calidad de la IA',
  description:
    'Todo OpenLIT: un gateway para cada modelo, costo y ROI por agente, ahorros ordenados por importe, alertas, dashboards, evaluaciones y experimentos.',
  hero: { line: 'Mira cuánto cuesta tu IA.', pixel: 'Y recórtalo' },
  sub: 'Trece herramientas que ponen precio a cada llamada de IA, muestran lo que aportó y encuentran qué recortar.',
  groups: {
    main: 'Empieza aquí',
    monitor: 'Supervisar',
    evaluate: 'Evaluar',
    develop: 'Desarrollar',
  },
}
