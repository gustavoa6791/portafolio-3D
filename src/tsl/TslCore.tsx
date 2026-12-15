import { Billboard, OrbitControls } from '@react-three/drei'
import { useFrame, useThree } from '@react-three/fiber'
import { useEffect, useRef, useState } from 'react'
import { PerspectiveCamera } from 'three'
import type { Group } from 'three'
import type { WebGPURenderer } from 'three/webgpu'
import { Label } from '../effects/Label'
import { createOrb } from './orb'
import { PALETTES, tslStore, useTslState } from './store'

const POSITION: [number, number, number] = [0, 3.6, -7]

// Nucleo de energia en el centro de la sala Estudios: superficie deformada con
// ruido y particulas calculadas con un compute shader (ver orb.ts).
export default function TslCore() {
  const [orb] = useState(createOrb)
  const { orbit } = useTslState()
  const renderer = useThree((s) => s.gl) as unknown as WebGPURenderer
  const group = useRef<Group>(null)
  const camera = useThree((s) => s.camera)
  const size = useThree((s) => s.size)
  const disposeTimer = useRef<number>(undefined)

  useEffect(() => () => orb.dispose(), [orb])

  // Con un renderizador asincrono fiber puede dejar la camara con aspect 0 (no
  // se ve nada): se ajusta aqui al tamaño del lienzo.
  useEffect(() => {
    if (!(camera instanceof PerspectiveCamera) || !size.height) return
    camera.aspect = size.width / size.height
    camera.updateProjectionMatrix()
  }, [camera, size])

  // Al salir de la sala se libera el renderizador. Con espera: fiber todavia lo
  // usa mientras desmonta, y StrictMode desmonta y vuelve a montar al instante.
  useEffect(() => {
    window.clearTimeout(disposeTimer.current)
    return () => {
      disposeTimer.current = window.setTimeout(() => renderer.dispose(), 1000)
    }
  }, [renderer])

  useFrame(({ clock }, delta) => {
    const { speed, amplitude, palette } = tslStore.get()
    orb.setSpeed(speed)
    orb.setAmplitude(amplitude)
    orb.setColors(PALETTES[palette][0], PALETTES[palette][1])
    orb.update(renderer, delta)
    if (group.current) group.current.position.y = POSITION[1] + Math.sin(clock.elapsedTime) * 0.15
  })

  return (
    <>
      <group ref={group} position={POSITION}>
        <mesh material={orb.surface} castShadow>
          <icosahedronGeometry args={[1.1, 48]} />
        </mesh>
        <primitive object={orb.particles} />
        <pointLight color="#9fd8ff" intensity={20} distance={10} decay={2} />
        <Billboard position={[0, 2.1, 0]}>
          <Label fontSize={0.45} outlineWidth={0.05}>
            Núcleo TSL
          </Label>
        </Billboard>
      </group>
      {orbit && <OrbitControls target={POSITION} enablePan={false} minDistance={5} maxDistance={20} maxPolarAngle={Math.PI / 2.1} />}
    </>
  )
}
