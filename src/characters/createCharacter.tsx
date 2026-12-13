import type { ComponentType, JSX } from 'react'
import { useGLTF } from '@react-three/drei'
import { useLayoutEffect } from 'react'
import { enableShadows } from '../lighting/enableShadows'
import { useCharacter } from './useCharacter'

export type CharacterProps = JSX.IntrinsicElements['group'] & {
  moving?: boolean
  jumpTrigger?: number
}

type CharacterConfig = {
  // Malla del personaje (los componentes generados en ./models).
  Mesh: ComponentType
  // URLs de los .glb de animaciones que usa (el orden no importa; la lista es
  // fija por personaje, asi que la cantidad de hooks no cambia entre renders).
  animationUrls: string[]
}

const JUMP_CLIP = 'Jump_Full_Short'
const JUMP_ARC = 1.2

// Fabrica de personajes: todos caminan/idle igual y solo cambian la malla y
// el pack de animaciones. Agregar uno nuevo es una entrada en characters.tsx.
// Si el pack no trae el clip de salto, jumpTrigger simplemente no hace nada.
export function createCharacter({ Mesh, animationUrls }: CharacterConfig) {
  function Character({ moving, jumpTrigger, ...props }: CharacterProps) {
    const clipGroups = animationUrls.map((url) => useGLTF(url).animations) // eslint-disable-line react-hooks/rules-of-hooks

    const { group } = useCharacter(
      clipGroups,
      moving ? 'Walking_A' : 'Idle_A',
      jumpTrigger ? { clip: JUMP_CLIP, id: jumpTrigger, verticalArc: JUMP_ARC } : null,
    )

    useLayoutEffect(() => {
      if (group.current) enableShadows(group.current, { receive: false })
    }, [group])

    return (
      <group ref={group} {...props}>
        <Mesh />
      </group>
    )
  }
  return Character
}
