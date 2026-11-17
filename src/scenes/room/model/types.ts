import type { WallSide } from './walls/layout'

// Donde cae una puerta: lo deduce ModelRoom de la posicion de su letra en la
// matriz de paredes.
export type DoorPlacement = {
  side: WallSide
  // Centro del modulo de 4 sobre la pared: x en 'top', z en 'left'/'right'.
  at: number
}
