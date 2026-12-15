import type { SceneTarget } from '../../types'

// Datos de una puerta, sea de cajas o de modelos.
export type DoorConfig = {
  color: string
  // Letrero que flota sobre la puerta (HU-03: saber a que sala lleva).
  label?: string
  target?: SceneTarget
}
