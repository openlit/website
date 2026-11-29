// Copies the Rive WASM runtime into public/ so it is served from openlit.io.
import { copyFileSync, mkdirSync, readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import path from 'node:path'

const require = createRequire(import.meta.url)
const pkgDir = path.dirname(require.resolve('@rive-app/canvas-lite/package.json'))
const { version } = JSON.parse(readFileSync(path.join(pkgDir, 'package.json'), 'utf8'))

const constants = readFileSync(new URL('../constants/rive.ts', import.meta.url), 'utf8')
const expected = constants.match(/RIVE_RUNTIME_VERSION = '([^']+)'/)?.[1]
if (expected !== version) {
  console.error(
    `copy-rive-wasm: constants/rive.ts has RIVE_RUNTIME_VERSION ${expected}, ` +
      `but @rive-app/canvas-lite ${version} is installed. Update the constant.`
  )
  process.exit(1)
}

const outDir = new URL('../public/static/rive/', import.meta.url)
mkdirSync(outDir, { recursive: true })
copyFileSync(path.join(pkgDir, 'rive.wasm'), new URL(`rive-${version}.wasm`, outDir))
console.log(`copy-rive-wasm: public/static/rive/rive-${version}.wasm`)
