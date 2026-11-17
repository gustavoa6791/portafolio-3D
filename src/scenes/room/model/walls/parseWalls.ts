import { CORNERS, HALF_D, HALF_W, WALL_COLS, WALL_MODULE, WALL_ROWS } from './layout'
import type { CornerPlacement, WallSide } from './layout'
import { CORNER_NAMES, isCornerName } from './pieces'
import type { CornerName } from './pieces'

export const EMPTY = 'null'

export type WallSlot = { name: string; side: WallSide; at: number }
export type CornerSlot = CornerPlacement & { model: CornerName }

// Lee la matriz de paredes: texto con una fila por linea y una celda por
// palabra (separadas por espacios), WALL_COLS x WALL_ROWS. Cada celda es el
// nombre de un modelo (pieces.ts), el nombre de una puerta (el `doors` de la
// sala) o `null`. Devuelve los tramos y las esquinas con su posicion de mundo.
// Es pura: los errores salen con la fila y columna exactas.
//
//   esquinas (las 4 puntas)  -> un nombre de CORNER_NAMES
//   resto del perimetro      -> modelo, puerta o null (sin pared)
//   interior y fila de abajo -> null (esa fila no lleva muro, solo esquinas)
export function parseWalls(text: string): { slots: WallSlot[]; corners: CornerSlot[] } {
  const grid = text
    .trim()
    .split('\n')
    .map((line) => line.trim().split(/\s+/))

  if (grid.length !== WALL_ROWS || grid.some((cells) => cells.length !== WALL_COLS)) {
    const got = grid.map((cells) => cells.length).join(',')
    throw new Error(`parseWalls: la matriz debe medir ${WALL_COLS} columnas x ${WALL_ROWS} filas (filas leidas: ${grid.length}, columnas por fila: ${got}).`)
  }

  const slots: WallSlot[] = []
  const corners: CornerSlot[] = []
  const lastCol = WALL_COLS - 1
  const lastRow = WALL_ROWS - 1

  grid.forEach((cells, row) =>
    cells.forEach((name, col) => {
      const where = `fila ${row}, col ${col}`
      const isCorner = (col === 0 || col === lastCol) && (row === 0 || row === lastRow)

      if (isCorner) {
        if (!isCornerName(name)) throw new Error(`parseWalls: la esquina (${where}) debe ser uno de [${CORNER_NAMES.join(', ')}], no '${name}'.`)
        const key = `${row === 0 ? 't' : 'b'}${col === 0 ? 'l' : 'r'}` as keyof typeof CORNERS
        corners.push({ ...CORNERS[key], model: name })
        return
      }

      const onTop = row === 0
      const onSide = col === 0 || col === lastCol
      if (!onTop && !onSide) {
        if (name !== EMPTY) throw new Error(`parseWalls: solo el perimetro lleva pared; '${name}' (${where}) debe ser ${EMPTY}.`)
        return
      }
      if (row === lastRow) {
        if (name !== EMPTY) throw new Error(`parseWalls: la fila de abajo no lleva muro; '${name}' (${where}) debe ser ${EMPTY}.`)
        return
      }
      if (name === EMPTY) return

      if (onTop) slots.push({ name, side: 'top', at: -HALF_W + WALL_MODULE * col })
      else slots.push({ name, side: col === 0 ? 'left' : 'right', at: -HALF_D + WALL_MODULE * row })
    }),
  )

  return { slots, corners }
}
