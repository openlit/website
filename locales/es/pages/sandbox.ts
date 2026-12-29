import type { SANDBOX as En_SANDBOX } from '@/data/sandbox'

/** /es/sandbox. Same shape as data/sandbox.ts. */
export const SANDBOX: typeof En_SANDBOX = {
  title: 'Sandbox local de OpenLIT',
  description:
    'Ejecuta gratis el sandbox de OpenLIT con Docker Compose y crea tu propia clave de API en la interfaz local. Sin tarjeta de crédito ni formulario de ventas.',
  schemaName: 'Sandbox local de OpenLIT',
  schemaDescription:
    'Sandbox gratuito de OpenLIT con Docker Compose y claves de API que creas tú mismo.',
  crumbs: { home: 'Inicio', page: 'Sandbox' },
  h1: 'Sandbox local',
  intro: [
    'El sandbox de OpenLIT es la versión autoalojada funcionando en tu equipo. Es gratis bajo Apache 2.0. No hay tarjeta de crédito, clave de licencia ni formulario de ventas. OpenLIT Cloud aún no está disponible para todos, así que este es el entorno de pruebas que puedes poner en marcha hoy.',
  ],
  sections: [
    {
      title: 'Inicia Docker Compose',
      blocks: [
        {
          p: [
            'Necesitas Docker y Docker Compose. Clona el repositorio público e inicia los servicios desde la raíz del repositorio. El contenedor de OpenLIT sirve la interfaz en el puerto 3000 y recibe las llamadas de IA del SDK en los puertos 4317 (gRPC) y 4318 (HTTP). ClickHouse guarda las trazas, las métricas y los logs. Los prompts y los secretos se quedan en tu equipo.',
          ],
        },
        {
          pre: `git clone https://github.com/openlit/openlit.git
cd openlit
docker compose up -d`,
        },
        {
          p: [
            'En Kubernetes, añade el repositorio de Helm https://openlit.github.io/helm/ y ejecuta ',
            { code: 'helm install openlit openlit/openlit' },
            '. La guía completa está en la ',
            {
              text: 'documentación de instalación',
              href: 'https://docs.openlit.io/latest/openlit/installation',
            },
            '.',
          ],
        },
      ],
    },
    {
      title: 'Crea tu propia clave de API',
      blocks: [
        {
          p: [
            'Abre http://localhost:3000 cuando Compose esté funcionando bien. Ve a Settings, luego a API Keys y después a Create API Key. Ponle un nombre a la clave y guarda su valor. Envíala como ',
            { code: 'Authorization: Bearer' },
            ' en las solicitudes a ese despliegue. Las claves de la edición Community pueden llamar a los endpoints que aceptan una clave de API. Los permisos (scopes) que puedes solicitar son ingest, telemetry, prompts, vault, rule_engine, evaluation, chat, controller y db_config. Los programas pueden leer esa lista en ',
            { text: '/openapi.json', href: '/openapi.json', raw: true },
            '.',
          ],
        },
      ],
    },
    {
      title: 'Instala la CLI y envía una traza',
      blocks: [
        {
          p: [
            'La CLI oficial es la fórmula de Homebrew del tap openlit/openlit. El archivo de la fórmula está publicado en ',
            {
              text: 'github.com/openlit/homebrew-openlit',
              href: 'https://github.com/openlit/homebrew-openlit/blob/main/Formula/openlit.rb',
            },
            '. Las notas de instalación para Linux, Windows y Go están en la ',
            {
              text: 'documentación de la CLI',
              href: 'https://docs.openlit.io/latest/cli/installation',
            },
            '.',
          ],
        },
        {
          pre: `brew install openlit/openlit/openlit
openlit configure --endpoint http://127.0.0.1:4318`,
        },
        {
          className: 'leading-relaxed',
          p: [
            'Los agentes en Python, TypeScript y Go pueden llamar a ',
            { code: 'openlit.init()' },
            ' y enviar datos al mismo receptor. Cuando termines de evaluarlo, esa misma versión Apache 2.0 es la que usas en producción. OpenLIT Cloud aún no se ha lanzado; sus planes y precios están en la ',
            { text: 'página de precios', href: '/pricing' },
            '. El sandbox OSS sigue siendo gratis.',
          ],
        },
      ],
    },
  ],
}
