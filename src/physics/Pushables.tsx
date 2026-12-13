import { CuboidCollider, CylinderCollider } from '@react-three/rapier'
import { Model, decor } from '../models'
import { FLOOR_TOP } from '../scenes/room/shared/constants'
import { LooseBody } from './LooseBody'
import { useResets } from './looseStore'

const SIZE = 1 // barril y caja chicos miden 1 x 1 x 1
const HALF = SIZE / 2
const STEP = SIZE + 0.05

export type PileKind = 'barrelSmall' | 'boxSmall'
export type Pile = { kind: PileKind; x: number; z: number }

// Piramide de 3 + 2 + 1, centrada en (x, z).
const SPOTS = [3, 2, 1].flatMap((count, level) =>
  Array.from({ length: count }, (_, i) => ({ dx: (i - (count - 1) / 2) * STEP, level })),
)

// Un objeto suelto: cuerpo dinamico, liviano, pa que el personaje lo empuje.
// El origen del cuerpo va en su centro pa que ruede y gire bien.
function Loose({ kind, position }: { kind: PileKind; position: [number, number, number] }) {
  return (
    <LooseBody home={position}>
      {kind === 'barrelSmall' ? (
        <CylinderCollider args={[HALF, HALF]} mass={0.4} friction={0.7} restitution={0.15} />
      ) : (
        <CuboidCollider args={[HALF, HALF, HALF]} mass={0.5} friction={0.8} />
      )}
      <Model src={decor[kind]} position={[0, -HALF, 0]} />
    </LooseBody>
  )
}

// Pilas que se pueden tumbar. Con R o el boton vuelven a armarse.
export function Pushables({ piles }: { piles: Pile[] }) {
  const resets = useResets()

  return (
    <>
      {piles.map(({ kind, x, z }) => (
        <group key={`${kind}-${x}-${z}`}>
          {SPOTS.map(({ dx, level }) => (
            // La clave cambia al reordenar: React monta cuerpos nuevos en su sitio.
            <Loose key={`${level}-${dx}-${resets}`} kind={kind} position={[x + dx, FLOOR_TOP + HALF + level * (SIZE + 0.01), z]} />
          ))}
        </group>
      ))}
    </>
  )
}
