import type { DecorName } from './decor'

// Donde va la llama de cada modelo con mecha o antorcha, en coordenadas del
// modelo (antes de la escala del objeto): [x, y, z] del centro de la llama y su
// alto en el modelo. Prop.tsx pinta ahi una llama animada. Los modelos "lit" del
// pack ya traen una llama fija; los que estan aca son los apagados. Pa agregar uno: medi la punta de su
// mecha y anotala.
export type FlameSpot = { position: [number, number, number]; height?: number }

export const flames: Partial<Record<DecorName, FlameSpot[]>> = {
  torchMounted: [{ position: [0, 0.5, 0.31], height: 0.5 }],
  torch: [{ position: [0, 0.54, 0], height: 0.5 }],
  candle: [{ position: [0, 0.82, 0], height: 0.26 }],
  candleThin: [{ position: [0, 0.82, 0], height: 0.26 }],
  candleMelted: [{ position: [0, 0.65, 0], height: 0.26 }],
  candleTriple: [
    { position: [0.15, 0.82, -0.08], height: 0.24 },
    { position: [0.29, 0.58, 0.09], height: 0.2 },
    { position: [-0.02, 0.65, 0.02], height: 0.22 },
  ],
}
