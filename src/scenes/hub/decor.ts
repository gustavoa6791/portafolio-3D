import type { DecorItem } from '../room'
import type { DecorName } from '../../models'
import type { SectionId } from '../sections'

// Decoracion del Hub (medidas en models/decorSizes.ts). Cada puerta tiene su
// banner con el color de la seccion (sections.ts). Como no hay naranja ni gris,
// Proyectos va en cafe y Contacto en blanco.
const BANNER: Record<SectionId, DecorName> = {
  profile: 'bannerShieldBlue',
  studies: 'bannerShieldRed',
  experience: 'bannerShieldYellow',
  skills: 'bannerShieldGreen',
  projects: 'bannerShieldBrown',
  contact: 'bannerShieldWhite',
}

// Banners al lado de cada puerta (x = -6 y 6 arriba, z = -4 y 4 a los lados).
// Van a 2.45 del centro de la puerta: asi no tapan el marco y disimulan la union
// de los muros.
const BANNER_Y = 0.1
const banner = (section: SectionId, wall: 'top' | 'left' | 'right', at: number): DecorItem => ({
  name: BANNER[section],
  wall,
  at,
  y: BANNER_Y,
})

// Antorchas de pared, a y = 1.9 pa que la llama no se salga por arriba del muro.
const torch = (wall: 'top' | 'left' | 'right', at: number): DecorItem => ({ name: 'torchMounted', wall, at, y: 1.9, scale: 1.5 })

export const HUB_DECOR: DecorItem[] = [
  // --- Puertas: banner de un lado y antorcha del otro (la puerta mide 2 de
  // hueco; la antorcha va a 1.5 de su centro, sobre la jamba).
  banner('profile', 'top', -8.45),
  banner('studies', 'top', 8.45),
  banner('experience', 'left', -6.45),
  banner('projects', 'left', 6.45),
  banner('skills', 'right', -6.45),
  banner('contact', 'right', 6.45),
  torch('top', -4.5),
  torch('top', 4.5),
  torch('left', -2.5),
  torch('left', 2.5),
  torch('right', -2.5),
  torch('right', 2.5),

  // --- Antorchas en los tramos lisos, entre puertas.
  torch('top', -11.5),
  torch('top', 11.5),
  torch('left', -9.5),
  torch('left', 9.5),
  torch('right', -9.5),
  torch('right', 9.5),

  // --- Columnas a los lados del cruce. Nada alto al sur de una puerta ni pegado a
  // los lados, porque tapa la vista. Lo grande va al norte o en las esquinas.
  { name: 'pillar', x: -3.9, z: 0 },
  { name: 'pillar', x: 3.9, z: 0 },
  { name: 'column', x: -4, z: 9, scale: 1.8 },
  { name: 'column', x: 4, z: 9, scale: 1.8 },

  // --- Cruce del centro libre, con 4 antorchas a los lados (x = +-2.8).
  { name: 'torch', x: -2.8, z: -1.3, y: 0.85, scale: 2, collide: false },
  { name: 'torch', x: 2.8, z: -1.3, y: 0.85, scale: 2, collide: false },
  { name: 'torch', x: -2.8, z: 1.3, y: 0.85, scale: 2, collide: false },
  { name: 'torch', x: 2.8, z: 1.3, y: 0.85, scale: 2, collide: false },

  // --- Rincon noroeste (junto a la puerta de Perfil): mesa con sillas y velas.
  { name: 'tableMedium', x: -11.5, z: -9.3, scale: 1.5 },
  { name: 'chair', x: -11.5, z: -7.3, rot: 180, scale: 1.5 },
  { name: 'chair', x: -13.2, z: -9.3, rot: 90, scale: 1.5 },
  { name: 'candleTriple', x: -11.5, z: -9.3, y: 1.55, scale: 1.5, collide: false },
  { name: 'bottleAGreen', x: -12.3, z: -9.7, y: 1.55, scale: 1.5, collide: false },

  // --- Rincon noreste (junto a Estudios): cofre, taburete y velas.
  { name: 'chest', x: 11.6, z: -9.5, rot: -20, scale: 1.6 },
  { name: 'stool', x: 9.6, z: -8.2, scale: 1.5 },
  { name: 'candleTriple', x: 9.6, z: -9.4, scale: 2.2, collide: false },

  // --- Franja del medio: escudos y armas en los muros (sin objetos al frente).
  { name: 'swordShield', wall: 'left', at: 0, y: 2.2, scale: 1.3 },
  { name: 'swordShieldGold', wall: 'right', at: 0, y: 2.2, scale: 1.3 },

  // --- Sur izquierda: unos barriles en la esquina.
  { name: 'barrelLarge', x: -12.5, z: 10.4, scale: 1.2 },
  { name: 'barrelSmallStack', x: -10, z: 10.6, rot: 90, scale: 1.2 },

  // --- Sur derecha: mesa larga en la esquina, con taburetes, platos y velas.
  { name: 'tableLong', x: 10.2, z: 10.4, rot: 90, scale: 1.2 },
  { name: 'stool', x: 7.2, z: 10.4, rot: 90, scale: 1.2 },
  { name: 'plateStack', x: 9.4, z: 10.4, y: 1.25, scale: 1.2, collide: false },
  { name: 'candleTriple', x: 11.4, z: 10.4, y: 1.25, scale: 1.2, collide: false },
]
