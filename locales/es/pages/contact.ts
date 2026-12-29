import type { CONTACT as En_CONTACT } from '@/data/contact'

/** /es/contact. Same shape as data/contact.ts. */
export const CONTACT: typeof En_CONTACT = {
  title: 'Contacto de OpenLIT',
  description:
    'Escribe a contact@openlit.io para preguntas sobre el producto, avisos de seguridad y prensa. Sede en Nueva Delhi, India. Autoalójalo sin hablar con ventas.',
  schemaDescription: 'Escribe a contact@openlit.io. OpenLIT tiene su sede en Nueva Delhi, India.',
  crumbs: { home: 'Inicio', page: 'Contacto' },
  h1: 'Contacto',
  intro: [
    'Escribe a ',
    { text: 'contact@openlit.io', href: 'mailto:contact@openlit.io' },
    '. OpenLIT tiene su sede en Nueva Delhi, Delhi, India. No hay un teléfono público. Este buzón lo leen las mismas personas que construyen OpenLIT.',
  ],
  sections: [
    {
      title: 'Qué incluir',
      blocks: [
        {
          p: [
            'Cuéntanos qué quieres hacer con agentes, qué SDK o agente de programación usas y si lo alojas en tus servidores. Si algo falla, incluye la versión de OpenLIT, el método de despliegue (Docker Compose o Helm) y un fragmento breve de una traza o de los logs, sin secretos.',
          ],
        },
      ],
    },
    {
      title: 'Seguridad',
      blocks: [
        {
          p: [
            'Informa de las vulnerabilidades a través de la ',
            {
              text: 'política de seguridad en GitHub',
              href: 'https://github.com/openlit/openlit/blob/main/SECURITY.md',
            },
            ', no en un issue público. No envíes por correo claves de API activas, secretos de Vault ni prompts de clientes.',
          ],
        },
      ],
    },
    {
      title: 'Empieza sin escribirnos',
      blocks: [
        {
          p: [
            'Puedes empezar sin contactarnos. La edición autoalojada es gratis bajo Apache 2.0. El sandbox local está explicado en ',
            { text: '/es/sandbox', href: '/sandbox' },
            '. Las claves de API se crean en tu propia interfaz de OpenLIT, en Settings → API Keys. Los precios están en la ',
            { text: 'página de precios', href: '/pricing' },
            '. Las notas de instalación de la CLI están en la ',
            {
              text: 'documentación de la CLI',
              href: 'https://docs.openlit.io/latest/cli/installation',
            },
            '.',
          ],
        },
      ],
    },
    {
      title: 'Otros canales',
      blocks: [
        {
          className: 'leading-relaxed',
          p: [
            'El código está en ',
            { text: 'GitHub', href: 'https://github.com/openlit/openlit' },
            '. El chat de la comunidad está en ',
            { text: 'Discord', href: 'https://discord.com/invite/RbNPvG54' },
            '. Las novedades de la empresa están en ',
            { text: 'LinkedIn', href: 'https://www.linkedin.com/company/openlit/' },
            '. La documentación empieza en ',
            { text: 'docs.openlit.io', href: 'https://docs.openlit.io/latest/overview' },
            '.',
          ],
        },
      ],
    },
  ],
}
