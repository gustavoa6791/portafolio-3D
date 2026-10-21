import type { JSX } from 'react'
import { useGLTF } from '@react-three/drei'
import generalUrl from '../assets/Animations/Rig_Medium_General.glb'
import movementBasicUrl from '../assets/Animations/Rig_Medium_MovementBasic.glb'
import movementAdvancedUrl from '../assets/Animations/Rig_Medium_MovementAdvanced.glb'
import { useCharacter } from './useCharacter'
import { Model as RogueHoodedMesh } from './models/Rogue_HoodedModel'

type RogueHoodedProps = JSX.IntrinsicElements['group'] & {
  moving?: boolean
  jumpTrigger?: number
}

export function RogueHooded({ moving, jumpTrigger, ...props }: RogueHoodedProps) {
  const { animations: general } = useGLTF(generalUrl)
  const { animations: movementBasic } = useGLTF(movementBasicUrl)
  const { animations: movementAdvanced } = useGLTF(movementAdvancedUrl)

  const { group } = useCharacter(
    [general, movementBasic, movementAdvanced],
    moving ? 'Walking_A' : 'Idle_A',
    jumpTrigger ? { clip: 'Jump_Full_Short', id: jumpTrigger, verticalArc: 1.2 } : null,
  )

  return (
    <group ref={group} {...props}>
      <RogueHoodedMesh />
    </group>
  )
}
