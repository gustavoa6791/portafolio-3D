import type { DecorItem } from '../room'

// Decoracion de la sala Habilidades: banderas verdes (el color de su puerta),
// antorchas, armas colgadas y cofres en los rincones.
export const SKILLS_DECOR: DecorItem[] = [
  { name: 'bannerShieldGreen', wall: 'top', at: -10, y: 0.1 },
  { name: 'bannerShieldGreen', wall: 'top', at: 10, y: 0.1 },
  { name: 'torchMounted', wall: 'top', at: -4, y: 2.2 },
  { name: 'torchMounted', wall: 'top', at: 4, y: 2.2 },
  { name: 'swordShieldGold', wall: 'right', at: 0, y: 2.2, scale: 1.3 },
  { name: 'swordShield', wall: 'left', at: -4, y: 2.2, scale: 1.3 },
  { name: 'torchMounted', wall: 'left', at: -8, y: 2.2 },
  { name: 'torchMounted', wall: 'right', at: -8, y: 2.2 },
  { name: 'torchMounted', wall: 'right', at: 8, y: 2.2 },

  { name: 'chest', x: -12, z: -9.3, rot: 90, scale: 1.6 },
  { name: 'cratesStacked', x: 11.8, z: -9.5, scale: 1.5 },
  { name: 'candleTriple', x: -11.5, z: 9.5, scale: 2.2, collide: false },
  { name: 'candleTriple', x: 11.5, z: 9.5, scale: 2.2, collide: false },
]
