import { Billboard, Text } from '@react-three/drei'
import { CuboidCollider, RigidBody } from '@react-three/rapier'
import { FLOOR_GRID_UNIT } from '../../../models'
import type { NavigateHandler } from '../../types'
import { COLORS, DOOR_HEIGHT, LABEL_FONT_SIZE, LABEL_HEIGHT, WALL_HEIGHT } from '../shared/constants'
import { computeDoorGeometry } from '../shared/doorGeometry'
import type { Outward } from '../shared/grid'
import { Blocker, Box, Floor, Shadow } from '../shared/primitives'
import type { DoorConfig } from '../shared/types'
import { isPlayer } from '../../../player/isPlayer'

export type { DoorConfig }


type DoorProps = DoorConfig & {
  x: number
  z: number
  out: Outward
  onNavigate: NavigateHandler
}

// `out` apunta hacia afuera. Una puerta es:
// - una losa clara y un dintel del color de la sala (abajo no hay dintel)
// - un hueco negro que se atraviesa, y el personaje desaparece ahi (abajo es
//   solo piso negro pa no taparlo)
// - choques invisibles afuera pa que no se caiga
// El sensor solo lo activa el personaje.
export function Door({ x, z, out, color, label, target, onNavigate }: DoorProps) {
  const isBottom = out[1] === 1
  const g = computeDoorGeometry(x, z, out)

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
        <Shadow position={g.floorPosition} size={g.floorSize} />
      ) : (
        <Shadow position={g.shadowPosition} size={g.shadowSize} />
      )}
      {label && (
        <Billboard position={[x, LABEL_HEIGHT, z]}>
          <Text
            fontSize={LABEL_FONT_SIZE}
            color={COLORS.labelText}
            outlineWidth={0.06}
            outlineColor={COLORS.labelOutline}
            anchorX="center"
            anchorY="middle"
          >
            {label}
          </Text>
        </Billboard>
      )}
      <RigidBody type="fixed" colliders={false}>
        <Blocker position={g.floorPosition} size={g.floorSize} />
        <Blocker position={g.sideA} size={g.sideSize} />
        <Blocker position={g.sideB} size={g.sideSize} />
        <Blocker position={g.endPosition} size={g.endSize} />
        {target && (
          <CuboidCollider
            sensor
            args={[g.sensorSize[0] / 2, g.sensorSize[1] / 2, g.sensorSize[2] / 2]}
            position={g.sensorPosition}
            onIntersectionEnter={(e) => isPlayer(e) && onNavigate(target, g.facing)}
          />
        )}
      </RigidBody>
    </>
  )
}
