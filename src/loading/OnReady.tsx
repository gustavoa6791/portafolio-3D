import { useEffect } from 'react'

// Solo aparece cuando ya cargo todo, asi que sirve pa avisar "escena lista".
export function OnReady({ onReady }: { onReady: () => void }) {
  useEffect(() => {
    onReady()
  }, [onReady])
  return null
}
