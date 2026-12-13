import { CuboidCollider, RigidBody } from '@react-three/rapier'
import { Model, walls } from '../../models'
import { BACK_FACE, CELLS_FRONT_Z, DIVIDERS } from './cellsSize'

// Cuatro calabozos contra la pared del fondo, uno por categoria. Las rejas son
// wallGated: se ve a traves, pero no se pasa. Cada celda tiene el frente
// abierto al centro (3 de ancho) pa entrar hasta la peana.

// Divisorias: de la cara del muro del fondo hasta la cara del frente. No se
// meten dentro de esos muros pa que las tapas no queden encimadas (titilan).
const DIVIDER_END = CELLS_FRONT_Z - 0.5
const DIVIDER_PIECE = (DIVIDER_END - BACK_FACE) / 2
const DIVIDER_Z = (BACK_FACE + DIVIDER_END) / 2

// Frente: un tramo de reja por divisoria (4 de ancho) y un remate de piedra de
// 1.5 en cada punta, hasta la cara del muro lateral.
const END_X = 12.75
const END_WIDTH = 1.5

export function Cells() {
  return (
    <RigidBody type="fixed" colliders={false} friction={0}>
      {DIVIDERS.map((x) => (
        <group key={x}>
          {[0, 1].map((i) => (
            <Model
              key={i}
              src={walls.wallGated}
              position={[x, 0, BACK_FACE + DIVIDER_PIECE * (i + 0.5)]}
              rotation={[0, Math.PI / 2, 0]}
              scale={[DIVIDER_PIECE / 4, 1, 1]}
            />
          ))}
          <CuboidCollider args={[0.5, 2, DIVIDER_PIECE]} position={[x, 2, DIVIDER_Z]} friction={0} />

          <Model src={walls.wallGated} position={[x, 0, CELLS_FRONT_Z]} />
          <CuboidCollider args={[2, 2, 0.5]} position={[x, 2, CELLS_FRONT_Z]} friction={0} />
        </group>
      ))}
      {[-END_X, END_X].map((x) => (
        <group key={x}>
          <Model src={walls.wall} position={[x, 0, CELLS_FRONT_Z]} scale={[END_WIDTH / 4, 1, 1]} />
          <CuboidCollider args={[END_WIDTH / 2, 2, 0.5]} position={[x, 2, CELLS_FRONT_Z]} friction={0} />
        </group>
      ))}
    </RigidBody>
  )
}
