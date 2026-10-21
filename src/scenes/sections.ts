// Nombre y color de cada seccion: el letrero y el dintel de su puerta en el Hub.
// Dentro de su sala, la puerta de regreso lleva el mismo color pero dice HUB.
export const SECTIONS = {
  profile: { label: 'PERFIL', color: '#3366cc' },
  studies: { label: 'ESTUDIOS', color: '#cc3333' },
  experience: { label: 'EXPERIENCIA', color: '#d9b21a' },
  skills: { label: 'HABILIDADES', color: '#33994d' },
  projects: { label: 'PROYECTOS', color: '#e5801a' },
  contact: { label: 'CONTACTO', color: '#999999' },
} as const

export type SectionId = keyof typeof SECTIONS
