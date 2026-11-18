import type { DecorItem } from '../room'
import type { DecorName } from '../../models'
import type { SectionId } from '../sections'

// Ambientacion calida del hub (modelos de models/decor.ts, medidas en
// models/decorSizes.ts). Un banner con escudo junto a cada puerta, con el color de su seccion (sections.ts, los
// colores de los wireframes). Los banners solo vienen en azul, rojo, amarillo,
// verde, cafe y blanco: el naranja de Proyectos va en cafe y el gris de
// Contacto en blanco, que son los mas cercanos.
const BANNER: Record<SectionId, DecorName> = {
  profile: 'bannerShieldBlue',
  studies: 'bannerShieldRed',
  experience: 'bannerShieldYellow',
  skills: 'bannerShieldGreen',
  projects: 'bannerShieldBrown',
  contact: 'bannerShieldWhite',
}

// Cuelgan pegados a cada puerta, del lado de afuera (ver walls.ts: puertas en
// x = -6 y 6 arriba, z = -4 y 4 en los costados). El hueco de la puerta mide 2
// y el banner con escudo 2.2, asi que su centro va a 2.45 del centro de la
// puerta: deja 0.35 libres junto al marco y cubre el empalme entre el muro de
// la puerta y el tramo vecino (ambos al ras).
const BANNER_Y = 0.1
const banner = (section: SectionId, wall: 'top' | 'left' | 'right', at: number): DecorItem => ({
  name: BANNER[section],
  wall,
  at,
  y: BANNER_Y,
})

// Antorcha de pared: a un lado de la puerta o en un tramo liso. Va a y = 1.9 pa
// que su llama (hasta ~3.5) quede dentro del muro de 4 y no asome por arriba.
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

  // --- Columnas: una a cada lado del cruce central y mas bajas al sur. Nada alto
  // va al sur de una puerta ni pegado a los muros laterales: la camara mira
  // desde el sur y lo tapa. Los objetos grandes van al norte de las puertas o
  // en las esquinas del fondo.
  { name: 'pillar', x: -3.9, z: 0 },
  { name: 'pillar', x: 3.9, z: 0 },
  { name: 'column', x: -4, z: 9, scale: 1.8 },
  { name: 'column', x: 4, z: 9, scale: 1.8 },

  // --- Cruce central despejado: cuatro antorchas de piso a los costados del
  // camino (x = +-2.8, fuera de la franja de x -2 a 2). Su luz calida esta en HubLights (HubScene).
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
