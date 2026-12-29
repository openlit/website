import type { TERMS as En_TERMS } from '@/data/terms'

/** /es/terms, a faithful translation. Same shape as data/terms.ts. */
export const TERMS: typeof En_TERMS = {
  title: 'Términos del servicio',
  description:
    'Términos del servicio de OpenLIT: las condiciones de uso del sitio web y del software de OpenLIT, que puede autoalojar gratis bajo la licencia Apache 2.0.',
  schemaDescription: 'Términos que rigen el uso del sitio web y del software de OpenLIT.',
  home: 'Inicio',
  notice:
    'Esta traducción al español se ofrece solo a título informativo. Si hay alguna discrepancia entre la versión en español y la versión en inglés, prevalece la versión en inglés.',
  updated: 'Última actualización: 9 de marzo de 2025',
  sections: [
    {
      title: '1. Aceptación de los términos',
      blocks: [
        {
          p: [
            'Al acceder al sitio web de OpenLIT en ',
            { text: 'https://openlit.io', href: 'https://openlit.io' },
            ' (el “Sitio”) o utilizarlo, usted acepta quedar vinculado por estos Términos del servicio. Si no está de acuerdo, no utilice el Sitio.',
          ],
        },
      ],
    },
    {
      title: '2. Software de código abierto',
      blocks: [
        {
          p: [
            'El software OpenLIT es de código abierto y se distribuye bajo la licencia Apache 2.0. El uso del software se rige por esa licencia, disponible en ',
            {
              text: 'github.com/openlit/openlit/blob/main/LICENSE',
              href: 'https://github.com/openlit/openlit/blob/main/LICENSE',
              newTab: true,
            },
            '. Estos Términos del servicio se aplican únicamente al uso que usted haga de este sitio web, no al uso del software en sí.',
          ],
        },
      ],
    },
    {
      title: '3. Uso del sitio web',
      blocks: [
        { p: ['Usted se compromete a no:'] },
        {
          list: [
            ['Utilizar el Sitio con fines ilícitos'],
            ['Intentar acceder sin autorización a cualquier parte del Sitio'],
            [
              'Extraer datos del Sitio, rastrearlo o indexarlo de una forma que imponga una carga excesiva a nuestros servidores',
            ],
            ['Hacerse pasar por OpenLIT o falsear su relación con OpenLIT'],
          ],
        },
      ],
    },
    {
      title: '4. Propiedad intelectual',
      blocks: [
        {
          p: [
            'Todo el contenido de este Sitio, incluidos los textos, gráficos, logotipos y documentación, es propiedad de OpenLIT o se utiliza bajo licencia. El nombre y el logotipo de OpenLIT son marcas de OpenLIT. Nada de lo contenido en este Sitio le concede una licencia para utilizar nuestras marcas.',
          ],
        },
      ],
    },
    {
      title: '5. Exclusión de garantías',
      blocks: [
        {
          p: [
            'El Sitio se ofrece “tal cual”, sin garantías de ningún tipo, ya sean expresas o implícitas. No garantizamos que el Sitio funcione sin interrupciones ni errores, ni que esté libre de componentes dañinos.',
          ],
        },
      ],
    },
    {
      title: '6. Limitación de responsabilidad',
      blocks: [
        {
          p: [
            'En la máxima medida permitida por la ley, OpenLIT no será responsable de ningún daño indirecto, incidental, especial o consecuente derivado del uso que usted haga del Sitio.',
          ],
        },
      ],
    },
    {
      title: '7. Enlaces de terceros',
      blocks: [
        {
          p: [
            'El Sitio puede contener enlaces a sitios web de terceros. No somos responsables del contenido ni de las prácticas de privacidad de esos sitios.',
          ],
        },
      ],
    },
    {
      title: '8. Cambios en estos términos',
      blocks: [
        {
          p: [
            'Podemos actualizar estos Términos periódicamente. Si continúa utilizando el Sitio después de los cambios, se entenderá que acepta los Términos actualizados.',
          ],
        },
      ],
    },
    {
      title: '9. Contacto',
      blocks: [
        {
          p: [
            '¿Tiene preguntas sobre estos Términos? Escríbanos a ',
            { text: 'contact@openlit.io', href: 'mailto:contact@openlit.io' },
            '.',
          ],
        },
      ],
    },
  ],
}
