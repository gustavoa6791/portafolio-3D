import { PEDESTAL_SIZE } from './pedestalSize'

// Peana de piedra (la parte de abajo). Pedestal le pone un objeto que flota;
// otras salas pueden ponerle otra cosa encima (ej. el avatar de Perfil). La
// superficie queda en y = PEDESTAL_SIZE[1] + 0.1.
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
