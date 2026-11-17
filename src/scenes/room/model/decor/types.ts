import type { DecorName } from '../../../../models'
import type { WallSide } from '../walls/layout'

type Base = {
  name: DecorName // nombre en models/decor.ts
  // Altura del origen del modelo sobre el piso (0.05). En objetos de piso
  // sirve pa ponerlos encima de una mesa (y = 1.05); en los de pared, pa
  // subirlos al muro.
  y?: number
  scale?: number
  // Colisionador: true = caja del tamaño del modelo. Por defecto lo llevan los
  // objetos de piso y no los de pared; los pequeños (velas, botellas, platos)
  // deben ir en false.
  collide?: boolean
  // Grados de apertura de la tapa, pa los modelos con una pieza `*_lid` (los
  // cofres: chest, chestGold). Sin esto quedan cerrados.
  open?: number
}

// Objeto de piso: posicion (x, z) y giro en grados alrededor de Y.
export type FloorDecor = Base & { x: number; z: number; rot?: number }

// Objeto de pared: en que pared (top = fondo, left, right) y donde a lo largo
// de ella (x en top, z en left/right). Los modelos de pared (banderas,
// antorchas, estantes) tienen el origen en la linea central del muro y miran
// hacia adentro de la sala.
export type WallDecor = Base & { wall: WallSide; at: number }

export type DecorItem = FloorDecor | WallDecor
