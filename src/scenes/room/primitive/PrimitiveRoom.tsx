import { CuboidCollider, RigidBody } from '@react-three/rapier'
import type { ReactNode } from 'react'
import { FLOOR_GRID_UNIT } from '../../../models'
import type { NavigateHandler } from '../../types'
import { COLORS, FLOOR_THICKNESS, FLOOR_TOP, ROOM_COLS, ROOM_ROWS } from '../shared/constants'
import { Door } from './Door'
import type { DoorConfig } from './Door'
import { assertValidMap, cellCenter, isSouthEdgeCell, outwardOf } from '../shared/grid'
import { Floor } from '../shared/primitives'
import { SouthEdge } from '../shared/SouthEdge'
import { Wall } from './Wall'

// Sala hecha con cajas desde un dibujo en texto (un caracter = celda de 2x2):
//
// #  pared (abajo es solo un borde bajo, pa no tapar la camara)
// .  piso
// +  camino (mas oscuro)
// s  losa clara frente a una puerta
// otra letra = puerta (ver `doors` y Door.tsx): 2 de ancho, 3 de alto. El
// personaje se mete en el negro y ahi cambia de sala.
type PrimitiveRoomProps = {
  map: string[]
  doors: Record<string, DoorConfig>
  onNavigate: NavigateHandler
  children?: ReactNode
}

const FLOOR_TILES: Record<string, string> = {
  '.': COLORS.floor,
  '+': COLORS.path,
  s: COLORS.slab,
}

export function PrimitiveRoom({ map, doors, onNavigate, children }: PrimitiveRoomProps) {
  assertValidMap(map)

  return (
    <>
      {/* Un solo choque pa todo el piso. Afuera no hay piso; cada puerta pone el suyo. */}
      <RigidBody type="fixed" colliders={false}>
        <CuboidCollider
          args={[(ROOM_COLS * FLOOR_GRID_UNIT) / 2, FLOOR_THICKNESS / 2, (ROOM_ROWS * FLOOR_GRID_UNIT) / 2]}
          position={[0, FLOOR_TOP - FLOOR_THICKNESS / 2, 0]}
        />
      </RigidBody>
      {map.flatMap((line, row) =>
        [...line].map((cell, col) => {
          const { x, z } = cellCenter(col, row)
          const key = `${row}-${col}`

          if (cell === '#') {
            return isSouthEdgeCell(col, row) ? <SouthEdge key={key} x={x} z={z} /> : <Wall key={key} x={x} z={z} />
          }
          if (cell in FLOOR_TILES) return <Floor key={key} x={x} z={z} color={FLOOR_TILES[cell]} />

          const door = doors[cell]
          if (!door) throw new Error(`PrimitiveRoom: la celda '${cell}' (fila ${row}, col ${col}) no esta definida en doors.`)
          return <Door key={key} x={x} z={z} out={outwardOf(col, row)} {...door} onNavigate={onNavigate} />
        }),
      )}
      {children}
    </>
  )
}
