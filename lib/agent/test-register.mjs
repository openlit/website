import { registerHooks } from 'node:module'

const ROOT = new URL('../../', import.meta.url)

// The path aliases of tsconfig.json: '@/data/home', 'lib/i18n/numbers'.
const unalias = (specifier) =>
  /^(@\/)?(data|lib|locales)\//.test(specifier)
    ? new URL(specifier.replace(/^@\//, ''), ROOT).href
    : specifier

// Relative imports without an extension are .ts files, and every .ts file is an ES module.
registerHooks({
  resolve(specifier, context, nextResolve) {
    const own = unalias(specifier)
    // Only this site's files: packages in node_modules resolve as usual.
    const bare =
      /^(\.{1,2}\/|file:)/.test(own) &&
      !/\.[a-z]+$/i.test(own) &&
      !context.parentURL?.includes('/node_modules/')
    const result = nextResolve(bare ? `${own}.ts` : own, context)
    // Next imports JSON without the attribute Node asks for.
    if (result.url.endsWith('.json')) return { ...result, importAttributes: { type: 'json' } }
    return result.url.endsWith('.ts') ? { ...result, format: 'module-typescript' } : result
  },
})
