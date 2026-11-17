import type { ItemName } from '../../models'

// HU-08: estudios de la sala Estudios (fuente: docs/CV_Gustavo_Arango_pdf.pdf).
// Una entrada = una peana. Para agregar un estudio, agrega una entrada.
export type Study = {
  title: string
  institution: string
  date: string
  detail?: string
  item: ItemName // objeto que flota sobre su peana (models/item.ts)
}

export const STUDIES: Study[] = [
  {
    title: 'Ingeniería de Sistemas',
    institution: 'Universidad del Valle — Cali, Colombia',
    date: 'Sustentación de Proyecto de Grado próxima',
    detail:
      'Enfoque: Sistemas de Recuperación de Información (RAG) y Procesamiento de Lenguaje Natural (NLP).',
    item: 'spellbookOpen',
  },
  {
    title: 'Tecnología en Sistemas de Información',
    institution: 'Universidad del Valle — Cali, Colombia',
    date: 'Graduado — Mayo, 2020',
    item: 'spellbookClosed',
  },
]
