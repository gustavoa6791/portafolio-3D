import { FLOOR_GRID_UNIT } from '../../../models'

// Todas las salas miden 14 columnas x 12 filas de celdas, centradas en el
// origen, con paredes de 4 de alto. PrimitiveRoom valida que cada mapa tenga
// este tamaño; la camara usa ROOM_CAMERA_BOUNDS pa detenerse cuando el borde
// sur del piso y los muros de los costados entran en pantalla.
export const ROOM_COLS = 14
export const ROOM_ROWS = 12
export const WALL_HEIGHT = 4

// Piso: 0.15 de grosor con la superficie en y = 0.05.
export const FLOOR_THICKNESS = 0.15
export const FLOOR_TOP = 0.05

export const DOOR_HEIGHT = 3
// Grosor de los colisionadores invisibles que encierran la celda de afuera de
// una puerta (costados y fondo) pa que el personaje no se salga de ahi.
export const DOOR_BLOCKER_THICKNESS = 0.4

// Reborde bajo de la fila sur y grosor de su colision invisible.
export const EDGE_HEIGHT = 0.3
export const EDGE_THICKNESS = 0.5

// Letrero flotante de cada puerta: se dibuja sobre el borde superior del muro.
export const LABEL_HEIGHT = WALL_HEIGHT + 0.9
export const LABEL_FONT_SIZE = 0.7

export const COLORS = {
  wall: '#4d4d4d',
  floor: '#e0e0e0',
  path: '#a6a6a6',
  slab: '#bdb8c8',
  shadow: '#000000',
  edge: '#2b2b2b',
  labelText: '#ffffff',
  labelOutline: '#000000',
}

export const ROOM_CAMERA_BOUNDS = {
  // Z del borde sur del piso (la fila de abajo, la mas cercana a la camara).
  southEdgeZ: (ROOM_ROWS * FLOOR_GRID_UNIT) / 2,
  // X del borde exterior de las paredes de los costados.
  halfWidthX: (ROOM_COLS * FLOOR_GRID_UNIT) / 2,
  wallHeight: WALL_HEIGHT,
}
