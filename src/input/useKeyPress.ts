import { useEffect, useState } from 'react'
import { isTyping } from './isTyping'

// Cuenta pulsaciones "frescas" de una tecla (ignora auto-repeat al mantenerla
// apretada). Pensado para triggers de una sola vez (saltar, atacar), no para
// estado sostenido — para eso esta useArrowKeys.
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
