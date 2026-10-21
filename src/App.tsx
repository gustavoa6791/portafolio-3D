import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { Environment } from '@react-three/drei'
import { Physics } from '@react-three/rapier'
import { RogueHooded } from './characters'
import { FADE_MS, SceneFade, useSceneNavigation } from './navigation'
import { ControllableCharacter } from './player'
import { ROOM_CAMERA_BOUNDS, SCENES } from './scenes'
import './App.css'

function App() {
  const { scene, spawn, facing, fading, navigate } = useSceneNavigation()
  const Scene = SCENES[scene]

  return (
    <>
      <Canvas camera={{ position: [0, 9, 10], fov: 50 }}>
        <Suspense fallback={null}>
          <ambientLight intensity={0.6} />
          <directionalLight position={[5, 5, 5]} intensity={1} />
          <Environment preset="forest" />
          <Physics key={scene}>{/* key={scene}: recrear escena descarta elementos de la anterior */}
            <Scene onNavigate={navigate} />
            <ControllableCharacter
              position={spawn}
              facing={facing}
              speed={10}
              disabled={fading}
              cameraBounds={ROOM_CAMERA_BOUNDS}
            >
              <RogueHooded />
            </ControllableCharacter>
          </Physics>
        </Suspense>
      </Canvas>
      <SceneFade active={fading} durationMs={FADE_MS} />
    </>
  )
}

export default App
