import type { ItemName, MatcapName } from '../../models'

// HU-13 y HU-14: habilidades agrupadas por categoria (fuente:
// docs/CV_Gustavo_Arango_pdf.pdf). Una entrada = una peana.
export type SkillGroup = {
  category: string
  skills: string[]
  note?: string
  item: ItemName // objeto que flota sobre su peana (models/item.ts)
  matcap: MatcapName // acabado del "trofeo" (models/matcaps.ts)
}

export const SKILLS: SkillGroup[] = [
  { category: 'Lenguajes', skills: ['JavaScript', 'PHP', 'Python'], item: 'sword', matcap: 'gold' },
  {
    category: 'Frameworks',
    skills: ['React.js', 'Vue.js', 'AngularJS', 'Laravel', 'Symfony', 'FastAPI'],
    item: 'spellbookOpen',
    matcap: 'emerald',
  },
  { category: 'Bases de datos', skills: ['PostgreSQL', 'MySQL', 'SQL', 'MongoDB'], item: 'spellbookClosed', matcap: 'ruby' },
  {
    category: 'Herramientas',
    skills: ['Claude Code', 'Git / GitHub', 'Jira', 'Slack', 'Cloud'],
    note: 'Metodologías: Scrum / Agile. Idiomas: Español (nativo), Inglés (intermedio/técnico).',
    item: 'wand',
    matcap: 'silver',
  },
]
