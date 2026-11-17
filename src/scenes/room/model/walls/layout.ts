import { FLOOR_GRID_UNIT } from '../../../../models'
import { ROOM_COLS, ROOM_ROWS } from '../../shared/constants'
import type { Outward } from '../../shared/grid'

// Las paredes con modelo (wall.glb, wall_doorway.glb, wall_corner.glb) miden
// 4 de largo, 4 de alto y 1 de grosor, centradas en su linea. Eje del muro =
// x local; la cara que mira al interior de la sala es +z local.
export const WALL_MODULE = 4

// Las lineas de muro pasan por el borde del piso. Las esquinas van en las
// cuatro puntas y sus brazos (2 de largo) llegan hasta el primer modulo.
export const HALF_W = (ROOM_COLS * FLOOR_GRID_UNIT) / 2 // 14
export const HALF_D = (ROOM_ROWS * FLOOR_GRID_UNIT) / 2 // 12

export type WallSide = 'top' | 'left' | 'right'

// Matriz de paredes: una celda por modulo de 4, mas una celda de esquina en
// cada punta (8 columnas x 7 filas). Solo se usa el perimetro; la fila de
// abajo no lleva muro (solo las esquinas).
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
