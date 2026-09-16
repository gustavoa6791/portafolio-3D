import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { Environment, Grid } from '@react-three/drei'
import { Knight, ControllableCharacter, Barbarian, Mage, Rogue, RogueHooded } from './characters'
import './App.css'

function App() {
  return (
    <Canvas camera={{ position: [0, 9, 10], fov: 50 }}>
      <Suspense fallback={null}>
        <ambientLight intensity={0.6} />
        <directionalLight position={[5, 5, 5]} intensity={1} />
        <Environment preset="forest" />
        <Grid
          args={[50, 50]}
          cellSize={1}
          sectionSize={5}
          sectionColor="#f31313"
          cellColor="#16f22c"
          fadeDistance={100}
        />
        <ControllableCharacter speed={10}>
          <RogueHooded />
        </ControllableCharacter>
      </Suspense>
    </Canvas>
  )
}

export default App
