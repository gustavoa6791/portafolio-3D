import { Suspense, useCallback, useEffect, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { Environment } from '@react-three/drei'
import { Physics } from '@react-three/rapier'
import { RogueHooded } from './characters'
import { DetailModal, interaction, useDetailModal } from './interaction'
import { SunLight } from './lighting/SunLight'
import { LoadingScreen, OnReady } from './loading'
import { FADE_MS, SceneFade, useSceneNavigation } from './navigation'
import { ResetButton } from './physics/ResetButton'
import { ControllableCharacter } from './player'
import { ROOM_CAMERA_BOUNDS, SCENES } from './scenes'
import './App.css'

function App() {
  const { scene, spawn, facing, fading, navigate } = useSceneNavigation()
  const Scene = SCENES[scene]
  const [ready, setReady] = useState(false)
  const markReady = useCallback(() => setReady(true), [])
  const modal = useDetailModal()

  // Al cambiar de sala se cierra cualquier detalle abierto.
  useEffect(() => interaction.close(), [scene])

  return (
    <>
      <Canvas shadows="percentage" dpr={[1, 1.5]} camera={{ position: [0, 9, 10], fov: 50 }}>
        <Suspense fallback={null}>
          <ambientLight intensity={0.35} />
          <SunLight />
          <Environment preset="forest" environmentIntensity={0.6} />
          <Physics key={scene}>{/* key={scene}: recrear escena descarta elementos de la anterior */}
            <Scene onNavigate={navigate} />
            <ControllableCharacter
              position={spawn}
              facing={facing}
              speed={7}
              disabled={fading || modal !== null}
              cameraBounds={ROOM_CAMERA_BOUNDS}
            >
              <RogueHooded />
            </ControllableCharacter>
          </Physics>
          <OnReady onReady={markReady} />
        </Suspense>
      </Canvas>
      <ResetButton />
      <DetailModal />
      <LoadingScreen ready={ready} />
      <SceneFade active={fading} durationMs={FADE_MS} />
    </>
  )
}

export default App
