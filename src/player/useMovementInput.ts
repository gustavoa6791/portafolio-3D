import { useCallback } from 'react'
import { useArrowKeys } from '../input'

// Hacia donde quiere ir (x = derecha, z = a la camara). (0, 0) = quieto.
export type MovementIntent = { x: number; z: number }

// Pasa el teclado a direccion. Es lo unico que sabe de teclas: pa un control de
// juego se cambia solo esto.
export function useMovementInput(disabled: boolean) {
  const keys = useArrowKeys()

  return useCallback((): MovementIntent => {
    if (disabled) return { x: 0, z: 0 }
    const { forward, backward, left, right } = keys.current
    const x = (right ? 1 : 0) - (left ? 1 : 0)
    const z = (backward ? 1 : 0) - (forward ? 1 : 0)
    const length = Math.hypot(x, z)
    return length === 0 ? { x: 0, z: 0 } : { x: x / length, z: z / length }
  }, [disabled, keys])
}
