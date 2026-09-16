import type { JSX } from 'react'
import { useGLTF } from '@react-three/drei'
import generalUrl from '../assets/Animations/Rig_Medium_General.glb'
import movementBasicUrl from '../assets/Animations/Rig_Medium_MovementBasic.glb'
import specialUrl from '../assets/Animations/Rig_Medium_Special.glb'
import { useCharacter } from './useCharacter'
import { Model as MageMesh } from './models/MageModel'

type MageProps = JSX.IntrinsicElements['group'] & {
  moving?: boolean
}

export function Mage({ moving, ...props }: MageProps) {
  const { animations: general } = useGLTF(generalUrl)
  const { animations: movementBasic } = useGLTF(movementBasicUrl)
  const { animations: special } = useGLTF(specialUrl)

  const { group } = useCharacter(
    [...general, ...movementBasic, ...special],
    { idle: 'Idle_A', walk: 'Walking_A' },
    moving,
  )

  return (
    <group ref={group} {...props}>
      <MageMesh />
    </group>
  )
}
