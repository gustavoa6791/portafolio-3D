import { useFrame } from '@react-three/fiber'
import { useRef } from 'react'
import type { Group } from 'three'
import type { PointLight } from 'three'

// Luz calida del hub, aparte de la global de App: un tinte ambar y unas pocas
// luces puntuales (una en el cruce central y una por rincon) pa que las
// antorchas y velas se sientan encendidas. Son pocas a proposito: cada luz
// puntual cuesta en todos los materiales.
const WARM = '#ffae5c'

const SPOTS: [number, number, number][] = [
  [-8, 3.4, -8],
  [8, 3.4, -8],
  [-9, 3.4, 8],
  [9, 3.4, 8],
]

export function HubLights() {
  const lights = useRef<Group>(null)

  // Las luces puntuales titilan un poco, cada una con su fase, como el fuego.
  useFrame(({ clock }) => {
    lights.current?.children.forEach((child, i) => {
      const light = child as PointLight
      const t = clock.elapsedTime * 7 + i * 2.3
      light.intensity = (light.userData.base ??= light.intensity) * (1 + 0.08 * Math.sin(t) + 0.05 * Math.sin(t * 2.7))
    })
  })

  return (
    <>
      <ambientLight color="#ff9a4a" intensity={0.32} />
      <group ref={lights}>
        <pointLight position={[0, 4.6, 0]} color={WARM} intensity={11} distance={13} decay={2} />
        {SPOTS.map((position) => (
          <pointLight key={position.join()} position={position} color={WARM} intensity={14} distance={9} decay={2} />
        ))}
      </group>
    </>
  )
}
