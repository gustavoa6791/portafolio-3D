import { PEDESTAL_SIZE } from './pedestalSize'

// La base de piedra de la peana. Encima va lo que flota, o el avatar en Perfil.
// La parte de arriba queda en PEDESTAL_SIZE[1] + 0.1.
export function PedestalBase() {
  return (
    <>
      <mesh castShadow receiveShadow position={[0, PEDESTAL_SIZE[1] / 2, 0]}>
        <boxGeometry args={PEDESTAL_SIZE} />
        <meshStandardMaterial color="#8a8f99" />
      </mesh>
      <mesh castShadow receiveShadow position={[0, PEDESTAL_SIZE[1] + 0.05, 0]}>
        <boxGeometry args={[PEDESTAL_SIZE[0] + 0.2, 0.1, PEDESTAL_SIZE[2] + 0.2]} />
        <meshStandardMaterial color="#6f7480" />
      </mesh>
    </>
  )
}
