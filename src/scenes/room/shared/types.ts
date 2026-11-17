import type { SceneTarget } from '../../types'

// Lo que define una puerta, venga de un cuarto de cajas (primitive) o de
// modelos (model).
export type DoorConfig = {
  color: string
  // Letrero que flota sobre la puerta (HU-03: saber a que sala lleva).
  label?: string
  target?: SceneTarget
}
