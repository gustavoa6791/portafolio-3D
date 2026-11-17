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
  // Matriz del piso (ver floor/parseFloor.ts): texto de 14x12 celdas separadas
  // por espacios; cada celda es un nombre de models/floor.ts o null.
  floor: string
  // Matriz de paredes (ver parseWalls): texto de 8x7 celdas separadas por
  // espacios; cada celda es un nombre de modelo, de puerta o null.
  walls: string
  // Nombre de puerta (el que se escribe en la matriz) -> su letrero y destino.
  doors: Record<string, DoorConfig>
  // Salida por la fila sur (no lleva muro): zona negra al ras del piso.
  southExit?: SouthExitConfig
  onNavigate: NavigateHandler
  children?: ReactNode
}

// Sala con paredes de modelo: la matriz de paredes elige que pieza va en cada
// tramo, wall_doorway.glb donde hay puerta (con la hoja que se abre) y
// wall_corner.glb en las esquinas. El lado sur (el mas cercano a la camara) no
// lleva muro: solo un reborde bajo con colision invisible; las esquinas de
// abajo cierran los costados.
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
