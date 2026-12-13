import { Text } from '@react-three/drei'
import { CuboidCollider, RigidBody } from '@react-three/rapier'
import type { Vec3 } from '../../types'
import { PROFILE } from './content'
import { BOTTOM, HEIGHT, POST_HEIGHT, POST_X, SCALE, WIDTH } from './scrollSize'

// Pergamino de pie, al lado del avatar, con el nombre, el titular y la bio
// corta (HU-05: se ve al cargar la sala). Dos postes lo sostienen y el papel
// se inclina hacia la camara pa que se lea mejor desde arriba. Mira hacia +z.
// `position` es el centro de su base, en el piso. Medidas en scrollSize.ts.
// Es solido: el personaje no
// lo atraviesa.
const TILT = -0.28 // rad: negativo = la parte de arriba se va hacia atras
const PAPER = '#e8d9b0'
const EDGE = '#b99a62'
const WOOD = '#7a5230'
const INK = '#3b2a14'
const TEXT_WIDTH = WIDTH - 1.0 * SCALE
const TEXT_Z = 0.04 * SCALE // las letras van un poco por delante del papel (evita z-fighting)

export function ProfileScroll({ position }: { position: Vec3 }) {
  return (
    <RigidBody type="fixed" colliders={false} position={position} friction={0}>
      <CuboidCollider args={[POST_X + 0.2 * SCALE, POST_HEIGHT / 2, 0.3]} position={[0, POST_HEIGHT / 2, 0]} friction={0} />

      {/* Postes con su base */}
      {[-1, 1].map((side) => (
        <group key={side} position={[side * POST_X, 0, 0]}>
          <mesh castShadow receiveShadow position={[0, POST_HEIGHT / 2, 0]}>
            <cylinderGeometry args={[0.13 * SCALE, 0.15 * SCALE, POST_HEIGHT, 12]} />
            <meshStandardMaterial color={WOOD} roughness={0.9} />
          </mesh>
          <mesh castShadow receiveShadow position={[0, 0.1 * SCALE, 0]}>
            <boxGeometry args={[0.7 * SCALE, 0.2 * SCALE, 0.7 * SCALE]} />
            <meshStandardMaterial color="#5e3f24" roughness={0.9} />
          </mesh>
          <mesh castShadow receiveShadow position={[0, POST_HEIGHT + 0.08 * SCALE, 0]}>
            <sphereGeometry args={[0.2 * SCALE, 16, 16]} />
            <meshStandardMaterial color={EDGE} roughness={0.8} />
          </mesh>
        </group>
      ))}

      {/* Papel, varas y texto, inclinados juntos alrededor de su centro */}
      <group position={[0, BOTTOM + HEIGHT / 2, 0]} rotation={[TILT, 0, 0]}>
        <mesh castShadow>
          <planeGeometry args={[WIDTH + 0.16 * SCALE, HEIGHT + 0.16 * SCALE]} />
          <meshStandardMaterial color={EDGE} roughness={1} />
        </mesh>
        <mesh castShadow receiveShadow position={[0, 0, 0.01]}>
          <planeGeometry args={[WIDTH, HEIGHT]} />
          <meshStandardMaterial color={PAPER} roughness={1} />
        </mesh>

        {[HEIGHT / 2 + 0.05 * SCALE, -HEIGHT / 2 - 0.05 * SCALE].map((y) => (
          <mesh key={y} position={[0, y, 0.12 * SCALE]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.15 * SCALE, 0.15 * SCALE, WIDTH + 0.7 * SCALE, 20]} />
            <meshStandardMaterial color={WOOD} roughness={0.9} />
          </mesh>
        ))}

        <Text position={[0, 1.85 * SCALE, TEXT_Z]} fontSize={0.42 * SCALE} color={INK} anchorX="center" anchorY="top" maxWidth={TEXT_WIDTH} textAlign="center">
          {PROFILE.name}
        </Text>
        <Text position={[0, 1.15 * SCALE, TEXT_Z]} fontSize={0.38 * SCALE} color="#7a4a1c" anchorX="center" anchorY="top" maxWidth={TEXT_WIDTH} textAlign="center">
          {PROFILE.headline}
        </Text>
        <Text position={[0, 0.5 * SCALE, TEXT_Z]} fontSize={0.38 * SCALE} color={INK} anchorX="center" anchorY="top" maxWidth={TEXT_WIDTH} textAlign="center" lineHeight={1.35}>
          {PROFILE.shortBio}
        </Text>
      </group>
    </RigidBody>
  )
}
