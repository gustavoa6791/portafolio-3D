import { Center, Float, Text3D } from '@react-three/drei'
import fontUrl from '../../assets/fonts/helvetiker_bold.typeface.json?url'

const LINES = ['GUSTAVO', 'ARANGO']
const SIZE = 0.85

// Titulo del Hub en letras 3D (geometria extruida) flotando al fondo de la sala,
// con material PBR dorado.
export function HubTitle() {
  return (
    <Float speed={1.5} rotationIntensity={0.1} floatIntensity={0.6}>
      <group position={[0, 2.6, -7.5]} rotation={[-0.45, 0, 0]}>
        {LINES.map((line, i) => (
          <Center key={line} position={[0, -i * SIZE * 1.35, 0]}>
            <Text3D font={fontUrl} size={SIZE} height={0.3} bevelEnabled bevelSize={0.025} bevelThickness={0.04} curveSegments={8} castShadow>
              {line}
              <meshStandardMaterial color="#ffc94d" metalness={0.65} roughness={0.3} />
            </Text3D>
          </Center>
        ))}
      </group>
    </Float>
  )
}
