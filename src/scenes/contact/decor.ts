import type { DecorItem } from '../room'

// Decoracion de la sala Contacto: la casa del mensajero, con paquetes por
// despachar, el baul del correo y banderas claras (el color de su puerta).
export const CONTACT_DECOR: DecorItem[] = [
  { name: 'bannerShieldWhite', wall: 'top', at: -10, y: 0.1 },
  { name: 'bannerShieldWhite', wall: 'top', at: 10, y: 0.1 },
  { name: 'torchMounted', wall: 'top', at: -6, y: 2.2 },
  { name: 'torchMounted', wall: 'top', at: 6, y: 2.2 },
  { name: 'torchMounted', wall: 'left', at: -4, y: 2.2 },
  { name: 'torchMounted', wall: 'left', at: 8, y: 2.2 },
  { name: 'torchMounted', wall: 'right', at: -4, y: 2.2 },
  { name: 'torchMounted', wall: 'right', at: 4, y: 2.2 },

  // Sobre el escritorio (ver ContactScene.tsx: centro en x = 0, z = 3).
  { name: 'candleTriple', x: -1.4, z: 2.8, y: 1.05, scale: 1.3, collide: false },
  { name: 'bottleABrown', x: 1.5, z: 2.7, y: 1.05, collide: false },
  { name: 'chair', x: 0, z: 1.2, scale: 1.4 },

  // Paquetes.
  { name: 'boxStacked', x: 11.5, z: -9.3 },
  { name: 'boxLarge', x: 11.8, z: -5.8, rot: 20 },
  { name: 'boxSmallDecorated', x: -11.8, z: -9.5 },
  { name: 'boxSmall', x: -11.9, z: -7.8, rot: -15 },
  { name: 'trunkLargeA', x: 11.8, z: 8.5, rot: -90, scale: 1.3 },
  { name: 'trunkMediumB', x: 10, z: 9.6, rot: 25, scale: 1.3 },
  { name: 'chest', x: -12, z: -0.5, rot: 90, scale: 1.6 },
  { name: 'barrelSmallStack', x: -11.8, z: 9.8 },

  // Mesa de clasificar, a la derecha: cartas, sellos y el pago de los envios.
  { name: 'tableLong', x: 8.5, z: 4.5 },
  { name: 'trunkSmallA', x: 8.3, z: 3.2, y: 1.05, rot: 15, collide: false },
  { name: 'trunkSmallC', x: 8.7, z: 4.2, y: 1.05, rot: -20, collide: false },
  { name: 'coinStackSmall', x: 8.2, z: 5.3, y: 1.05, scale: 0.8, collide: false },
  { name: 'candleThinLit', x: 9.2, z: 5.9, y: 1.05, collide: false },
  { name: 'stool', x: 7, z: 3.8, scale: 1.6 },
  { name: 'stool', x: 10, z: 5.4, scale: 1.6 },
  { name: 'cratesStacked', x: 12, z: 2, scale: 1.1 },

  // Rincon de espera, a la izquierda del escritorio.
  { name: 'tableSmall', x: -7.5, z: 9, scale: 1.3 },
  { name: 'candleLit', x: -7.5, z: 9, y: 1.35, collide: false },
  { name: 'stool', x: -9, z: 9, scale: 1.6 },
  { name: 'stool', x: -6, z: 9, scale: 1.6 },

  // Tesoro, adelante a la derecha: barriles repletos (un monton de monedas
  // sobre cada tapa) y lo que se rego por el piso.
  { name: 'barrelLarge', x: 5, z: 8.5 },
  { name: 'coinStackLarge', x: 5, z: 8.5, y: 2.02, scale: 0.9, collide: false },
  { name: 'barrelSmall', x: 7, z: 9.3, scale: 1.3 },
  { name: 'coinStackMedium', x: 7, z: 9.3, y: 1.35, scale: 1.1, collide: false },
  { name: 'coinStackLarge', x: 3.4, z: 9.4, rot: 40, collide: false },
  { name: 'coinStackMedium', x: 5.9, z: 10.1, rot: 110, scale: 1.2, collide: false },
  { name: 'coinStackSmall', x: 4.3, z: 10.4, rot: 70, collide: false },
  { name: 'coinStackSmall', x: 8.4, z: 9.8, rot: 200, collide: false },
  { name: 'coin', x: 2.4, z: 10.2, collide: false },
  { name: 'coin', x: 3.6, z: 7.9, rot: 30, collide: false },
  { name: 'coin', x: 6.5, z: 7.8, rot: 75, collide: false },
  { name: 'coin', x: 8.8, z: 8.7, rot: 140, collide: false },

  // Columnas entre las peanas, un poco atras pa no tapar los letreros.
  { name: 'pillar', x: -6, z: -6.5 },
  { name: 'pillar', x: 6, z: -6.5 },

  // Estantes, llaves y mas banderas en las paredes.
  { name: 'shelfSmallCandles', wall: 'left', at: -8, y: 2 },
  { name: 'shelfLarge', wall: 'right', at: -8, y: 1.8 },
  { name: 'keyringHanging', wall: 'right', at: 0, y: 2.8, scale: 1.6 },
  { name: 'bannerPatternAWhite', wall: 'left', at: 0, y: 0.1 },
  { name: 'bannerPatternAWhite', wall: 'right', at: 8, y: 0.1 },
]
