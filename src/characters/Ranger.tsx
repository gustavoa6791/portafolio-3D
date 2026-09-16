import type { JSX } from 'react'
import { useGLTF } from '@react-three/drei'
import generalUrl from '../assets/Animations/Rig_Medium_General.glb'
import movementBasicUrl from '../assets/Animations/Rig_Medium_MovementBasic.glb'
import combatRangedUrl from '../assets/Animations/Rig_Medium_CombatRanged.glb'
import { useCharacter } from './useCharacter'
import { Model as RangerMesh } from './models/RangerModel'

type RangerProps = JSX.IntrinsicElements['group'] & {
  moving?: boolean
}

export function Ranger({ moving, ...props }: RangerProps) {
  const { animations: general } = useGLTF(generalUrl)
  const { animations: movementBasic } = useGLTF(movementBasicUrl)
  const { animations: combatRanged } = useGLTF(combatRangedUrl)

  const { group } = useCharacter(
    [...general, ...movementBasic, ...combatRanged],
    { idle: 'Idle_A', walk: 'Walking_A' },
    moving,
  )

  return (
    <group ref={group} {...props}>
      <RangerMesh />
    </group>
  )
}
