import type { JSX } from 'react'
import { useGLTF } from '@react-three/drei'
import generalUrl from '../assets/Animations/Rig_Medium_General.glb'
import movementBasicUrl from '../assets/Animations/Rig_Medium_MovementBasic.glb'
import combatMeleeUrl from '../assets/Animations/Rig_Medium_CombatMelee.glb'
import { useCharacter } from './useCharacter'
import { Model as BarbarianMesh } from './models/BarbarianModel'

type BarbarianProps = JSX.IntrinsicElements['group'] & {
  moving?: boolean
}

export function Barbarian({ moving, ...props }: BarbarianProps) {
  const { animations: general } = useGLTF(generalUrl)
  const { animations: movementBasic } = useGLTF(movementBasicUrl)
  const { animations: combatMelee } = useGLTF(combatMeleeUrl)

  const { group } = useCharacter(
    [...general, ...movementBasic, ...combatMelee],
    { idle: 'Idle_A', walk: 'Walking_A' },
    moving,
  )

  return (
    <group ref={group} {...props}>
      <BarbarianMesh />
    </group>
  )
}
