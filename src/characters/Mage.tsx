import type { JSX } from 'react'
import { useGLTF } from '@react-three/drei'
import characterUrl from '../assets/Characters/Mage.glb'
import generalUrl from '../assets/Animations/Rig_Medium_General.glb'
import movementBasicUrl from '../assets/Animations/Rig_Medium_MovementBasic.glb'
import specialUrl from '../assets/Animations/Rig_Medium_Special.glb'
import { useCharacter } from './useCharacter'

export function Mage(props: JSX.IntrinsicElements['group']) {
  const { animations: general } = useGLTF(generalUrl)
  const { animations: movementBasic } = useGLTF(movementBasicUrl)
  const { animations: special } = useGLTF(specialUrl)

  const { group, scene } = useCharacter(
    characterUrl,
    [...general, ...movementBasic, ...special],
    { idle: 'Idle_A', walk: 'Walking_A' },
  )

  return (
    <group ref={group} {...props}>
      <primitive object={scene} />
    </group>
  )
}
