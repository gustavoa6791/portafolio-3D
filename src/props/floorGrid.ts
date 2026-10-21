import { floorTileSizes } from './floorTileSizes'
import type { floorTiles } from './floorTiles'

// Unidad base de la grilla = tamaño del tile mas chico (2x2).
export const FLOOR_GRID_UNIT = 2

// (col, row) = la celda donde arranca la esquina de la pieza (no el centro).
// Devuelve la posicion de mundo del CENTRO, calculada segun el tamaño real
// de esa pieza.
export function floorGridPosition(col: number, row: number, model: keyof typeof floorTiles): [number, number] {
  const [width, depth] = floorTileSizes[model]
  const x = col * FLOOR_GRID_UNIT + width / 2
  const z = row * FLOOR_GRID_UNIT + depth / 2
  return [x, z]
}

export type FloorGridCell = keyof typeof floorTiles | null

export type FloorGridPlacement = {
  model: keyof typeof floorTiles
  x: number
  z: number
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
      const model = matrix[row][col]
      if (model === null) continue
      if (claimed[row][col]) {
        throw new Error(
          `floorGrid: celda [${row}][${col}] ya esta tomada por otra pieza, no deberia tener "${model}" — usa null.`,
        )
      }

      const [width, depth] = floorTileSizes[model]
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

      const [x, z] = floorGridPosition(col, row, model)
      placements.push({ model, x, z })
    }
  }

  return placements
}
