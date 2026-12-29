import type { ABOUT as En_ABOUT } from '@/data/about'

/** /es/about-us. Same shape as data/about.ts. */
export const ABOUT: typeof En_ABOUT = {
  meta: {
    title: 'Sobre OpenLIT: costo y ROI de la IA',
    description:
      'OpenLIT ayuda a los equipos a ver cuánto cuesta y cuánto vale su IA. Conoce nuestra historia, nuestra misión y a quienes construyen OpenLIT en GitHub.',
    keywords: [
      'Sobre OpenLIT',
      'equipo de OpenLIT',
      'colaboradores de OpenLIT',
      'plataforma de costo y ROI de la IA',
      'costo de agentes de IA',
      'ROI de la IA',
    ],
    schemaDescription:
      'OpenLIT es la plataforma de costo y ROI de la IA: cuánto cuesta cada agente de IA, cuánto valen sus resultados y dónde ahorrar.',
  },
  crumbs: { home: 'Inicio', page: 'Nosotros' },
  title: 'Nosotros',
  hero: {
    line: 'Ayudamos a ver cuánto vale la IA.',
    pixel: 'Es OpenLIT',
    sub: 'OpenLIT es la plataforma de costo y ROI de la IA: cuánto cuesta cada agente, cuánto valen sus resultados y dónde ahorrar. La construyen en público un equipo y una comunidad de colaboradores.',
    play: 'Pesca con las nutrias',
  },
  mission: {
    title: 'Nuestra misión',
    body: 'La IA está cambiando cómo se crea el software y en qué gastan las empresas. Todo equipo con agentes en marcha debería saber cuánto cuesta cada uno y qué aporta, en cifras que pueda comprobar. Ayudarles a conseguirlo es nuestra misión.',
  },
  story: {
    title: 'Nuestra historia',
    chapters: [
      {
        title: 'Dónde empezó',
        body: 'OpenLIT nació de lo difícil que era lanzar apps de IA sin claridad sobre las trazas, el costo o la calidad. Los equipos gastaban en IA sin ver adónde iba el dinero.',
      },
      {
        title: 'Qué construimos',
        body: 'Una sola plataforma alrededor del modelo: un gateway para cada llamada, trazas que puedes explorar, evaluaciones y experimentos para la calidad, y el costo de cada ejecución.',
      },
      {
        title: 'Hacia dónde vamos',
        body: 'Del costo al valor: ROI por agente, ahorros encontrados y comprobados por ti, y OpenLIT Cloud para los equipos que prefieren no gestionarlo ellos mismos.',
      },
    ],
  },
  numbers: {
    title: 'En cifras',
    stars: { label: 'Estrellas de openlit/openlit en GitHub', tag: 'Estrellas' },
    contributors: { label: 'Personas que han aportado código', tag: 'Equipo' },
    downloads: { label: 'Descargas del SDK', tag: 'SDK' },
  },
  values: {
    title: 'En qué creemos',
    items: [
      {
        title: 'Cifras que puedes comprobar',
        body: 'Cada costo, valor y ahorro lleva a las ejecuciones que hay detrás.',
      },
      {
        title: 'Tus datos siguen siendo tuyos',
        body: 'OpenLIT lee tu telemetría donde la guardas y no la copia fuera.',
      },
      {
        title: 'Gratis en tus servidores',
        body: 'La edición autoalojada es gratis en tus propios servidores, con inicio de sesión único y roles incluidos.',
      },
      {
        title: 'Hecho en público',
        body: 'Trabajamos en GitHub, y quienes usan OpenLIT le dan forma.',
      },
    ],
  },
  contributors: {
    title: 'Quiénes están detrás',
    before: 'Todas las personas que han aportado código a ',
    after: ', cargadas en directo desde GitHub.',
    count: (n: string) => `${n} colaboradores`,
    tooltip: (login: string, n: string) => `${login} · ${n} contribuciones`,
    become: 'Colabora con nosotros',
    you: '¿Tú?',
    loading: 'Cargando colaboradores',
  },
  join: {
    title: 'Únete',
    body: 'OpenLIT crece con sus colaboradores, sus usuarios y sus comentarios. Corrige un error, añade una integración o dinos qué construir después.',
    contribute: {
      label: 'Colabora en GitHub',
      body: 'Corrige errores, añade integraciones, mejora la documentación.',
    },
    star: { label: 'Dale una estrella', body: 'Sigue cada versión en GitHub.' },
    docs: { label: 'Lee la documentación', body: 'Empieza y explora la plataforma.' },
  },
}
