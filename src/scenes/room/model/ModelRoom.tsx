import type { ReactNode } from 'react'
import type { NavigateHandler } from '../../types'
import type { DoorConfig } from '../shared/types'
import { ModelDoor } from './doors/ModelDoor'
import { SouthExit } from './doors/SouthExit'
import type { SouthExitConfig } from './doors/SouthExit'
import { RoomFloor } from './floor/RoomFloor'
import { Corner } from './walls/Corner'
import { isSegmentName } from './walls/pieces'
import { parseWalls } from './walls/parseWalls'
import { WallSegment } from './walls/WallSegment'

type ModelRoomProps = {
  // Mapa del piso: 14 x 12, cada celda un piso de models/floor.ts o null.
  floor: string
  // Mapa de paredes: 8 x 7, cada celda un muro, una puerta o null.
  walls: string
  // Nombre de puerta (el que se escribe en la matriz) -> su letrero y destino.
  doors: Record<string, DoorConfig>
  // Salida por la fila sur (no lleva muro): zona negra al ras del piso.
  southExit?: SouthExitConfig
  onNavigate: NavigateHandler
  children?: ReactNode
}

// Arma la sala con modelos segun los mapas: muros, puertas que se abren y
// esquinas. Abajo (el lado de la camara) no hay muro, solo un borde que no deja
// caer.
export function ModelRoom({ floor, walls, doors, southExit, onNavigate, children }: ModelRoomProps) {
  const { slots, corners } = parseWalls(walls)

  return (
    <>
      <RoomFloor map={floor} skipRimCols={southExit ? [southExit.col] : []} />
      {southExit && <SouthExit {...southExit} onNavigate={onNavigate} />}
      {slots.map(({ name, side, at }) => {
        const key = `${side}-${at}`
        const door = doors[name]
        if (door) return <ModelDoor key={key} {...door} side={side} at={at} onNavigate={onNavigate} />
        if (!isSegmentName(name)) throw new Error(`ModelRoom: '${name}' (${key}) no es una puerta de la sala ni un tramo valido (ver walls/pieces.ts).`)
        return <WallSegment key={key} side={side} at={at} model={name} />
      })}
      {corners.map((c, i) => (
        <Corner key={i} {...c} />
      ))}
      {children}
    </>
  )
}
