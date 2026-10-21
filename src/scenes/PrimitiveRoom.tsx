import { CuboidCollider, RigidBody } from '@react-three/rapier'
import type { ReactNode } from 'react'
import { FLOOR_GRID_UNIT } from '../props'
import { ROOM_COLS, ROOM_ROWS, WALL_HEIGHT } from './layout'
import type { SceneTarget } from './types'

// Sala armada con cajas a partir de un mapa ASCII (una celda = un caracter).
// Celda de 2x2 unidades, piso de 0.15 de grosor con la superficie en y=0.05.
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
//   dentro (si tiene `target`).
const FLOOR_THICKNESS = 0.15
const FLOOR_TOP = 0.05

const DOOR_HEIGHT = 3
const TUNNEL_WALL = 0.4
const EDGE_HEIGHT = 0.3
const EDGE_THICKNESS = 0.5

const COLORS = {
  wall: '#4d4d4d',
  floor: '#e0e0e0',
  path: '#a6a6a6',
  slab: '#bdb8c8',
  shadow: '#000000',
  edge: '#2b2b2b',
}

export type DoorConfig = {
  color: string
  target?: SceneTarget
}

type PrimitiveRoomProps = {
  map: string[]
  doors: Record<string, DoorConfig>
  onNavigate: (target: SceneTarget, facing: number) => void
  children?: ReactNode
}

type Vec3 = [number, number, number]

function Box({ position, size, color }: { position: Vec3; size: Vec3; color: string }) {
  return (
    <mesh position={position}>
      <boxGeometry args={size} />
      <meshStandardMaterial color={color} />
    </mesh>
  )
}

function Blocker({ position, size }: { position: Vec3; size: Vec3 }) {
  return <CuboidCollider args={[size[0] / 2, size[1] / 2, size[2] / 2]} position={position} friction={0} />
}

// Negro puro (sin iluminacion) y sin colision: lo que "traga" al personaje.
function Shadow({ position, size }: { position: Vec3; size: Vec3 }) {
  return (
    <mesh position={position}>
      <boxGeometry args={size} />
      <meshBasicMaterial color={COLORS.shadow} />
    </mesh>
  )
}

function Floor({ x, z, color }: { x: number; z: number; color: string }) {
  return (
    <Box
      position={[x, FLOOR_TOP - FLOOR_THICKNESS / 2, z]}
      size={[FLOOR_GRID_UNIT, FLOOR_THICKNESS, FLOOR_GRID_UNIT]}
      color={color}
    />
  )
}

// Cada pared es un cuerpo fijo con colisionador de caja generado a partir de
// la geometria. Sin friccion pa que el personaje se deslice por la pared en
// vez de quedarse pegado al empujar en diagonal.
function Wall({ x, z }: { x: number; z: number }) {
  return (
    <RigidBody type="fixed" colliders="cuboid" friction={0}>
      <Box position={[x, WALL_HEIGHT / 2, z]} size={[FLOOR_GRID_UNIT, WALL_HEIGHT, FLOOR_GRID_UNIT]} color={COLORS.wall} />
    </RigidBody>
  )
}

// Fila de abajo: sin muro visible. El piso llega hasta el borde, que se marca
// con un reborde bajo, y una colision invisible de la altura de una pared va
// justo en ese limite exterior: se puede caminar hasta el borde sin caerse.
function SouthEdge({ x, z }: { x: number; z: number }) {
  const edgeZ = z + FLOOR_GRID_UNIT / 2 - EDGE_THICKNESS / 2
  return (
    <>
      <Floor x={x} z={z} color={COLORS.floor} />
      <RigidBody type="fixed" colliders={false}>
        <Blocker position={[x, WALL_HEIGHT / 2, edgeZ]} size={[FLOOR_GRID_UNIT, WALL_HEIGHT, EDGE_THICKNESS]} />
        <Box position={[x, EDGE_HEIGHT / 2, edgeZ]} size={[FLOOR_GRID_UNIT, EDGE_HEIGHT, EDGE_THICKNESS]} color={COLORS.edge} />
      </RigidBody>
    </>
  )
}

// `out` apunta hacia afuera de la sala (la direccion en que se sale por la
// puerta). Una puerta es:
//  - la celda de la pared: losa clara + dintel arriba del color de la sala
//    (en la pared de abajo no hay dintel: ahi no hay muro);
//  - un solido negro que rellena el hueco, desde la cara interior de la pared
//    hasta el final de la celda de afuera. No tiene colision: el personaje lo
//    atraviesa y, al quedar dentro, no se ve. En la pared de abajo es solo una
//    zona negra al ras del piso: un volumen alto delante de la camara taparia
//    al personaje antes de que llegue.
//  - colisiones invisibles (piso, costados y fondo) en la celda de afuera pa
//    que el personaje no se salga ni se caiga mientras esta en la sombra.
// El sensor ocupa la mitad del fondo: se activa cuando el centro del personaje
// ya paso la boca de la puerta, o sea cuando esta dentro de la oscuridad y no
// apenas asomando. Solo el jugador es un cuerpo dinamico, asi que cualquier
// interseccion es el jugador.
function Door({
  x,
  z,
  out,
  color,
  target,
  onNavigate,
}: {
  x: number
  z: number
  out: [number, number]
  color: string
  target?: SceneTarget
  onNavigate: (target: SceneTarget, facing: number) => void
}) {
  const half = FLOOR_GRID_UNIT / 2
  // Mismo angulo que usa el personaje al caminar en la direccion `out`: asi
  // aparece del otro lado mirando hacia donde venia avanzando.
  const facing = Math.atan2(out[0], out[1])
  const alongZ = out[1] !== 0
  const isBottom = out[1] === 1

  // Centro de la celda del tunel (la celda de afuera, pegada a la puerta).
  const tx = x + out[0] * FLOOR_GRID_UNIT
  const tz = z + out[1] * FLOOR_GRID_UNIT

  const wallOffset = half - TUNNEL_WALL / 2
  const sideSize: Vec3 = alongZ ? [TUNNEL_WALL, WALL_HEIGHT, FLOOR_GRID_UNIT] : [FLOOR_GRID_UNIT, WALL_HEIGHT, TUNNEL_WALL]
  const endSize: Vec3 = alongZ ? [FLOOR_GRID_UNIT, WALL_HEIGHT, TUNNEL_WALL] : [TUNNEL_WALL, WALL_HEIGHT, FLOOR_GRID_UNIT]
  const sideA: Vec3 = alongZ ? [tx + wallOffset, WALL_HEIGHT / 2, tz] : [tx, WALL_HEIGHT / 2, tz + wallOffset]
  const sideB: Vec3 = alongZ ? [tx - wallOffset, WALL_HEIGHT / 2, tz] : [tx, WALL_HEIGHT / 2, tz - wallOffset]
  const end: Vec3 = [tx + out[0] * wallOffset, WALL_HEIGHT / 2, tz + out[1] * wallOffset]
  const floorPosition: Vec3 = [tx, FLOOR_TOP - FLOOR_THICKNESS / 2, tz]
  const floorSize: Vec3 = [FLOOR_GRID_UNIT, FLOOR_THICKNESS, FLOOR_GRID_UNIT]

  // Solido negro: empieza en el centro de la celda de la puerta (mas adentro
  // del muro, la losa se ve un tramo antes de la oscuridad) y mide 1 celda.
  const shadowLength = FLOOR_GRID_UNIT
  const shadowSize: Vec3 = alongZ ? [FLOOR_GRID_UNIT, DOOR_HEIGHT, shadowLength] : [shadowLength, DOOR_HEIGHT, FLOOR_GRID_UNIT]
  const shadowPosition: Vec3 = [x + out[0] * half, DOOR_HEIGHT / 2, z + out[1] * half]

  const sensorSize: Vec3 = alongZ
    ? [FLOOR_GRID_UNIT - TUNNEL_WALL * 2, WALL_HEIGHT, half]
    : [half, WALL_HEIGHT, FLOOR_GRID_UNIT - TUNNEL_WALL * 2]
  const sensorOffset = FLOOR_GRID_UNIT + half / 2
  const sensorPosition: Vec3 = [x + out[0] * sensorOffset, WALL_HEIGHT / 2, z + out[1] * sensorOffset]

  return (
    <>
      <Floor x={x} z={z} color={COLORS.slab} />
      {!isBottom && (
        <Box
          position={[x, (DOOR_HEIGHT + WALL_HEIGHT) / 2, z]}
          size={[FLOOR_GRID_UNIT, WALL_HEIGHT - DOOR_HEIGHT, FLOOR_GRID_UNIT]}
          color={color}
        />
      )}
      {isBottom ? (
        <Shadow position={floorPosition} size={floorSize} />
      ) : (
        <Shadow position={shadowPosition} size={shadowSize} />
      )}
      <RigidBody type="fixed" colliders={false}>
        <Blocker position={floorPosition} size={floorSize} />
        <Blocker position={sideA} size={sideSize} />
        <Blocker position={sideB} size={sideSize} />
        <Blocker position={end} size={endSize} />
        {target && (
          <CuboidCollider
            sensor
            args={[sensorSize[0] / 2, sensorSize[1] / 2, sensorSize[2] / 2]}
            position={sensorPosition}
            onIntersectionEnter={() => onNavigate(target, facing)}
          />
        )}
      </RigidBody>
    </>
  )
}

export function PrimitiveRoom({ map, doors, onNavigate, children }: PrimitiveRoomProps) {
  if (map.length !== ROOM_ROWS || map.some((line) => line.length !== ROOM_COLS)) {
    throw new Error(`PrimitiveRoom: el mapa debe medir ${ROOM_COLS}x${ROOM_ROWS} celdas (ver scenes/layout.ts).`)
  }
  const rows = ROOM_ROWS
  const cols = ROOM_COLS

  // Hacia donde se sale por una celda de puerta, segun en que borde del mapa esta.
  const outwardOf = (col: number, row: number): [number, number] => {
    if (row === 0) return [0, -1]
    if (row === rows - 1) return [0, 1]
    if (col === 0) return [-1, 0]
    return [1, 0]
  }

  return (
    <>
      {/* Un solo colisionador pa todo el piso (en vez de uno por celda). Cubre
          el rectangulo completo de la sala, incluidas las celdas de puerta;
          afuera de la sala no hay piso (los tuneles traen el suyo). */}
      <RigidBody type="fixed" colliders={false}>
        <CuboidCollider
          args={[(cols * FLOOR_GRID_UNIT) / 2, FLOOR_THICKNESS / 2, (rows * FLOOR_GRID_UNIT) / 2]}
          position={[0, FLOOR_TOP - FLOOR_THICKNESS / 2, 0]}
        />
      </RigidBody>
      {map.flatMap((line, row) =>
        [...line].map((cell, col) => {
          const x = (col + 0.5) * FLOOR_GRID_UNIT - (cols * FLOOR_GRID_UNIT) / 2
          const z = (row + 0.5) * FLOOR_GRID_UNIT - (rows * FLOOR_GRID_UNIT) / 2
          const key = `${row}-${col}`
          // Las esquinas de abajo siguen siendo pared alta: cierran los costados.
          if (cell === '#') {
            const isSouthEdge = row === rows - 1 && col !== 0 && col !== cols - 1
            return isSouthEdge ? <SouthEdge key={key} x={x} z={z} /> : <Wall key={key} x={x} z={z} />
          }
          if (cell === '.') return <Floor key={key} x={x} z={z} color={COLORS.floor} />
          if (cell === '+') return <Floor key={key} x={x} z={z} color={COLORS.path} />
          if (cell === 's') return <Floor key={key} x={x} z={z} color={COLORS.slab} />
          const door = doors[cell]
          return (
            <Door
              key={key}
              x={x}
              z={z}
              out={outwardOf(col, row)}
              color={door.color}
              target={door.target}
              onNavigate={onNavigate}
            />
          )
        }),
      )}
      {children}
    </>
  )
}
