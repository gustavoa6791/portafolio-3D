import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { RogueHooded } from './characters'
import { ControllableCharacter } from './player'
import { TestGridScene } from './scenes'
import './App.css'

function App() {
  return (
    <Canvas camera={{ position: [0, 9, 10], fov: 50 }}>
      <Suspense fallback={null}>
        <TestGridScene />
        <ControllableCharacter speed={10}>
          <RogueHooded />
        </ControllableCharacter>
      </Suspense>
    </Canvas>
  )
}

export default App
