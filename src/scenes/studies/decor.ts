import type { DecorItem } from '../room'

// Decoracion de Estudios. Las peanas van aparte (StudiesScene) en x = -4 y 4,
// z = -4.5. Salida al sur (x = -1, z = 11). Las cosas del piso van agrandadas.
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

  // Mesa larga con mantel, a la derecha: acostada (de lado a lado) y con un
  // extremo pegado al muro derecho (su cara interna esta en x = 13.5). Mide 5.6
  // de largo x 2.8 de fondo. La cara de la mesa queda a 1.45 del piso.
  { name: 'tableLongTablecloth', x: 10.7, z: 2.2, rot: 90, scale: 1.4 },
  { name: 'chair', x: 9.1, z: 4.4, rot: 180, scale: 1.5 },
  { name: 'chair', x: 12, z: 4.4, rot: 180, scale: 1.5 },
  { name: 'plateStack', x: 12, z: 2.2, y: 1.45, scale: 1.4, collide: false },
  { name: 'candleTriple', x: 9.2, z: 2.2, y: 1.45, scale: 1.4, collide: false },

  // Velas en el suelo, a los lados de las peanas.
  { name: 'candleTriple', x: -7.2, z: -3, scale: 2.2, collide: false },
  { name: 'candleTriple', x: 7.2, z: -3, scale: 2.2, collide: false },
]
