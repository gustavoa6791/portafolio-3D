import type { ItemName, MatcapName } from '../../models'

// HU-16: proyectos de la sala Proyectos. Una entrada = una peana en el balcon.
// Las entradas "Próximamente" son espacios reservados: reemplazar con
// proyectos reales.
export type Project = {
  title: string
  summary: string
  tags: string[]
  links?: { label: string; href: string }[]
  item: ItemName
  matcap: MatcapName
}

const PENDING = { title: 'Próximamente', summary: 'Proyecto por publicar.', tags: [] }

export const PROJECTS: Project[] = [
  {
    title: 'Portafolio 3D',
    summary: 'Portafolio interactivo: un hub con una puerta por sección y un personaje que recorre las salas.',
    tags: ['React', 'TypeScript', 'Three.js', 'React Three Fiber', 'Rapier', 'GLSL'],
    item: 'spellbookOpen',
    matcap: 'gold',
  },
  { ...PENDING, item: 'spellbookClosed', matcap: 'silver' },
  { ...PENDING, item: 'spellbookClosed', matcap: 'emerald' },
  { ...PENDING, item: 'spellbookClosed', matcap: 'ruby' },
]
