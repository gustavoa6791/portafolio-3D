import { CORNERS, HALF_D, HALF_W, WALL_COLS, WALL_MODULE, WALL_ROWS } from './layout'
import type { CornerPlacement, WallSide } from './layout'
import { CORNER_NAMES, isCornerName } from './pieces'
import type { CornerName } from './pieces'

export const EMPTY = 'null'

export type WallSlot = { name: string; side: WallSide; at: number }
export type CornerSlot = CornerPlacement & { model: CornerName }

// Lee el mapa de paredes: una palabra por celda (muro, puerta o `null`) y dice
// donde va cada cosa. Si algo esta mal, dice fila y columna.
//
// 4 puntas             -> una esquina (CORNER_NAMES)
// resto del borde      -> muro, puerta o null
// centro y fila de abajo -> null (abajo solo van las esquinas)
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
