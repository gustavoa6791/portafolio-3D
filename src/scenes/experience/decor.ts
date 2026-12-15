import type { DecorItem } from '../room'

// Decoracion de Experiencia (medidas en models/decorSizes.ts). Las peanas van
// aparte, al fondo en x = -4 y 4, z = -5.5. El piso tiene una Z de rejillas:
// arriba en z -4 a -2 (x hasta -6), baja por x -6 a -4 y abajo en z 6 a 8
// (x 0 a 12). La plaza es x -8 a 0, z 4 a 12, y el camino de piedra va por x 0
// a 4 hasta la puerta (z 2 a 6).
// Las cosas del piso van agrandadas pa que se noten.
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

  // Puesto de trabajo, abajo a la izquierda (desde x -8): mesa con dos sillas.
  // La mesa mide 1.0 * scale + 0.05 de alto.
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
