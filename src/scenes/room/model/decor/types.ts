import type { DecorName } from '../../../../models'
import type { WallSide } from '../walls/layout'

type Base = {
  name: DecorName // nombre en models/decor.ts
  // Altura sobre el piso. Sirve pa poner cosas sobre una mesa (1.05) o subirlas en
  // la pared.
  y?: number
  scale?: number
  // true = no se atraviesa. Por defecto si en el piso y no en la pared; lo chiquito
  // (velas, botellas, platos) ponlo en false.
  collide?: boolean
  // Cuanto se abre la tapa de los cofres (grados). Sin esto, cerrado.
  open?: number
}

// Objeto de piso: posicion (x, z) y giro en grados alrededor de Y.
export type FloorDecor = Base & { x: number; z: number; rot?: number }

// En la pared: cual (top = fondo, left, right) y en que punto de ella (x arriba,
// z a los lados). Ya vienen mirando hacia adentro.
export type WallDecor = Base & { wall: WallSide; at: number }

export type DecorItem = FloorDecor | WallDecor
