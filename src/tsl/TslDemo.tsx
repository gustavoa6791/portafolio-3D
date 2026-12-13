import { OrbitControls } from '@react-three/drei'
import { Canvas, useFrame } from '@react-three/fiber'
import type { GLProps } from '@react-three/fiber'
import { useEffect, useState } from 'react'
import { WebGPURenderer } from 'three/webgpu'
import { createOrb } from './orb'
import type { Orb } from './orb'
import './tsl.css'

function OrbScene({ orb }: { orb: Orb }) {
  useFrame(({ gl }, delta) => orb.update(gl as unknown as WebGPURenderer, delta))
  return (
    <>
      <ambientLight intensity={0.5} />
      <directionalLight position={[3, 5, 4]} intensity={2} />
      <mesh material={orb.surface}>
        <icosahedronGeometry args={[1.1, 48]} />
      </mesh>
      <primitive object={orb.particles} />
      <OrbitControls enablePan={false} minDistance={3} maxDistance={10} />
    </>
  )
}

// Demo de WebGPU + TSL. Va en su propio lienzo, con su WebGPURenderer, pa no
// tocar el de la sala (que usa los shaders GLSL del agua y las llamas).
export default function TslDemo() {
  const [orb] = useState(createOrb)
  const [backend, setBackend] = useState('iniciando…')
  const [amplitude, setAmplitude] = useState(0.35)
  const [speed, setSpeed] = useState(1)
  const [colors, setColors] = useState(['#2866c8', '#7df9ff'])

  useEffect(() => () => orb.dispose(), [orb])

  const createRenderer = (async (props) => {
    const renderer = new WebGPURenderer({ canvas: props.canvas as HTMLCanvasElement, antialias: true })
    await renderer.init()
    setBackend('isWebGPUBackend' in renderer.backend ? 'WebGPU' : 'WebGL 2 (tu navegador no tiene WebGPU)')
    return renderer
  }) as GLProps

  const changeColor = (i: number, value: string) => {
    const next = colors.map((c, j) => (j === i ? value : c))
    setColors(next)
    orb.setColors(next[0], next[1])
  }

  return (
    <div className="tsl">
      <div className="tsl-view">
        <Canvas gl={createRenderer} camera={{ position: [0, 1.6, 5.2], fov: 45 }} dpr={[1, 1.5]}>
          <color attach="background" args={['#0b0f1f']} />
          <OrbScene orb={orb} />
        </Canvas>
      </div>
      <div className="tsl-controls">
        <label>
          Deformación
          <input type="range" min="0" max="0.8" step="0.01" value={amplitude} onChange={(e) => { setAmplitude(+e.target.value); orb.setAmplitude(+e.target.value) }} />
        </label>
        <label>
          Velocidad
          <input type="range" min="0" max="3" step="0.05" value={speed} onChange={(e) => { setSpeed(+e.target.value); orb.setSpeed(+e.target.value) }} />
        </label>
        <label>
          Color base
          <input type="color" value={colors[0]} onChange={(e) => changeColor(0, e.target.value)} />
        </label>
        <label>
          Color brillo
          <input type="color" value={colors[1]} onChange={(e) => changeColor(1, e.target.value)} />
        </label>
      </div>
      <p className="tsl-note">Render: {backend}. Arrastra para girar la cámara; rueda para acercar.</p>
    </div>
  )
}
