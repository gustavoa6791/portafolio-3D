import { CuboidCollider, RigidBody } from '@react-three/rapier'
import { FLOOR_GRID_UNIT, Model, compileFloorGrid, floorSizes, floors, waterFloors } from '../../../../models'
import { COLORS, FLOOR_THICKNESS, FLOOR_TOP, ROOM_COLS, ROOM_ROWS } from '../../shared/constants'
import { cellCenter } from '../../shared/grid'
import { Box } from '../../shared/primitives'
import { SouthEdgeRim } from '../../shared/SouthEdge'
import { Water } from '../water/Water'
import { parseFloor } from './parseFloor'

const HALF_W = (ROOM_COLS * FLOOR_GRID_UNIT) / 2
const HALF_D = (ROOM_ROWS * FLOOR_GRID_UNIT) / 2

// Nivel del agua bajo las rejillas (las rejillas bajan ~1).
const WATER_LEVEL = -0.55

// [ancho en x, fondo en z] de una pieza colocada (girada si rotY != 0).
function footprint(model: keyof typeof floorSizes, rotY: number): [number, number] {
  const [w, d] = floorSizes[model]
  return rotY === 0 ? [w, d] : [d, w]
}

// Celdas del piso que ninguna pieza cubre (un `null` suelto): se ve el fondo.
function uncoveredCells(placements: ReturnType<typeof compileFloorGrid>): string[] {
  const covered = Array.from({ length: ROOM_ROWS }, () => Array<boolean>(ROOM_COLS).fill(false))
  for (const { model, x, z, rotY } of placements) {
    const [w, d] = footprint(model, rotY)
    const col0 = Math.round((x - w / 2) / FLOOR_GRID_UNIT)
    const row0 = Math.round((z - d / 2) / FLOOR_GRID_UNIT)
    for (let r = row0; r < row0 + d / FLOOR_GRID_UNIT; r++) for (let c = col0; c < col0 + w / FLOOR_GRID_UNIT; c++) covered[r][c] = true
  }
  const holes: string[] = []
  covered.forEach((row, r) => row.forEach((ok, c) => !ok && holes.push(`fila ${r}, col ${c}`)))
  return holes
}

// Piso de la sala: un solo colisionador pa todo el rectangulo y un modelo por
// pieza de la matriz (parseFloor.ts). Los modelos de piso traen su cara
// superior en y = FLOOR_TOP, asi que van a y = 0. A lo largo de la fila sur
// (la mas cercana a la camara) va un reborde bajo con colision (SouthEdgeRim),
// salvo en las columnas de `skipRimCols` (donde hay una salida).
export function RoomFloor({ map, skipRimCols = [] }: { map: string; skipRimCols?: number[] }) {
  const placements = compileFloorGrid(parseFloor(map))
  const holes = uncoveredCells(placements)
  if (holes.length > 0) console.warn(`RoomFloor: celdas sin piso (un null que no tapa ninguna pieza grande): ${holes.join('; ')}`)

  return (
    <>
      <RigidBody type="fixed" colliders={false}>
        <CuboidCollider
          args={[HALF_W, FLOOR_THICKNESS / 2, HALF_D]}
          position={[0, FLOOR_TOP - FLOOR_THICKNESS / 2, 0]}
        />
      </RigidBody>
      {placements.map(({ model, x, z, rotY }) => (
        // compileFloorGrid mide desde la esquina de la sala; la sala esta centrada en el origen.
        <Model key={`${x}-${z}`} src={floors[model]} casts={false} position={[x - HALF_W, 0, z - HALF_D]} rotation={[0, rotY, 0]} />
      ))}
      {/* Agua bajo cada rejilla del piso (ver models/floorWater.ts). */}
      {placements
        .filter(({ model }) => waterFloors.has(model))
        .map(({ model, x, z, rotY }) => (
          <Water key={`water-${x}-${z}`} position={[x - HALF_W, WATER_LEVEL, z - HALF_D]} size={footprint(model, rotY)} />
        ))}
      {/* Faldon oscuro bajo el borde sur: tapa el costado de los pisos que bajan
          del nivel del suelo (rejillas con agua, de ~1 de hondo) y el agua. */}
      <Box position={[0, -0.7, HALF_D + 0.2]} size={[ROOM_COLS * FLOOR_GRID_UNIT, 1.8, 0.4]} color={COLORS.edge} />
      {Array.from({ length: ROOM_COLS - 2 }, (_, i) => {
        if (skipRimCols.includes(i + 1)) return null
        const { x, z } = cellCenter(i + 1, ROOM_ROWS - 1)
        return <SouthEdgeRim key={`rim-${i}`} x={x} z={z} />
      })}
    </>
  )
}
