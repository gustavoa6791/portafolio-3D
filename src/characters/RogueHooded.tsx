import type { JSX } from 'react'
import { useGLTF } from '@react-three/drei'
import generalUrl from '../assets/Animations/Rig_Medium_General.glb'
import movementBasicUrl from '../assets/Animations/Rig_Medium_MovementBasic.glb'
import movementAdvancedUrl from '../assets/Animations/Rig_Medium_MovementAdvanced.glb'
import { useCharacter } from './useCharacter'
import { Model as RogueHoodedMesh } from './models/Rogue_HoodedModel'

type RogueHoodedProps = JSX.IntrinsicElements['group'] & {
  moving?: boolean
}

export function RogueHooded({ moving, ...props }: RogueHoodedProps) {
  const { animations: general } = useGLTF(generalUrl)
  const { animations: movementBasic } = useGLTF(movementBasicUrl)
  const { animations: movementAdvanced } = useGLTF(movementAdvancedUrl)

  const { group } = useCharacter(
    [...general, ...movementBasic, ...movementAdvanced],
    { idle: 'Idle_A', walk: 'Walking_A' },
    moving,
  )

  return (
    <group ref={group} {...props}>
      <RogueHoodedMesh />
    </group>
  )
}
