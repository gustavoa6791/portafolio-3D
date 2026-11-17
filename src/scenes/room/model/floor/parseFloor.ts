import { floors } from '../../../../models'
import type { FloorCellToken, FloorGridCell } from '../../../../models'
import { ROOM_COLS, ROOM_ROWS } from '../../shared/constants'

export const EMPTY = 'null'

// Lee la matriz de piso: texto con una fila por linea y una celda por palabra
// (separadas por espacios), ROOM_COLS x ROOM_ROWS. Cada celda es un nombre de
// models/floor.ts o `null`. Una pieza mas grande que 2x2 se escribe una sola
// vez (en su celda de arriba a la izquierda) y las celdas que tapa van en
// `null`; compileFloorGrid valida que cuadre. Un `@90` al final del nombre gira
// la pieza 90° (stoneWideGrate@90 ocupa 2x4 en vez de 4x2).
export function parseFloor(text: string): FloorGridCell[][] {
  const grid = text
    .trim()
    .split('\n')
    .map((line) => line.trim().split(/\s+/))

  if (grid.length !== ROOM_ROWS || grid.some((cells) => cells.length !== ROOM_COLS)) {
    const got = grid.map((cells) => cells.length).join(',')
    throw new Error(`parseFloor: la matriz debe medir ${ROOM_COLS} columnas x ${ROOM_ROWS} filas (filas leidas: ${grid.length}, columnas por fila: ${got}).`)
  }

  return grid.map((cells, row) =>
    cells.map((name, col) => {
      if (name === EMPTY) return null
      const [model, rotation] = name.split('@')
      if (!(model in floors)) throw new Error(`parseFloor: '${model}' (fila ${row}, col ${col}) no esta en models/floor.ts.`)
      if (rotation !== undefined && rotation !== '90') throw new Error(`parseFloor: '${name}' (fila ${row}, col ${col}): el unico giro valido es @90.`)
      return name as FloorCellToken
    }),
  )
}
