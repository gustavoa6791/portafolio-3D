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

// Sala armada con cajas a partir de un mapa ASCII (una celda = un caracter).
// Celda de 2x2 unidades.
//
//   #  pared (4 de alto). La fila de abajo (la mas cercana a la camara) NO se
//      dibuja como muro: es un borde bajo con colision invisible, asi la
//      camara no la tapa y el personaje no se cae.
//   .  piso libre
//   +  camino (piso mas oscuro)
//   s  losa clara (la que va delante de una puerta, como en el Zelda)
//   cualquier otra letra = puerta, definida en `doors`: ocupa UNA celda
//   (2 de ancho) y 3 de alto, con dintel del color de la sala. El hueco se
//   rellena con un solido negro SIN colision: el personaje se mete en el y la
//   sombra se lo traga. El cambio de escena se activa al fondo, cuando ya esta
//   dentro (si tiene `target`). Ver Door.tsx.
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
      {/* Un solo colisionador pa todo el piso (en vez de uno por celda). Cubre
          el rectangulo completo de la sala, incluidas las celdas de puerta;
          afuera de la sala no hay piso (la celda de afuera de cada puerta
          trae el suyo). */}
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
