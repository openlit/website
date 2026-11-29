/**
 * Rive runtime and animation files.
 *
 * The WASM runtime is copied from node_modules into public/ at build time by
 * scripts/copy-rive-wasm.mjs, so pages never load it from a third-party CDN.
 * The script fails the build if this version does not match the installed
 * @rive-app/canvas-lite, because the WASM must match the JS that loads it.
 */
export const RIVE_RUNTIME_VERSION = '2.45.1'
export const RIVE_WASM_URL = `/static/rive/rive-${RIVE_RUNTIME_VERSION}.wasm`

export type RiveAsset = {
  /** Path to a .riv file under public/, e.g. /static/rive/harness-loop.riv */
  src: string
  stateMachine: string
  artboard?: string
}

/**
 * Animations exported from the Rive editor. Leave an entry null until its .riv
 * file is committed: the slot then shows its CSS fallback animation instead.
 */
export const RIVE_ASSETS: { harnessLoop: RiveAsset | null } = {
  harnessLoop: null,
}
