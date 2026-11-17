import { Billboard, Text } from '@react-three/drei'
import type { Vec3 } from '../../../../types'
import { COLORS, LABEL_FONT_SIZE, LABEL_HEIGHT } from '../../shared/constants'

// Letrero que flota sobre la puerta (HU-03: saber a que sala lleva).
export function DoorLabel({ position, label }: { position: Vec3; label: string }) {
  return (
    <Billboard position={[position[0], LABEL_HEIGHT, position[2]]}>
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
  )
}
