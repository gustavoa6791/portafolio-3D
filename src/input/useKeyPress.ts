import { useEffect, useState } from 'react'
import { isTyping } from './isTyping'

// Cuenta las veces que se oprime una tecla (mantenerla no suma). Pa cosas de una
// vez como saltar; pa caminar esta useArrowKeys.
export function useKeyPress(key: string) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.repeat || isTyping(e) || e.key.toLowerCase() !== key.toLowerCase()) return
      setCount((c) => c + 1)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [key])

  return count
}
