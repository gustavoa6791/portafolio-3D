import type { JSX } from 'react'
import { useGLTF } from '@react-three/drei'
import characterUrl from '../assets/Characters/Ranger.glb'
import generalUrl from '../assets/Animations/Rig_Medium_General.glb'
import movementBasicUrl from '../assets/Animations/Rig_Medium_MovementBasic.glb'
import combatRangedUrl from '../assets/Animations/Rig_Medium_CombatRanged.glb'
import { useCharacter } from './useCharacter'

export function Ranger(props: JSX.IntrinsicElements['group']) {
  const { animations: general } = useGLTF(generalUrl)
  const { animations: movementBasic } = useGLTF(movementBasicUrl)
  const { animations: combatRanged } = useGLTF(combatRangedUrl)

  const { group, scene } = useCharacter(
    characterUrl,
    [...general, ...movementBasic, ...combatRanged],
    { idle: 'Idle_A', walk: 'Walking_A' },
  )

  return (
    <group ref={group} {...props}>
      <primitive object={scene} />
    </group>
  )
}
