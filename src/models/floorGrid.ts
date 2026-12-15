import type { FloorName } from './floor'
import { floorSizes } from './floorSizes'

// Unidad base de la grilla = tamaño del tile mas chico (2x2).
export const FLOOR_GRID_UNIT = 2

// Una celda del mapa: nombre del piso. Con `@90` se gira (4x2 queda 2x4).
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

// (col, row) es la esquina de la pieza; devuelve donde va su centro.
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

// Convierte el mapa escrito en posiciones. Cada celda es un piso o `null`.
// Una pieza grande se escribe una vez, arriba a la izquierda, y las celdas que
// tapa van en `null`. Si no cuadra o dos se chocan, dice en que celda.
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
