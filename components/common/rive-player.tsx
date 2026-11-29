'use client'

import { Fit, Layout, RuntimeLoader, useRive } from '@rive-app/react-canvas-lite'
import { RIVE_WASM_URL, type RiveAsset } from 'constants/rive'

// Serve the runtime from openlit.io only: no unpkg or jsdelivr requests.
RuntimeLoader.setWasmUrl(RIVE_WASM_URL)
RuntimeLoader.setWasmFallbackUrl(null)

export default function RivePlayer({
  asset,
  onReady,
  onError,
}: {
  asset: RiveAsset
  onReady: () => void
  onError: () => void
}) {
  const { RiveComponent } = useRive(
    {
      src: asset.src,
      artboard: asset.artboard,
      stateMachines: asset.stateMachine,
      autoplay: true,
      autoBind: true,
      layout: new Layout({ fit: Fit.Contain }),
      onLoad: onReady,
      onLoadError: onError,
    },
    { shouldUseIntersectionObserver: true }
  )

  return <RiveComponent className="h-full w-full" />
}
