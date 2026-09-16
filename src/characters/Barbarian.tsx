import type { JSX } from 'react'
import { useGLTF } from '@react-three/drei'
import characterUrl from '../assets/Characters/Barbarian.glb'
import generalUrl from '../assets/Animations/Rig_Medium_General.glb'
import movementBasicUrl from '../assets/Animations/Rig_Medium_MovementBasic.glb'
import combatMeleeUrl from '../assets/Animations/Rig_Medium_CombatMelee.glb'
import { useCharacter } from './useCharacter'

export function Barbarian(props: JSX.IntrinsicElements['group']) {
  const { animations: general } = useGLTF(generalUrl)
  const { animations: movementBasic } = useGLTF(movementBasicUrl)
  const { animations: combatMelee } = useGLTF(combatMeleeUrl)

  const { group, scene } = useCharacter(
    characterUrl,
    [...general, ...movementBasic, ...combatMelee],
    { idle: 'Idle_A', walk: 'Walking_A' },
  )

  return (
    <group ref={group} {...props}>
      <primitive object={scene} />
    </group>
  )
}
