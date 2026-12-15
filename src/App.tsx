import { Suspense, useCallback, useEffect, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import type { GLProps } from '@react-three/fiber'
import { Environment } from '@react-three/drei'
import { Physics } from '@react-three/rapier'
import { CharacterPicker, useSelectedCharacter } from './characters'
import { DetailModal, interaction, useDetailModal } from './interaction'
import { SunLight } from './lighting/SunLight'
import { LoadingScreen, OnReady } from './loading'
import { FADE_MS, SceneFade, useSceneNavigation } from './navigation'
import { ResetButton } from './physics/ResetButton'
import { ControllableCharacter, DamageFlash } from './player'
import { ROOM_CAMERA_BOUNDS, SCENES } from './scenes'
import type { SceneId } from './scenes'
import { useTslState } from './tsl/store'
import { TslHud } from './tsl/TslHud'
import './App.css'

// Estudios se dibuja con WebGPU y TSL; el resto, con WebGL y GLSL.
const createGpuRenderer = (async (props) => {
  const { createRenderer } = await import('./tsl/renderer')
  return createRenderer(props.canvas as HTMLCanvasElement)
}) as GLProps

function App() {
  const { scene, spawn, facing, fading, navigate } = useSceneNavigation()
  const Scene = SCENES[scene]
  const gpu = scene === 'studies'
  const renderer = gpu ? 'webgpu' : 'webgl'
  // Ultima sala que termino de cargar (null: primera carga). Mientras no sea la
  // actual, se queda en negro y, si tarda, sale la barra de carga.
  const [readyScene, setReadyScene] = useState<SceneId | null>(null)
  const markReady = useCallback(() => setReadyScene(scene), [scene])
  const pending = readyScene !== scene
  const { orbit } = useTslState()
  const modal = useDetailModal()
  const { Character } = useSelectedCharacter()

  // Al cambiar de sala se cierra cualquier detalle abierto.
  useEffect(() => interaction.close(), [scene])

  return (
    <>
      {/* key: un canvas no puede cambiar de renderizador, se monta otro. */}
      <Canvas key={renderer} gl={gpu ? createGpuRenderer : undefined} shadows="percentage" dpr={[1, 1.5]} camera={{ position: [0, 9, 10], fov: 50 }}>
        <Suspense fallback={null}>
          <ambientLight intensity={0.35} />
          <SunLight />
          <Environment preset="forest" environmentIntensity={0.6} />
          <Physics key={scene}>{/* key={scene}: recrear escena descarta elementos de la anterior */}
            <Scene onNavigate={navigate} />
            {/* Dentro de Physics: se monta de nuevo en cada sala y solo corre cuando todo cargo. */}
            <OnReady onReady={markReady} />
            <ControllableCharacter
              position={spawn}
              facing={facing}
              speed={7}
              disabled={fading || modal !== null}
              cameraBounds={ROOM_CAMERA_BOUNDS}
              followCamera={!(gpu && orbit)}
            >
              <Character />
            </ControllableCharacter>
          </Physics>
        </Suspense>
      </Canvas>
      <ResetButton />
      <CharacterPicker />
      {gpu && <TslHud />}
      <DetailModal />
      <DamageFlash />
      <LoadingScreen ready={!pending} firstLoad={readyScene === null} />
      {/* Sigue en negro hasta que la sala nueva (y su renderizador) este lista. */}
      <SceneFade active={fading || (readyScene !== null && pending)} durationMs={FADE_MS} />
    </>
  )
}

export default App
