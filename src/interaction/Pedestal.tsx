import { Billboard, Center, Sparkles, Text3D } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { useRef } from 'react'
import { AdditiveBlending, DoubleSide } from 'three'
import type { Group } from 'three'
import { useIsGpu } from '../effects/gpu'
import { Label } from '../effects/Label'
import fontUrl from '../assets/fonts/helvetiker_bold.typeface.json?url'
import { Model, getMatcapMaterial, itemDisplay, items } from '../models'
import type { ItemName, MatcapName } from '../models'
import { PedestalBase } from './PedestalBase'
import { PEDESTAL_SIZE } from './pedestalSize'

const PEDESTAL_TOP = PEDESTAL_SIZE[1] + 0.1
const CLEARANCE = 0.4 // espacio entre la peana y la parte de abajo del objeto
const GLOW = '#ffe9a8'
const SYMBOL_SIZE = 1 // alto de las letras cuando flota un simbolo y no un modelo

// Peana de piedra con un objeto que flota y gira despacio encima. El objeto se
// destaca pa que no se pierda entre la decoracion: chispas, un haz de luz
// dorado, una luz propia y, si hay `label`, su titulo flotando siempre visible.
// Flota un modelo (`item`) o unas letras 3D (`symbol`).
type PedestalProps = { item?: ItemName; symbol?: string; label?: string; matcap?: MatcapName }

export function Pedestal({ item, symbol, label, matcap }: PedestalProps) {
  const display = item ? itemDisplay[item] : null
  const itemHeight = display ? display.height * display.scale : SYMBOL_SIZE
  const centerHeight = PEDESTAL_TOP + CLEARANCE + itemHeight / 2
  const floating = useRef<Group>(null)
  const gpu = useIsGpu()

  useFrame(({ clock }) => {
    if (!floating.current) return
    // Los modelos giran; las letras solo se mecen, pa que no se vean al reves.
    floating.current.rotation.y = item ? clock.elapsedTime * 0.8 : Math.sin(clock.elapsedTime * 0.8) * 0.5
    floating.current.position.y = centerHeight + Math.sin(clock.elapsedTime * 1.6) * 0.08
  })

  return (
    <>
      <PedestalBase />

      {/* Haz de luz que sube desde la peana */}
      <mesh position={[0, PEDESTAL_TOP + 2.1, 0]}>
        <cylinderGeometry args={[0.8, 1.35, 4.2, 28, 1, true]} />
        <meshBasicMaterial color={GLOW} transparent opacity={0.11} depthWrite={false} blending={AdditiveBlending} side={DoubleSide} />
      </mesh>
      {!gpu && <Sparkles count={30} scale={[2.8, 2.6, 2.8]} size={5} speed={0.45} color={GLOW} position={[0, centerHeight, 0]} />}
      <pointLight position={[0, centerHeight + 0.6, 0]} color="#ffd98a" intensity={9} distance={7} decay={2} />

      <group ref={floating} position={[0, centerHeight, 0]}>
        {item && display ? (
          <Model src={items[item]} matcap={matcap} scale={display.scale} position={[0, -display.centerY * display.scale, 0]} />
        ) : (
          <Center>
            <Text3D font={fontUrl} size={SYMBOL_SIZE} height={0.3} bevelEnabled bevelSize={0.02} bevelThickness={0.03} castShadow>
              {symbol}
              <primitive object={getMatcapMaterial(matcap ?? 'gold')} attach="material" />
            </Text3D>
          </Center>
        )}
      </group>

      {label && (
        <Billboard position={[0, centerHeight + itemHeight / 2 + 0.9, 0]}>
          <Label fontSize={0.45} outlineWidth={0.05} maxWidth={6}>
            {label}
          </Label>
        </Billboard>
      )}
    </>
  )
}
