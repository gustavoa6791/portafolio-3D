import { useEffect, useRef } from 'react'
import { isTyping } from './isTyping'

export type ArrowKeyState = {
  forward: boolean
  backward: boolean
  left: boolean
  right: boolean
}

const KEY_MAP: Record<string, keyof ArrowKeyState> = {
  ArrowUp: 'forward',
  ArrowDown: 'backward',
  ArrowLeft: 'left',
  ArrowRight: 'right',
}

export function useArrowKeys() {
  const keys = useRef<ArrowKeyState>({
    forward: false,
    backward: false,
    left: false,
    right: false,
  })

  useEffect(() => {
    const handleKey = (pressed: boolean) => (e: KeyboardEvent) => {
      const key = KEY_MAP[e.key]
      // Al escribir, la flecha mueve el cursor; soltarla si libera al personaje.
      if (!key || (pressed && isTyping(e))) return
      e.preventDefault()
      keys.current[key] = pressed
    }
    const onDown = handleKey(true)
    const onUp = handleKey(false)

    window.addEventListener('keydown', onDown)
    window.addEventListener('keyup', onUp)
    return () => {
      window.removeEventListener('keydown', onDown)
      window.removeEventListener('keyup', onUp)
    }
  }, [])

  return keys
}
