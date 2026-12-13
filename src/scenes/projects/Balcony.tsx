import { CuboidCollider, RigidBody } from '@react-three/rapier'
import { Model, decor, floors, walls } from '../../models'
import { FLOOR_TOP } from '../room/shared/constants'
import { BACK_Z, FRONT_Z, HALF_W, HEIGHT, STAIR_LENGTH, STAIR_WIDTH } from './balconySize'

// Segundo piso de piedra a lo largo de la pared del fondo: abajo un muro con
// puertas, arriba el balcon con baranda y muros, y una escalera al centro.
// Lo que se ve son modelos .glb; lo solido son cajas invisibles: el piso de
// arriba, los muros, la baranda y una rampa sobre los escalones (la
// capsula no sube peldaños).

const DEPTH = FRONT_Z - BACK_Z
const MID_DECK_Z = (BACK_Z + FRONT_Z) / 2
const COLUMNS = [-12, -8, -4, 0, 4, 8, 12]

// Muro de abajo, de lado a lado. Su cara queda un poco detras del canto de las
// losas: si quedan en el mismo plano, esa franja titila (z-fighting).
const EDGE_INSET = 0.05
const LOWER = ['wall', 'wallDoorway', 'wallArched', 'wall', 'wallArched', 'wallDoorway', 'wall'] as const
const LOWER_Z = FRONT_Z - 0.5 - EDGE_INSET

// Muro del fondo del segundo piso: seis tramos de 4 entre las dos esquinas.
const UPPER_BACK = ['wall', 'wallArched', 'wall', 'wall', 'wallArched', 'wall'] as const

// Baranda a cada lado de la escalera.
const RAILS = 3
const SIDE_WIDTH = HALF_W - STAIR_WIDTH / 2
const RAIL_WIDTH = SIDE_WIDTH / RAILS
const RAIL_Z = FRONT_Z - 0.35

// Muros laterales del segundo piso: desde la esquina hasta el borde del balcon.
const SIDE_START = BACK_Z + 2 // donde termina el brazo de la esquina
const SIDE_PIECES = 3
const SIDE_LENGTH = (FRONT_Z - EDGE_INSET - SIDE_START) / SIDE_PIECES

const ANGLE = Math.atan2(HEIGHT, STAIR_LENGTH)
const RAMP_HALF = Math.hypot(HEIGHT, STAIR_LENGTH) / 2
const RAMP_THICKNESS = 0.3
const MID_Y = HEIGHT / 2 + FLOOR_TOP
const MID_Z = FRONT_Z + STAIR_LENGTH / 2

export function Balcony() {
  return (
    <RigidBody type="fixed" colliders={false} friction={0}>
      {/* Muro de abajo con sus puertas */}
      {LOWER.map((name, i) => (
        <Model key={i} src={walls[name]} position={[COLUMNS[i], 0, LOWER_Z]} />
      ))}
      <CuboidCollider args={[HALF_W, HEIGHT / 2, 0.5]} position={[0, HEIGHT / 2, LOWER_Z]} friction={0} />

      {/* Piso de arriba: losas de 4 x 4 */}
      {COLUMNS.flatMap((x) =>
        [-10, -6, -2].map((z) => <Model key={`${x}-${z}`} src={floors.stoneLarge} position={[x, HEIGHT, z]} />),
      )}
      <CuboidCollider args={[HALF_W, 0.15, DEPTH / 2]} position={[0, HEIGHT + FLOOR_TOP - 0.15, MID_DECK_Z]} friction={0} />

      {/* Muros y esquinas del segundo piso */}
      {UPPER_BACK.map((name, i) => (
        <Model key={i} src={walls[name]} position={[-10 + 4 * i, HEIGHT, BACK_Z]} />
      ))}
      <Model src={walls.wallCorner} position={[-HALF_W, HEIGHT, BACK_Z]} rotation={[0, Math.PI / 2, 0]} />
      <Model src={walls.wallCorner} position={[HALF_W, HEIGHT, BACK_Z]} />
      {[-1, 1].flatMap((side) =>
        Array.from({ length: SIDE_PIECES }, (_, i) => (
          <Model
            key={`${side}-${i}`}
            src={walls.wall}
            position={[side * HALF_W, HEIGHT, SIDE_START + SIDE_LENGTH * (i + 0.5)]}
            rotation={[0, (-side * Math.PI) / 2, 0]}
            scale={[SIDE_LENGTH / 4, 1, 1]}
          />
        )),
      )}

      {/* Lo solido de los muros de arriba: fondo y los dos lados */}
      <CuboidCollider args={[HALF_W, HEIGHT / 2, 0.5]} position={[0, HEIGHT * 1.5, BACK_Z]} friction={0} />
      {[-1, 1].map((side) => (
        <CuboidCollider
          key={side}
          args={[0.5, HEIGHT / 2, DEPTH / 2]}
          position={[side * HALF_W, HEIGHT * 1.5, MID_DECK_Z]}
          friction={0}
        />
      ))}

      {/* Baranda de piedra */}
      {[-1, 1].map((side) => (
        <group key={side}>
          {Array.from({ length: RAILS }, (_, i) => (
            <Model
              key={i}
              src={decor.barrierColumn}
              position={[side * (STAIR_WIDTH / 2 + RAIL_WIDTH * (i + 0.5)), HEIGHT + FLOOR_TOP, RAIL_Z]}
              scale={[RAIL_WIDTH / 4, 1, 1]}
            />
          ))}
          <CuboidCollider
            args={[SIDE_WIDTH / 2, 0.7, 0.3]}
            position={[side * (STAIR_WIDTH / 2 + SIDE_WIDTH / 2), HEIGHT + 0.7, RAIL_Z]}
            friction={0}
          />
        </group>
      ))}

      {/* Escalera de piedra: el modelo sube 4 en 4 de fondo y ya trae costados. */}
      <Model src={decor.stairs} position={[0, 0, FRONT_Z]} />
      <CuboidCollider
        args={[STAIR_WIDTH / 2, RAMP_THICKNESS / 2, RAMP_HALF]}
        position={[0, MID_Y - (Math.cos(ANGLE) * RAMP_THICKNESS) / 2, MID_Z - (Math.sin(ANGLE) * RAMP_THICKNESS) / 2]}
        rotation={[ANGLE, 0, 0]}
        friction={0}
      />
      {/* Costados rectos, pa no caerse de lado ni meterse debajo. Terminan un
          poco antes del pie, que queda libre pa pasar. */}
      {[-1, 1].map((side) => (
        <CuboidCollider
          key={side}
          args={[0.25, HEIGHT / 2, (STAIR_LENGTH - 1) / 2]}
          position={[side * (STAIR_WIDTH / 2 - 0.25), HEIGHT / 2, FRONT_Z + (STAIR_LENGTH - 1) / 2]}
          friction={0}
        />
      ))}
    </RigidBody>
  )
}
