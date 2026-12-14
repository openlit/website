import { registerHooks } from 'node:module'

// Relative imports without an extension are .ts files, and every .ts file is an ES module.
registerHooks({
  resolve(specifier, context, nextResolve) {
    const bare =
      (specifier.startsWith('./') || specifier.startsWith('../')) && !/\.[a-z]+$/i.test(specifier)
    const result = nextResolve(bare ? `${specifier}.ts` : specifier, context)
    return result.url.endsWith('.ts') ? { ...result, format: 'module-typescript' } : result
  },
})
