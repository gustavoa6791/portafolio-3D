import type { DecorName } from './decor'

// Donde va la llama de cada antorcha o vela apagada: [x, y, z] y su alto, sin
// contar la escala. Los modelos "lit" ya traen llama. Pa agregar uno, mide la
// punta de la mecha y anotala.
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
