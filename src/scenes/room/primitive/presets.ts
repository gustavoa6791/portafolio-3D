import type { SceneTarget } from '../../types'
import { SECTIONS } from '../../sections'
import type { SectionId } from '../../sections'
import { SPAWNS } from '../../spawns'
import { ROOM_COLS, ROOM_ROWS } from '../shared/constants'
import type { DoorConfig } from '../shared/types'

// Pared donde esta la puerta de regreso al Hub de una sala de una sola salida.
export type ExitSide = 'bottom' | 'left' | 'right'


// Sala vacia con una sola puerta `b` y una losa clara delante (adentro).
// `index` es la columna de la puerta si esta abajo, o su fila si esta en una
// pared lateral. Los spawns salen del mismo numero (spawns.ts).
export function singleExitMap(side: ExitSide, index: number): string[] {
  const grid: string[][] = Array.from({ length: ROOM_ROWS }, (_, row) =>
    Array.from<unknown, string>({ length: ROOM_COLS }, (_, col) =>
      row === 0 || row === ROOM_ROWS - 1 || col === 0 || col === ROOM_COLS - 1 ? '#' : '.',
    ),
  )
  if (side === 'bottom') {
    grid[ROOM_ROWS - 1][index] = 'b'
    grid[ROOM_ROWS - 2][index] = 's'
  } else if (side === 'right') {
    grid[index][ROOM_COLS - 1] = 'b'
    grid[index][ROOM_COLS - 2] = 's'
  } else {
    grid[index][0] = 'b'
    grid[index][1] = 's'
  }
  return grid.map((row) => row.join(''))
}

// Puerta `b` de regreso al Hub: lleva el color de la seccion y dice HUB.
export function exitToHub(section: SectionId): Record<string, DoorConfig> {
  const target: SceneTarget = { scene: 'hub', spawn: SPAWNS.hub.from[section] }
  return { b: { color: SECTIONS[section].color, label: 'HUB', target } }
}
