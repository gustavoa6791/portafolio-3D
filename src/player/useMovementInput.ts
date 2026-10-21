import { useCallback } from 'react'
import { useArrowKeys } from '../input'

// Direccion de movimiento deseada en el plano del piso, normalizada
// (x = derecha, z = hacia la camara). (0, 0) = quieto.
export type MovementIntent = { x: number; z: number }

// Traduce el teclado a una intencion de movimiento. Es lo unico que sabe de
// teclas: pa usar joystick o gamepad se escribe otro hook con la misma firma
// y ControllableCharacter no cambia. Devuelve una funcion pa leerla en cada
// frame sin provocar renders.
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
