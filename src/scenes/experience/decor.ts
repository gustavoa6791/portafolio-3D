import type { DecorItem } from '../room'

// Decoracion de la sala Experiencia (modelos de models/decor.ts, medidas en
// models/decorSizes.ts). Las peanas (varita y espada) van aparte
// (ExperienceScene), al norte, en x = -4 y 4, z = -5.5. El piso (floor.ts)
// lleva un camino en Z de rejillas: barra de arriba en z -4 a -2 (x hasta -6), tramo
// vertical en x -6 a -4 (z -4 a 4) y barra de abajo en z 6 a 8 (x 0 a 12); la plaza ocupa x -8 a 0,
// z 4 a 12; el camino de piedra va por x 0 a 4 y baja hasta la puerta (z 2 a 6).
// Los objetos de piso van agrandados (scale) pa que se noten.
export const EXPERIENCE_DECOR: DecorItem[] = [
  // Pared del fondo: banderas amarillas (el color de la puerta de Experiencia)
  // en los extremos y estantes detras de las peanas.
  { name: 'bannerShieldYellow', wall: 'top', at: -10, y: 0.1 },
  { name: 'bannerShieldYellow', wall: 'top', at: 10, y: 0.1 },
  { name: 'shelves', wall: 'top', at: -2, y: 0.5 },
  { name: 'shelves', wall: 'top', at: 2, y: 0.5 },

  // Paredes laterales: estantes y antorchas. Banner junto a la puerta de salida (lado norte).
  { name: 'shelfLarge', wall: 'left', at: -8, y: 2 },
  { name: 'shelves', wall: 'left', at: 8, y: 0.5 },
  { name: 'torchMounted', wall: 'left', at: -6, y: 2.2 },
  { name: 'torchMounted', wall: 'left', at: 6, y: 2.2 },
  { name: 'shelfLarge', wall: 'right', at: -8, y: 2 },
  { name: 'torchMounted', wall: 'right', at: -6, y: 2.2 },
  { name: 'torchMounted', wall: 'right', at: 8, y: 2.2 },
  // Puerta en z = 4: el banner (2.2 de ancho) va a 2.45 de su centro, del lado norte.
  { name: 'bannerShieldYellow', wall: 'right', at: 1.55, y: 0.1 },

  // Norte: rincones con cofre, barril y cajas, y velas junto a las peanas.
  { name: 'chest', x: -12, z: -9.3, rot: 90, scale: 1.6 },
  { name: 'barrelLarge', x: -11.8, z: -6, scale: 1.6 },
  { name: 'cratesStacked', x: 11.8, z: -9.5, scale: 1.5 },
  { name: 'barrelSmallStack', x: 12.1, z: -6.2, rot: -90, scale: 1.6 },
  { name: 'candleTriple', x: -7.2, z: -4.9, scale: 2.2, collide: false },
  { name: 'candleTriple', x: 7.2, z: -3.4, scale: 2.2, collide: false },

  // Puesto de trabajo, al sur a la izquierda, junto a la plaza (x desde -8):
  // escritorio (mesa) con dos sillas y lo que hay encima. La cara de la mesa
  // queda a 1.0 * scale + 0.05 del piso.
  { name: 'tableMedium', x: -9.8, z: 7, scale: 1.5 },
  { name: 'chair', x: -9.8, z: 9.3, rot: 180, scale: 1.5 },
  { name: 'chair', x: -12.2, z: 7, rot: 90, scale: 1.5 },
  { name: 'bottleAGreen', x: -10.7, z: 7.3, y: 1.55, scale: 1.5, collide: false },
  { name: 'plateFoodA', x: -9.2, z: 6.4, y: 1.55, scale: 1.5, collide: false },
  { name: 'candleTriple', x: -9.8, z: 8, y: 1.55, scale: 1.5, collide: false },

  // Bodega, al sur a la derecha, debajo de la barra de abajo de la Z (z 6 a 8).
  { name: 'barrelLarge', x: 11.8, z: 9.7, scale: 1.6 },
  { name: 'cratesStacked', x: 8.4, z: 9.9, scale: 1.5 },
  { name: 'trunkLargeA', x: 5, z: 9.6, rot: 20, scale: 1.5 },
]
