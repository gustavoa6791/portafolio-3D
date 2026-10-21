import { Suspense, useCallback, useRef, useState } from 'react'
import type { ComponentType } from 'react'
import { Canvas } from '@react-three/fiber'
import { Environment } from '@react-three/drei'
import { Physics } from '@react-three/rapier'
import { RogueHooded } from './characters'
import { ControllableCharacter } from './player'
import { HubPrimitiveScene, ProfilePrimitiveRoom, ROOM_CAMERA_BOUNDS, SPAWNS } from './scenes'
import type { SceneId, SceneProps, SceneTarget, Vec3 } from './scenes'
import './App.css'

const SCENES: Record<SceneId, ComponentType<SceneProps>> = {
  hub: HubPrimitiveScene,
  profile: ProfilePrimitiveRoom,
}

// Mismo valor que la transicion de opacidad de .scene-fade en App.css.
const FADE_MS = 300

function App() {
  const [scene, setScene] = useState<SceneId>('hub')
  const [spawn, setSpawn] = useState<Vec3>(SPAWNS.hub.start)
  const [facing, setFacing] = useState(0)
  const [fading, setFading] = useState(false)
  const navigating = useRef(false)

  // Fundido a negro, cambio de escena a mitad, fundido de vuelta. `navigating`
  // evita que un segundo sensor dispare otra transicion mientras la primera
  // esta en curso.
  const navigate = useCallback((target: SceneTarget, nextFacing: number) => {
    if (navigating.current) return
    navigating.current = true
    setFading(true)
    window.setTimeout(() => {
      setScene(target.scene)
      setSpawn(target.spawn)
      setFacing(nextFacing)
      setFading(false)
      navigating.current = false
    }, FADE_MS)
  }, [])

  const Scene = SCENES[scene]

  return (
    <>
      <Canvas camera={{ position: [0, 9, 10], fov: 50 }}>
        <Suspense fallback={null}>
          <ambientLight intensity={0.6} />
          <directionalLight position={[5, 5, 5]} intensity={1} />
          <Environment preset="forest" />
          {/* key={scene}: un mundo fisico nuevo por escena. Al desmontar la
              escena anterior sus cuerpos fijos quedaban vivos en el mundo y
              seguian bloqueando (paredes fantasma); recrear el mundo los
              descarta todos de una vez. */}
          <Physics key={scene} >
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
      <div className="scene-fade" data-active={fading} />
    </>
  )
}

export default App
