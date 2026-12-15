import { Bounds, Center, OrbitControls, Text3D } from '@react-three/drei'
import { Canvas } from '@react-three/fiber'
import { Suspense } from 'react'
import fontUrl from '../assets/fonts/helvetiker_bold.typeface.json?url'
import { decor, getMatcapMaterial, items, Model } from '../models'
import type { DecorName, ItemName, MatcapName } from '../models'

type Props = { item?: ItemName; decor?: DecorName; symbol?: string; matcap?: MatcapName }

// Visor 3D del cuadro de detalle: el modelo (o las letras) grande, girando solo; con
// el mouse se puede girar a mano. Es un lienzo aparte del de la sala.
export default function ModelPreview({ item, decor: decorName, symbol, matcap }: Props) {
  return (
    <Canvas dpr={[1, 2]} camera={{ position: [0, 0.5, 4], fov: 35 }}>
      {/* Sin <Environment>: comparte la imagen de luz con la sala y al cerrarse la destruia. */}
      <hemisphereLight args={['#ffffff', '#6a6f85', 1.6]} />
      <directionalLight position={[3, 4, 5]} intensity={2} />
      <directionalLight position={[-4, 2, -3]} intensity={0.7} />
      <Suspense fallback={null}>
        <Bounds fit clip observe margin={1.25}>
          <Center>
            {symbol ? (
              <Text3D font={fontUrl} size={1} height={0.3} bevelEnabled bevelSize={0.02} bevelThickness={0.03}>
                {symbol}
                <primitive object={getMatcapMaterial(matcap ?? 'gold')} attach="material" />
              </Text3D>
            ) : (
              <Model src={decorName ? decor[decorName] : items[item!]} matcap={matcap} casts={false} />
            )}
          </Center>
        </Bounds>
      </Suspense>
      <OrbitControls makeDefault autoRotate autoRotateSpeed={2.5} enableZoom={false} enablePan={false} />
    </Canvas>
  )
}
