import type { DecorItem } from '../room'
import { CELL_CENTERS } from './cellsSize'

const [c1, c2, c3, c4] = CELL_CENTERS

// Decoracion de la sala Habilidades: un catre y algo propio en cada calabozo, y
// afuera la zona del guardia. Banderas verdes: el color de su puerta.
export const SKILLS_DECOR: DecorItem[] = [
  // Calabozos: antorcha al fondo y catre a la izquierda.
  ...CELL_CENTERS.map((x): DecorItem => ({ name: 'torchMounted', wall: 'top', at: x + 2, y: 2.2 })),
  ...CELL_CENTERS.map((x): DecorItem => ({ name: 'bedFloor', x: x - 2.2, z: -9.8 })),
  { name: 'barrelSmallStack', x: c1 + 1.9, z: -10.8 },
  { name: 'stool', x: c2 + 2, z: -9.6, scale: 1.4 },
  { name: 'bottleABrown', x: c2 + 2.3, z: -10.7, scale: 1.6, collide: false },
  { name: 'bottleAGreen', x: c2 + 1.6, z: -10.9, scale: 1.6, collide: false },
  { name: 'trunkLargeA', x: c3 + 2, z: -10.6 },
  { name: 'rubbleHalf', x: c4 + 1.1, z: -10.6, scale: 0.45 },

  // Guardia: mesa con banquitos y las llaves a mano.
  { name: 'tableMedium', x: 7, z: 5.5, scale: 1.5 },
  { name: 'stool', x: 5.2, z: 5.5, scale: 1.6 },
  { name: 'stool', x: 8.8, z: 5.5, scale: 1.6 },
  { name: 'candleTriple', x: 7, z: 5.1, y: 1.55, scale: 1.5, collide: false },
  { name: 'plateFoodA', x: 6.5, z: 5.9, y: 1.55, scale: 1.3, collide: false },
  { name: 'bottleBGreen', x: 7.6, z: 5.8, y: 1.55, scale: 1.3, collide: false },
  { name: 'keyringHanging', wall: 'right', at: 2, y: 2.6, scale: 1.6 },

  { name: 'pillar', x: -7, z: 1 },
  { name: 'pillar', x: 7, z: 1 },

  { name: 'keg', x: -12, z: -1.5, rot: 90 },
  { name: 'barrelLarge', x: -12.3, z: 0.8 },
  { name: 'chest', x: 12, z: -1.5, rot: -90, scale: 1.6 },
  { name: 'cratesStacked', x: 11.8, z: 9.5, scale: 1.5 },
  { name: 'barrelSmallStack', x: -11.8, z: 9.8 },

  { name: 'bannerShieldGreen', wall: 'left', at: -1, y: 0.1 },
  { name: 'bannerShieldGreen', wall: 'right', at: 8, y: 0.1 },
  { name: 'swordShieldGold', wall: 'right', at: 0, y: 2.2, scale: 1.3 },
  { name: 'swordShield', wall: 'left', at: 8, y: 2.2, scale: 1.3 },
  { name: 'torchMounted', wall: 'left', at: 1.6, y: 2.2 },
  { name: 'torchMounted', wall: 'right', at: 5, y: 2.2 },
]
