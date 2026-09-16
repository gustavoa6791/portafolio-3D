import { Environment, Grid } from '@react-three/drei'

// Escena placeholder de pruebas. Cuando haya escenas reales (pueblo, dungeon,
// etc.), cada una va en su propio archivo aca y se intercambia en App.tsx.
export function TestGridScene() {
  return (
    <>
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
    </>
  )
}
