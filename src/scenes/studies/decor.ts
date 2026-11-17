import type { DecorItem } from '../room'

// Decoracion de la sala Estudios (modelos de models/decor.ts, medidas en
// models/decorSizes.ts). Las peanas con los libros van aparte (StudiesScene),
// en x = -4 y 4, z = -4.5. Salida por el sur (x = -1, z = 11). Los objetos de
// piso van agrandados (scale) pa que se noten.
export const STUDIES_DECOR: DecorItem[] = [
  // Pared del fondo: banderas rojas (el color de la puerta de Estudios) en los
  // extremos y estantes con libros detras de las peanas.
  { name: 'bannerShieldRed', wall: 'top', at: -10, y: 0.1 },
  { name: 'bannerShieldRed', wall: 'top', at: 10, y: 0.1 },
  { name: 'shelves', wall: 'top', at: -2, y: 0.5 },
  { name: 'shelves', wall: 'top', at: 2, y: 0.5 },

  // Paredes laterales: estante grande en medio y antorchas.
  { name: 'shelfLarge', wall: 'left', at: 0, y: 2 },
  { name: 'torchMounted', wall: 'left', at: -8, y: 2.2 },
  { name: 'torchMounted', wall: 'left', at: 8, y: 2.2 },
  { name: 'shelfLarge', wall: 'right', at: 0, y: 2 },
  { name: 'torchMounted', wall: 'right', at: -8, y: 2.2 },
  { name: 'torchMounted', wall: 'right', at: 8, y: 2.2 },

  // Rincones del fondo.
  { name: 'chest', x: -12, z: -9.3, rot: 90, scale: 1.6 },
  { name: 'cratesStacked', x: 11.8, z: -9.5, scale: 1.5 },

  // Mesa larga de estudio, a la izquierda: tres taburetes y lo que hay encima.
  // La cara de la mesa queda a 1.0 * scale + 0.05 del piso.
  { name: 'tableLong', x: -10.5, z: 2.2, scale: 1.5 },
  { name: 'stool', x: -8, z: 0.2, rot: 90, scale: 1.5 },
  { name: 'stool', x: -8, z: 2.4, rot: 90, scale: 1.5 },
  { name: 'stool', x: -8, z: 4.6, rot: 90, scale: 1.5 },
  { name: 'candleTriple', x: -10.5, z: 1, y: 1.55, scale: 1.5, collide: false },
  { name: 'bottleAGreen', x: -11, z: 3.8, y: 1.55, scale: 1.5, collide: false },

  // Mesa larga con mantel, a la derecha, con sillas.
  { name: 'tableLongTablecloth', x: 10.5, z: 2.2, scale: 1.5 },
  { name: 'chair', x: 8.1, z: 0.4, rot: 90, scale: 1.5 },
  { name: 'chair', x: 8.1, z: 3.6, rot: 90, scale: 1.5 },
  { name: 'plateStack', x: 10.5, z: 1, y: 1.55, scale: 1.5, collide: false },
  { name: 'candleTriple', x: 10.5, z: 3.4, y: 1.55, scale: 1.5, collide: false },

  // Velas en el suelo, a los lados de las peanas.
  { name: 'candleTriple', x: -7.2, z: -3, scale: 2.2, collide: false },
  { name: 'candleTriple', x: 7.2, z: -3, scale: 2.2, collide: false },
]
