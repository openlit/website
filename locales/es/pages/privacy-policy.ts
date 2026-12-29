import type { PRIVACY as En_PRIVACY } from '@/data/privacy-policy'

const MAIL = { text: 'contact@openlit.io', href: 'mailto:contact@openlit.io' }

/** /es/privacy-policy, a faithful translation. Same shape as data/privacy-policy.ts. */
export const PRIVACY: typeof En_PRIVACY = {
  title: 'Política de privacidad',
  description:
    'Política de privacidad de OpenLIT: cómo recopilamos, usamos y protegemos la información en nuestro sitio. OpenLIT autoalojado no nos envía telemetría.',
  schemaDescription: 'Cómo OpenLIT recopila, usa y protege la información en openlit.io.',
  home: 'Inicio',
  notice:
    'Esta traducción al español se ofrece solo a título informativo. Si hay alguna discrepancia entre la versión en español y la versión en inglés, prevalece la versión en inglés.',
  updated: 'Última actualización: 9 de marzo de 2025',
  sections: [
    {
      title: '1. Información general',
      blocks: [
        {
          p: [
            'OpenLIT (“nosotros” o “nuestro”) gestiona el sitio web ',
            { text: 'https://openlit.io', href: 'https://openlit.io' },
            '. Esta Política de privacidad explica cómo tratamos la información cuando usted visita nuestro sitio web o utiliza nuestro software de código abierto.',
          ],
        },
      ],
    },
    {
      title: '2. Información que recopilamos',
      blocks: [
        {
          p: [
            { strong: 'Analítica del sitio web:' },
            ' Utilizamos Google Analytics (GA4) para recopilar datos de uso anónimos, como las páginas visitadas, el tiempo en el sitio y la región geográfica. Estos datos se agregan y no identifican a usuarios individuales.',
          ],
        },
        {
          p: [
            { strong: 'Información de contacto:' },
            ' Si nos escribe por correo electrónico a ',
            MAIL,
            ', recibimos y guardamos su dirección de correo y el contenido del mensaje para responder a su consulta.',
          ],
        },
        {
          p: [
            { strong: 'Software autoalojado:' },
            ' OpenLIT es una plataforma de código abierto que usted despliega en su propia infraestructura. No recopilamos, consultamos ni almacenamos ningún dato de telemetría procesado por su instalación de OpenLIT.',
          ],
        },
      ],
    },
    {
      title: '3. Cómo usamos la información',
      blocks: [
        { p: ['Usamos la información recopilada para:'] },
        {
          list: [
            ['Entender cómo usan los visitantes nuestro sitio web y mejorar el contenido'],
            ['Responder a consultas y solicitudes de soporte'],
            ['Supervisar el rendimiento y la seguridad del sitio web'],
          ],
        },
      ],
    },
    {
      title: '4. Servicios de terceros',
      blocks: [
        {
          p: [
            'Nuestro sitio web utiliza los siguientes servicios de terceros, que pueden recopilar datos según sus propias políticas de privacidad:',
          ],
        },
        {
          list: [
            [{ strong: 'Google Analytics (GA4)' }, ': analítica de uso anónima'],
            [
              { strong: 'GitHub' },
              ': mostramos estadísticas públicas del repositorio a través de la API de GitHub',
            ],
          ],
        },
      ],
    },
    {
      title: '5. Cookies',
      blocks: [
        {
          p: [
            'Nuestro sitio web utiliza una única cookie funcional (',
            { code: 'theme' },
            ') para recordar si prefiere el modo claro u oscuro. Google Analytics puede instalar cookies adicionales con fines analíticos. Puede desactivar las cookies en la configuración de su navegador.',
          ],
        },
      ],
    },
    {
      title: '6. Conservación de los datos',
      blocks: [
        {
          p: [
            'Los datos analíticos se conservan según la configuración de retención predeterminada de Google Analytics (26 meses). La correspondencia por correo electrónico se conserva durante el tiempo necesario para atender su consulta.',
          ],
        },
      ],
    },
    {
      title: '7. Sus derechos',
      blocks: [
        {
          p: [
            'Según el lugar donde se encuentre, puede tener derecho a acceder a los datos personales que tengamos sobre usted, corregirlos o eliminarlos. Para ejercer estos derechos, escríbanos a ',
            MAIL,
            '.',
          ],
        },
      ],
    },
    {
      title: '8. Cambios en esta política',
      blocks: [
        {
          p: [
            'Podemos actualizar esta Política de privacidad periódicamente. Los cambios se reflejarán en la fecha de actualización que figura al principio de esta página.',
          ],
        },
      ],
    },
    {
      title: '9. Contacto',
      blocks: [
        {
          p: ['¿Tiene preguntas sobre esta Política de privacidad? Escríbanos a ', MAIL, '.'],
        },
      ],
    },
  ],
}
