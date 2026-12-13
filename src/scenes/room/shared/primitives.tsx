import { CuboidCollider } from '@react-three/rapier'
import { FLOOR_GRID_UNIT } from '../../../models'
import type { Vec3 } from '../../../types'
import { COLORS, FLOOR_THICKNESS, FLOOR_TOP } from './constants'

type BoxProps = { position: Vec3; size: Vec3; color: string }

export function Box({ position, size, color }: BoxProps) {
  return (
    <mesh position={position} castShadow receiveShadow>
      <boxGeometry args={size} />
      <meshStandardMaterial color={color} />
    </mesh>
  )
}

// Colision invisible de caja. Va dentro de un RigidBody.
export function Blocker({ position, size }: { position: Vec3; size: Vec3 }) {
  return <CuboidCollider args={[size[0] / 2, size[1] / 2, size[2] / 2]} position={position} friction={0} />
}

// Negro puro (sin iluminacion) y sin colision: lo que "traga" al personaje.
export function Shadow({ position, size }: { position: Vec3; size: Vec3 }) {
  return (
    <mesh position={position}>
      <boxGeometry args={size} />
      <meshBasicMaterial color={COLORS.shadow} />
    </mesh>
  )
}

// Una celda de piso. Solo visual: la colision del piso es una sola pieza en
// PrimitiveRoom.
export function Floor({ x, z, color }: { x: number; z: number; color: string }) {
  return (
    <Box
      position={[x, FLOOR_TOP - FLOOR_THICKNESS / 2, z]}
      size={[FLOOR_GRID_UNIT, FLOOR_THICKNESS, FLOOR_GRID_UNIT]}
      color={color}
    />
  )
}
