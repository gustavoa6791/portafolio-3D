import { FLOOR_GRID_UNIT } from '../../../../models'
import { ROOM_COLS, ROOM_ROWS } from '../../shared/constants'
import type { Outward } from '../../shared/grid'

// Los muros miden 4 de largo, 4 de alto y 1 de grueso. La cara bonita mira a +z
// (hacia adentro).
export const WALL_MODULE = 4

// Los muros van en el borde del piso, con las esquinas en las 4 puntas.
export const HALF_W = (ROOM_COLS * FLOOR_GRID_UNIT) / 2 // 14
export const HALF_D = (ROOM_ROWS * FLOOR_GRID_UNIT) / 2 // 12

export type WallSide = 'top' | 'left' | 'right'

// Mapa de paredes: 8 x 7 con las esquinas en las puntas. Solo cuenta el borde y
// abajo no hay muro.
export const WALL_COLS = ROOM_COLS / 2 + 1
export const WALL_ROWS = ROOM_ROWS / 2 + 1

// Posicion de la pieza, giro (+z local mirando adentro) y direccion de salida.
export const SIDE_LAYOUT: Record<WallSide, { x: (at: number) => number; z: (at: number) => number; rotY: number; out: Outward }> = {
  top: { x: (at) => at, z: () => -HALF_D, rotY: 0, out: [0, -1] },
  left: { x: () => -HALF_W, z: (at) => at, rotY: Math.PI / 2, out: [-1, 0] },
  right: { x: () => HALF_W, z: (at) => at, rotY: -Math.PI / 2, out: [1, 0] },
}

// Esquinas: el modelo tiene brazos hacia -x y +z locales.
export type CornerPlacement = { x: number; z: number; rotY: number }
export const CORNERS: Record<'tl' | 'tr' | 'bl' | 'br', CornerPlacement> = {
  tr: { x: HALF_W, z: -HALF_D, rotY: 0 },
  tl: { x: -HALF_W, z: -HALF_D, rotY: Math.PI / 2 },
  bl: { x: -HALF_W, z: HALF_D, rotY: Math.PI },
  br: { x: HALF_W, z: HALF_D, rotY: -Math.PI / 2 },
}
