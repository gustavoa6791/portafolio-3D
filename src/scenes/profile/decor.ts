import type { DecorItem } from '../room'

// Decoracion de la sala Perfil (modelos de models/decor.ts, medidas en
// models/decorSizes.ts). El avatar y el pergamino van aparte (ProfileScene).
// Salida por el sur (x = 1, z = 11); avatar en x = -7.9 y pergamino en el
// centro, ambos en z = -5.5.
export const PROFILE_DECOR: DecorItem[] = [
  // Pared del fondo: banderas azules (el color de la puerta de Perfil) en los
  // tramos lisos de los extremos; el centro lo tapa el pergamino.
  { name: 'bannerBlue', wall: 'top', at: -10, y: 0.1 },
  { name: 'bannerBlue', wall: 'top', at: 10, y: 0.1 },

  // Pared izquierda: estante y antorchas.
  { name: 'shelves', wall: 'left', at: 0, y: 0.5 },
  { name: 'torchMounted', wall: 'left', at: -8, y: 2.2 },
  { name: 'torchMounted', wall: 'left', at: 8, y: 2.2 },

  // Pared derecha: estante grande y antorchas.
  { name: 'shelfLarge', wall: 'right', at: 0, y: 2 },
  { name: 'torchMounted', wall: 'right', at: -8, y: 2.2 },
  { name: 'torchMounted', wall: 'right', at: 8, y: 2.2 },

  // Rincones del fondo. Los objetos de piso van agrandados (scale) pa que se
  // noten junto al pergamino; el colisionador crece con ellos.
  { name: 'barrelLarge', x: -11.8, z: -9.8, scale: 1.6 },
  { name: 'barrelSmallStack', x: -12.1, z: -6.3, rot: 90, scale: 1.6 },
  { name: 'cratesStacked', x: 11.8, z: -9.6, scale: 1.5 },
  { name: 'chest', x: 12, z: -6.2, rot: -90, scale: 1.6 },

  // Rincon de lectura, a la derecha: mesa con dos sillas y lo que hay encima.
  // La cara de la mesa queda a 1.0 * scale + 0.05 del piso.
  { name: 'tableMediumTablecloth', x: 9, z: 2, scale: 1.5 },
  { name: 'chair', x: 9, z: 4.1, rot: 180, scale: 1.5 },
  { name: 'chair', x: 9, z: -0.1, scale: 1.5 },
  { name: 'candleTriple', x: 9, z: 2, y: 1.55, scale: 1.5, collide: false },
  { name: 'plateFoodA', x: 8.2, z: 2.4, y: 1.55, scale: 1.5, collide: false },

  // Rincon del tesoro, abajo a la izquierda: cofre de oro con pilas de monedas.
  { name: 'chestGold', x: -10, z: 7, open: 110, scale: 1.7 },
  { name: 'coinStackLarge', x: -7.4, z: 8.1, scale: 1.7, collide: false },
  { name: 'coinStackMedium', x: -12.2, z: 7.4, scale: 1.7, collide: false },
  { name: 'coinStackSmall', x: -9.3, z: 9.6, scale: 1.7, collide: false },
  { name: 'coinStackSmall', x: -11.2, z: 9.7, scale: 1.7, collide: false },
  { name: 'coin', x: -8.0, z: 10.0, scale: 2, collide: false },

  // Velas en el suelo, junto a la peana del avatar.
  { name: 'candleTriple', x: -9.9, z: -4, scale: 2.2, collide: false },
]
