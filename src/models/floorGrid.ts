import type { FloorName } from './floor'
import { floorSizes } from './floorSizes'

// Unidad base de la grilla = tamaño del tile mas chico (2x2).
export const FLOOR_GRID_UNIT = 2

// Una celda del mapa: el nombre del tile, con `@90` pa girarlo 90° (una pieza
// de 4x2 pasa a ocupar 2x4: sirve pa tramos verticales).
export type FloorCellToken = FloorName | `${FloorName}@90`

export function parseFloorCell(cell: FloorCellToken): { model: FloorName; rotated: boolean } {
  const [name, rotation] = cell.split('@')
  return { model: name as FloorName, rotated: rotation === '90' }
}

// Tamaño [ancho, fondo] de una pieza ya girada o no.
function footprint(model: FloorName, rotated: boolean): [number, number] {
  const [width, depth] = floorSizes[model]
  return rotated ? [depth, width] : [width, depth]
}

// (col, row) = la celda donde arranca la esquina de la pieza (no el centro).
// Devuelve la posicion de mundo del CENTRO, calculada segun el tamaño real
// de esa pieza (girada si `rotated`).
export function floorGridPosition(col: number, row: number, model: FloorName, rotated = false): [number, number] {
  const [width, depth] = footprint(model, rotated)
  const x = col * FLOOR_GRID_UNIT + width / 2
  const z = row * FLOOR_GRID_UNIT + depth / 2
  return [x, z]
}

export type FloorGridCell = FloorCellToken | null

export type FloorGridPlacement = {
  model: FloorName
  x: number
  z: number
  // Giro alrededor de Y en radianes (0 o PI / 2).
  rotY: number
}

// Compila un mapa visual (como un mapa ASCII de editor de niveles) a
// posiciones de mundo. Cada fila del array es una fila del piso; cada
// celda es el nombre del tile (va en su esquina superior-izquierda) o
// `null` (vacio, o tapado por una pieza vecina mas grande).
//
// Una pieza de 4x4 (2x2 celdas) se escribe UNA sola vez en su celda ancla
// — las otras 3 celdas que ocupa deben quedar en `null`. El compilador
// valida que el tamaño real de la pieza coincida con los `null` alrededor;
// si no coincide, o si dos piezas chocan, tira error con la celda exacta.
export function compileFloorGrid(matrix: FloorGridCell[][]): FloorGridPlacement[] {
  const claimed: boolean[][] = matrix.map((row) => row.map(() => false))
  const placements: FloorGridPlacement[] = []

  for (let row = 0; row < matrix.length; row++) {
    for (let col = 0; col < matrix[row].length; col++) {
      const cell = matrix[row][col]
      if (cell === null) continue
      if (claimed[row][col]) {
        throw new Error(
          `floorGrid: celda [${row}][${col}] ya esta tomada por otra pieza, no deberia tener "${cell}" — usa null.`,
        )
      }

      const { model, rotated } = parseFloorCell(cell)
      const [width, depth] = footprint(model, rotated)
      const spanCols = width / FLOOR_GRID_UNIT
      const spanRows = depth / FLOOR_GRID_UNIT
      if (!Number.isInteger(spanCols) || !Number.isInteger(spanRows)) {
        throw new Error(
          `floorGrid: "${model}" mide ${width}x${depth}, no es multiplo de ${FLOOR_GRID_UNIT} (unidad de grilla).`,
        )
      }

      for (let r = row; r < row + spanRows; r++) {
        for (let c = col; c < col + spanCols; c++) {
          if (r >= matrix.length || c >= matrix[r].length) {
            throw new Error(
              `floorGrid: "${model}" en [${row}][${col}] se sale de la grilla (necesita ${spanCols}x${spanRows} celdas).`,
            )
          }
          if (r === row && c === col) continue // la celda ancla
          if (matrix[r][c] !== null) {
            throw new Error(
              `floorGrid: "${model}" en [${row}][${col}] choca con "${matrix[r][c]}" en [${r}][${c}] — esa celda deberia ser null (la tapa la pieza grande).`,
            )
          }
          claimed[r][c] = true
        }
      }
      claimed[row][col] = true

      const [x, z] = floorGridPosition(col, row, model, rotated)
      placements.push({ model, x, z, rotY: rotated ? Math.PI / 2 : 0 })
    }
  }

  return placements
}
