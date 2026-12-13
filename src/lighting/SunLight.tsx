import { useState } from 'react'
import type { DirectionalLight } from 'three'
import { useKeyPress } from '../input'

// Medio lado (unidades) del area que cubre el mapa de sombras: la sala entera.
const SHADOW_AREA = 20

// Unica luz que proyecta sombras (una sola pa no bajar los FPS). Con la tecla H
// se muestran los helpers: la luz, la camara de sombras, los ejes y una
// cuadricula en el piso.
export function SunLight() {
  const [light, setLight] = useState<DirectionalLight | null>(null)
  const showHelpers = useKeyPress('h') % 2 === 1

  return (
    <>
      <directionalLight
        ref={setLight}
        position={[8, 18, 10]}
        intensity={1.8}
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-bias={-0.0005}
        shadow-normalBias={0.04}
      >
        <orthographicCamera attach="shadow-camera" args={[-SHADOW_AREA, SHADOW_AREA, SHADOW_AREA, -SHADOW_AREA, 1, 50]} />
      </directionalLight>

      {showHelpers && light && (
        <>
          <directionalLightHelper args={[light, 3, '#ffd34d']} />
          <cameraHelper args={[light.shadow.camera]} />
          <axesHelper args={[6]} />
          {/* Cuadricula de 2x2, igual que las celdas del piso. */}
          <gridHelper args={[28, 14, '#ffd34d', '#ffd34d']} position={[0, 0.2, 0]} />
        </>
      )}
    </>
  )
}
