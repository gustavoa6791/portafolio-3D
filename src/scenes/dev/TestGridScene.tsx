import { Grid } from '@react-three/drei'

// Escena de pruebas (no esta en el registro). Las luces y el Environment los
// pone App, no hace falta repetirlos aca.
export function TestGridScene() {
  return (
    <Grid
      args={[50, 50]}
      cellSize={1}
      sectionSize={5}
      sectionColor="#f31313"
      cellColor="#16f22c"
      fadeDistance={100}
    />
  )
}
