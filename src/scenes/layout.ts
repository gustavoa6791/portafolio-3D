import { FLOOR_GRID_UNIT } from '../props'

// Todas las salas miden 14 columnas x 12 filas de celdas, centradas en el
// origen, con paredes de 4 de alto. PrimitiveRoom valida que cada mapa tenga
// este tamaño; App usa los limites de abajo pa que la camara se detenga
// cuando el borde sur del piso y los muros de los costados entran en pantalla.
export const ROOM_COLS = 14
export const ROOM_ROWS = 12
export const WALL_HEIGHT = 4

export const ROOM_CAMERA_BOUNDS = {
  // Z del borde sur del piso (la fila de abajo, la mas cercana a la camara).
  southEdgeZ: (ROOM_ROWS * FLOOR_GRID_UNIT) / 2,
  // X del borde exterior de las paredes de los costados.
  halfWidthX: (ROOM_COLS * FLOOR_GRID_UNIT) / 2,
  wallHeight: WALL_HEIGHT,
}
