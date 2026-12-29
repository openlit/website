/**
 * RFC 9727 API catalog, served at /.well-known/api-catalog. It tells an agent
 * where the public API is described (OpenAPI), where the docs and the
 * llms.txt files are, and how the API is authorised.
 */
const SITE = 'https://openlit.io'

export const API_CATALOG_TYPE =
  'application/linkset+json; profile="https://www.rfc-editor.org/info/rfc9727"'

export function apiCatalog() {
  return {
    linkset: [
      {
        anchor: `${SITE}/api/v1`,
        'service-desc': [
          { href: `${SITE}/openapi.json`, type: 'application/vnd.oai.openapi+json' },
        ],
        'service-doc': [{ href: 'https://docs.openlit.io', type: 'text/html' }],
        'service-meta': [
          {
            href: `${SITE}/.well-known/oauth-protected-resource`,
            type: 'application/json',
          },
        ],
        describedby: [
          { href: `${SITE}/llms.txt`, type: 'text/plain' },
          { href: `${SITE}/llms-full.txt`, type: 'text/plain' },
        ],
      },
    ],
  }
}
