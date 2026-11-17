import type { DecorItem } from '../room'
import type { DecorName } from '../../models'
import type { SectionId } from '../sections'

// Un banner con escudo junto a cada puerta, con el color de su seccion (sections.ts, los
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

export const HUB_DECOR: DecorItem[] = [
  banner('profile', 'top', -8.45),
  banner('studies', 'top', 8.45),
  banner('experience', 'left', -6.45),
  banner('projects', 'left', 6.45),
  banner('skills', 'right', -6.45),
  banner('contact', 'right', 6.45),
]
