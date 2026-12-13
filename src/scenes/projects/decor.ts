import type { DecorItem } from '../room'

// Decoracion de la sala Proyectos. El muro de abajo del balcon tiene su eje en
// z = -0.5 y las puertas caen en x = -8 y 8 (ver Balcony.tsx).
export const PROJECTS_DECOR: DecorItem[] = [
  // Antorchas a los lados de las puertas de abajo.
  { name: 'torchMounted', x: -10.6, z: -0.5, y: 2, collide: false },
  { name: 'torchMounted', x: -5.4, z: -0.5, y: 2, collide: false },
  { name: 'torchMounted', x: 5.4, z: -0.5, y: 2, collide: false },
  { name: 'torchMounted', x: 10.6, z: -0.5, y: 2, collide: false },

  // Bodega contra el muro de abajo.
  { name: 'cratesStacked', x: -4.6, z: 1.2, scale: 1.3 },
  { name: 'barrelLarge', x: 4.4, z: 1, scale: 1.2 },
  { name: 'chest', x: 11.8, z: 1.2, scale: 1.5 },

  { name: 'bannerShieldBrown', wall: 'left', at: 4, y: 0.1 },
  { name: 'torchMounted', wall: 'left', at: 8, y: 2.2 },
  { name: 'torchMounted', wall: 'right', at: 8, y: 2.2 },

  { name: 'tableMedium', x: -10, z: 8, scale: 1.5 },
  { name: 'candleTriple', x: -10, z: 8, y: 1.55, scale: 1.5, collide: false },
]
