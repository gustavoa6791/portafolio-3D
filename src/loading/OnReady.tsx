import { useEffect } from 'react'

// Se monta solo cuando todo lo que suspende dentro del mismo <Suspense> ya
// cargo (modelos, wasm de la fisica), asi que sirve de senal de "escena lista".
export function OnReady({ onReady }: { onReady: () => void }) {
  useEffect(() => {
    onReady()
  }, [onReady])
  return null
}
