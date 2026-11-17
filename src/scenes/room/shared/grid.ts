import { FLOOR_GRID_UNIT } from '../../../models'
import { ROOM_COLS, ROOM_ROWS } from './constants'

// Direccion (x, z) en que se sale de la sala por una puerta.
export type Outward = [number, number]

// Centro (x, z) de la celda del mapa, con la sala centrada en el origen.
export function cellCenter(col: number, row: number): { x: number; z: number } {
  return {
    x: (col + 0.5) * FLOOR_GRID_UNIT - (ROOM_COLS * FLOOR_GRID_UNIT) / 2,
    z: (row + 0.5) * FLOOR_GRID_UNIT - (ROOM_ROWS * FLOOR_GRID_UNIT) / 2,
  }
}

// Hacia donde se sale por una celda de puerta, segun en que borde del mapa esta.
export function outwardOf(col: number, row: number): Outward {
  if (row === 0) return [0, -1]
  if (row === ROOM_ROWS - 1) return [0, 1]
  if (col === 0) return [-1, 0]
  return [1, 0]
}

// La fila sur no es muro alto (la camara la tapa), salvo las esquinas, que
// cierran los costados.
export function isSouthEdgeCell(col: number, row: number): boolean {
  return row === ROOM_ROWS - 1 && col !== 0 && col !== ROOM_COLS - 1
}

export function assertValidMap(map: string[]): void {
  if (map.length !== ROOM_ROWS || map.some((line) => line.length !== ROOM_COLS)) {
    throw new Error(`PrimitiveRoom: el mapa debe medir ${ROOM_COLS}x${ROOM_ROWS} celdas (ver scenes/room/constants.ts).`)
  }
}
