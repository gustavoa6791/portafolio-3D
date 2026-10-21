import { useGLTF } from '@react-three/drei'
import { useMemo } from 'react'
import type { JSX } from 'react'

type FloorTileProps = JSX.IntrinsicElements['group'] & {
  model: string
}

// Prop estatico generico: carga + clona + renderiza. A diferencia de los
// personajes (skinned, necesitan SkeletonUtils), estos son meshes sin
// esqueleto — `scene.clone()` normal alcanza. El clon es necesario porque
// un mismo tile se va a repetir muchas veces pa armar un piso: sin clonar,
// todas las instancias comparten el mismo Object3D y solo la ultima posicion
// asignada se ve (un objeto, un solo padre/posicion a la vez en three.js).
export function FloorTile({ model, ...props }: FloorTileProps) {
  const { scene } = useGLTF(model)
  const clone = useMemo(() => scene.clone(), [scene])
  return <primitive object={clone} {...props} />
}
